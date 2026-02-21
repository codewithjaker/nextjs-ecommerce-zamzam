"use client"
import ProductImage from './ProductImage';
import { Product } from '@/types/home';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice';
import { useState, useEffect } from 'react';
import { RootState } from '@/store/store';

const ProductCardHorizontal = ({ product }: { product: Product }) => {
     const dispatch = useDispatch();
     const cartItems = useSelector((state: RootState) => state.cart.items);
     const cartItem = cartItems.find(item => item.id === product.id);
     const [isInCart, setIsInCart] = useState(!!cartItem);
     const [quantity, setQuantity] = useState(cartItem?.quantity || 1);

     const handleAddToCart = (e: React.MouseEvent) => {
          e.preventDefault();
          dispatch(addToCart({ ...product, quantity: 1 }));
          setIsInCart(true);
     };

     const handleUpdateQuantity = (amount: number, e: React.MouseEvent) => {
          e.preventDefault();
          const newQuantity = quantity + amount;
          if (newQuantity >= 1) {
               setQuantity(newQuantity);
               dispatch(addToCart({
                    ...product,
                    quantity: newQuantity
               }));
          }
     };

     useEffect(() => {
          if (cartItem) {
               setIsInCart(true);
               setQuantity(cartItem.quantity);
          } else {
               setIsInCart(false);
               setQuantity(1);
          }
     }, [cartItem]);

     return (
          <div className="bg-white rounded-xl border border-gray-100 shadow-xs hover:shadow-sm">
               <div className="flex p-3 gap-3">
                    {/* Image container */}
                    <div className="relative w-24 h-24 flex-shrink-0">
                         <ProductImage
                              product={product.product_images?.[0]?.path || ''}
                              width={96}
                              height={96}
                              className="w-full h-full object-cover rounded-lg"
                         />
                         <div className="absolute top-1 right-1 flex gap-1">
                              {product?.discount && (
                                   <span className="px-1.5 py-0.5 text-xs font-medium bg-rose-500 text-white rounded">
                                        {product.discount}% off
                                   </span>
                              )}
                              {product?.is_new && (
                                   <span className="px-1.5 py-0.5 text-xs font-medium bg-emerald-500 text-white rounded">
                                        New
                                   </span>
                              )}
                         </div>
                    </div>

                    {/* Content container */}
                    <div className="flex flex-col flex-1 min-w-0">
                         <div className="flex-1">
                              <h4 className="font-medium text-gray-900 truncate">{product.name}</h4>
                              <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                                   {product?.meta_description}
                              </p>
                         </div>

                         {/* Price and Cart Controls */}
                         <div className="flex items-center justify-between mt-2">
                              <div className="flex flex-col">
                                   <span className="font-semibold text-gray-900">
                                        {product?.product_detail?.sale_price} {product?.product_detail?.currency_code}
                                   </span>
                                   {product?.product_detail?.discount_price && (
                                        <span className="text-xs text-gray-400 line-through">
                                             {product?.product_detail?.regular_price}
                                        </span>
                                   )}
                              </div>

                              {!isInCart ? (
                                   <button
                                        onClick={handleAddToCart}
                                        className="px-3 py-1.5 text-sm font-medium rounded-lg bg-gray-900 text-white hover:bg-gray-800"
                                   >
                                        Add
                                   </button>
                              ) : (
                                   <div className="flex items-center bg-gray-50 rounded-lg">
                                        <button
                                             onClick={(e) => handleUpdateQuantity(-1, e)}
                                             className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-l-lg"
                                        >
                                             <span className="mb-0.5">−</span>
                                        </button>
                                        <span className="w-8 text-center font-medium text-gray-900">
                                             {quantity}
                                        </span>
                                        <button
                                             onClick={(e) => handleUpdateQuantity(1, e)}
                                             className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-r-lg"
                                        >
                                             +
                                        </button>
                                   </div>
                              )}
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default ProductCardHorizontal;