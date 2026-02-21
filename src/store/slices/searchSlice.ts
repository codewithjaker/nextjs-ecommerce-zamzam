import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "@/services/api.service";
import { SearchList, SearchParams } from "@/types/home";


const initialState: SearchList = {
     search_list: [],
     loading: false,
     error: null,
};


export const searchList = createAsyncThunk(
     "fetch/searchList",
     async (params: SearchParams) => {
          try {
               const response = await apiService.getSearchList(params);
               return response;
          } catch (error) {
               throw error;
          }
     }
);
const SearchSlice = createSlice({
     name: "searchList",
     initialState,
     reducers: {},
     extraReducers: (builder) => {
          builder
               .addCase(searchList.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                    state.search_list = []; // Reset Search to null while loading
               })
               .addCase(searchList.fulfilled, (state, action) => {
                    state.loading = false;
                    state.search_list = action?.payload ?? [] // Ensure we get the correct data structure
               })
               .addCase(searchList.rejected, (state, action) => {
                    state.loading = false;
                    state.error = action.payload as string;
                    state.search_list = [];
               });
     },
});

export default SearchSlice.reducer;
