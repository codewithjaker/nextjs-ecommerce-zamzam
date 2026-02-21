import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "@/services/api.service";
import { WebsiteState } from '@/types/home';

const initialState: WebsiteState = {
    website_data_zam_zam: null,
    loading: false,
    error: null,
};

export const fetchWebsiteSetting = createAsyncThunk(
    "website/fetchWebsiteSetting",
    async () => {
        try {

            const cachedData = localStorage.getItem('website_data_zam_zam');

            if (cachedData) {
                const parsedData = JSON.parse(cachedData);

                return parsedData;
            }


            const response = await apiService.getWebsiteSetting();


            if (response) {
                localStorage.setItem('website_data_zam_zam', JSON.stringify(response));
            }

            return response;
        } catch (error) {
            console.error('Error fetching website settings:', error);
            throw error;
        }
    }
);

const websiteSlice = createSlice({
    name: "website",
    initialState,
    reducers: {

        clearWebsiteCache: (state) => {
            localStorage.removeItem('website_data_zam_zam');
            state.website_data_zam_zam = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchWebsiteSetting.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchWebsiteSetting.fulfilled, (state, action) => {
                state.loading = false;
                state.website_data_zam_zam = action.payload;
            })
            .addCase(fetchWebsiteSetting.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearWebsiteCache } = websiteSlice.actions;
export default websiteSlice.reducer;