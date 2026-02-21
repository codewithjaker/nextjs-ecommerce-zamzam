import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "@/services/shopService";
import { OfferProduct, OfferProductParams } from '@/types/home';

const initialState: OfferProduct = {
     offer_product: [],
     loading: false,
     error: null,
};


export const singleOffer = createAsyncThunk(
     "fetch/singleOffer",
     async (params: OfferProductParams) => {
          try {
               const response = await apiService.findOfferProduct(params);
               return response;
          } catch (error) {
               throw error;
          }
     }
);
const offerSlice = createSlice({
     name: "offer",
     initialState,
     reducers: {},
     extraReducers: (builder) => {
          builder
               .addCase(singleOffer.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                    state.offer_product = []; // Reset offer to null while loading
               })
               .addCase(singleOffer.fulfilled, (state, action) => {
                    state.loading = false;
                    state.offer_product = action?.payload ?? [] // Ensure we get the correct data structure
               })
               .addCase(singleOffer.rejected, (state, action) => {
                    state.loading = false;
                    state.error = action.payload as string;
                    state.offer_product = [];
               });
     },
});

export default offerSlice.reducer;
