import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/types";

interface CartState {
     items_zam_zam: Product[];
}

const initialState: CartState = {
     items_zam_zam: [],
};

const viewSlice = createSlice({
     name: "view_zam_zam",
     initialState,
     reducers: {
          viewCard: (state, action: PayloadAction<Product | null>) => {
               const product = action.payload;
               

               // 🛡️ Guard check — যদি null হয়, return
               if (!product || !product.id) return;

               const isExist = state.items_zam_zam.find((item) => item?.id === product?.id);
               

               if (isExist) {
                    const others = state.items_zam_zam.filter((item) => item?.id !== product?.id);
                    state.items_zam_zam = [product, ...others];
               } else {
                    state.items_zam_zam = [product, ...state.items_zam_zam];
               }
          },
     },
});

export const { viewCard } = viewSlice.actions;
export default viewSlice.reducer;
