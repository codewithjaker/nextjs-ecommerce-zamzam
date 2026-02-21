import { createSlice, PayloadAction,createAsyncThunk } from '@reduxjs/toolkit';
import { Product,CartItem, CheckoutOrderParams } from '@/types/home';
import { toast } from 'react-hot-toast';
import { apiService } from '@/services/api.service';


interface CartState {
    sameShop: any;
    items: CartItem[];
    totalAmount: number;
    loading:boolean;
    error:string;
    orderData:null;
}
const saveCartState = (state: CartState) => {
    if (typeof window !== 'undefined') {
        try {
            const serializedState = JSON.stringify(state);
            localStorage.setItem('cart', serializedState);
        } catch (err) {
            console.error('Error saving cart state:', err);
        }
    }
};

export const storeCheckoutOrder = createAsyncThunk(
    'data/storeCheckoutOrder',
    async (params: CheckoutOrderParams) => {
        const response = await apiService.storeOrder(params);
        return response;
    }
);

const initialState: CartState = {
    items: [],
    totalAmount: 0,
    loading:false,
    error:'',
    orderData:null,	
};
// const initialState: CartState = {
//     items: [],
//     totalAmount: 0,
// };

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        initializeCart: (state) => {
            // Only run on client side
            if (typeof window !== 'undefined') {
                try {
                    const savedCart = localStorage.getItem('cart');
                    if (savedCart) {
                        const parsedCart = JSON.parse(savedCart);
                        state.items = parsedCart.items;
                        state.totalAmount = parsedCart.totalAmount;
                    }
                } catch (error) {
                    console.error('Error loading cart:', error);
                }
            }
        },
        // Update the addToCart action type
        addToCart: (state, action: PayloadAction<Product & { 
            quantity?: number; 
            shop_id?: number; 
            special_request?: string;
            selectedAttributes?: {
                id: number;
                value: string;
                name: string;
            }[];
        }>) => {
            try {
                const newItem = action.payload;
                if (!newItem) return;
                if (newItem.attribute_product?.[0] && (!newItem.selectedAttributes || newItem.selectedAttributes.length === 0)) {
                    toast.error('Please select product attributes');
                    return;
                }
                // Check if cart is empty or if the new item is from the same country
                if (state.items.length === 0 || 
                    state.items[0].product_detail?.country === newItem.product_detail?.country) {      
                // Create a unique key based on product ID and selected attributes
                const getItemKey = (item: CartItem) => {
                    const attributeKey = item.selectedAttributes
                        ? item.selectedAttributes.map(attr => `${attr.id}-${attr.value}`).join('_')
                        : '';
                    return `${item.id}_${attributeKey}`;
                };
                const existingItem = state.items.find(item => 
                    getItemKey(item) === getItemKey(newItem as CartItem)
                );
                if (existingItem) {
                    state.items = state.items.map(item => 
                        getItemKey(item) === getItemKey(newItem as CartItem)
                            ? {
                                ...existingItem,
                                quantity: newItem.quantity || existingItem.quantity + 1,
                                special_request: newItem.special_request
                            }
                            : item
                    );
                } else {
                    const cartItem: CartItem = {
                        ...newItem,
                        quantity: newItem.quantity || 1,
                        // product_images: newItem?.product_images || [],
                        shop_id: newItem?.shop?.id?.toString(),
                        sale_price: newItem?.product_detail?.sale_price || 0,
                        special_request: newItem.special_request || '',
                        selectedAttributes: newItem.selectedAttributes || []
                    };
                    state.items = [...state.items, cartItem];
                    toast.success('Added to cart');
                }
                
                // Calculate total after ensuring valid data
                state.totalAmount = state.items.reduce(
                    (total, item) => total + (Number(item.sale_price) || 0) * item.quantity,
                    0
                );
                
                saveCartState(state);
              
            } else {
                // Show error if trying to add item from different country
                toast.error('You can only add products from the same country to your cart');
            }
            } catch (error) {
                console.error('Error adding to cart:', error);
                toast.error('Failed to add product to cart');
            }
        },
        removeFromCart: (state, action: PayloadAction<{
            id: number;
            selectedAttributes?: {
                id: number;
                value: string;
                name: string;
            }[];
        }>) => {
            const { id, selectedAttributes } = action.payload;
            
            if (selectedAttributes && selectedAttributes.length > 0) {
                // Remove item with matching ID and attributes
                state.items = state.items.filter(item => {
                    if (item.id !== id) return true;
                    if (!item.selectedAttributes) return false;
                    return JSON.stringify(item.selectedAttributes) !== JSON.stringify(selectedAttributes);
                });
            } else {
                // Remove item with matching ID (no attributes)
                state.items = state.items.filter(item => item.id !== id);
            }

            // Recalculate total amount
            state.totalAmount = state.items.reduce(
                (total, item) => total + ((item.sale_price ?? 0) * item.quantity),
                0
            );
            saveCartState(state);
        },
        updateQuantity: (state, action: PayloadAction<{ 
            id: number; 
            quantity: number;
            selectedAttributes?: {
                id: number;
                value: string;
                name: string;
            }[];
        }>) => {
            const { id, quantity, selectedAttributes } = action.payload;
            const itemIndex = state.items.findIndex(item => {
                if (item.id !== id) return false;
                if (!selectedAttributes || !item.selectedAttributes) {
                    return item.id === id && !item.selectedAttributes;
                }
                return item.id === id && 
                       JSON.stringify(item.selectedAttributes) === JSON.stringify(selectedAttributes);
            });

            if (itemIndex !== -1) {
                state.items[itemIndex].quantity = Math.max(1, quantity);
            }

            state.totalAmount = state.items.reduce(
                (total, item) => total + ((item.sale_price ?? 0) * item.quantity),
                0
            );
            saveCartState(state);
        },
        clearCart: (state) => {
            state.items = [];
            state.totalAmount = 0;
            saveCartState(state); // Add this line
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(storeCheckoutOrder.pending, (state) => {
                state.loading = true; // Show loading state
            })
            .addCase(storeCheckoutOrder.fulfilled, (state, action) => {
                state.orderData = action.payload; // Store the response
                state.loading = false;
            })
            .addCase(storeCheckoutOrder.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || ''; // Handle errors
            });
    },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, initializeCart } = cartSlice.actions;
export default cartSlice.reducer;