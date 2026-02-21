import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/types";
import toast from "react-hot-toast";

interface CartState {
     items1: Product | null;
     items2: Product | null;
}

const initialState: CartState = {
     items1: null,
     items2: null,
};

const compareSlice = createSlice({
     name: "compare",
     initialState,
     reducers: {
          setItem1: (state, action: PayloadAction<Product | null>) => {
               const product = action.payload;
               state.items1 = product
               // toast.success("successfully added")
          },

          setItem2: (state, action: PayloadAction<Product | null>) => {
               const product = action.payload;
               state.items2 = product
               // toast.success("successfully added")
          },

          clearItem: (state) => {
               state.items1 = null
               state.items2 = null
               // toast.success("Product clear from compare list...")
          }
     },
});

export const { setItem1, setItem2, clearItem } = compareSlice.actions;
export default compareSlice.reducer;
