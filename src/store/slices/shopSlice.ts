/* eslint-disable @typescript-eslint/ban-ts-comment */
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "@/services/shopService";
import { shopParams, ShopState } from '@/types/home';

const initialState:ShopState = {
    shop: null,
    loading: false,
    error: null,
};



// Thunk for handling login
export const singleShop = createAsyncThunk(
    "fetch/singleShop",
    async ( params:shopParams) => {
        try {
            const response = await apiService.findShop(params);
            return response;
        } catch (error) {
            throw error;
        }
    }
);
const shopSlice = createSlice({
    name: "shop",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(singleShop.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(singleShop.fulfilled, (state, action) => {
            state.loading = false;
            // @ts-ignore
            state.shop = action.payload // Ensure we get the correct data structure
        })
        .addCase(singleShop.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
            state.shop = null;  // Reset shop to null on error
        });
    },
});

export default shopSlice.reducer;
