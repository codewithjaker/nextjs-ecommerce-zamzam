/* eslint-disable @typescript-eslint/ban-ts-comment */
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "@/services/authService";
import { AuthState, CustomerAddress, orderParams, Review, UserProfile } from '@/types/auth';

const initialState: AuthState = {
    authresponse: [],
    order_list: [],
    address_list: [],
    reviews: [],
    loading: false,
    error: null,
};



// Thunk for handling login
export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async ({ email, password ,phone,otp,code,country_code}: { email?: string | null; password: string | null,phone?:string | null,otp:string | null,code?:string | null,country_code?:string | null }) => {
        try {
            const response = await apiService.login(email, password,phone,otp,code,country_code);
            // @ts-ignore
            if(response?.access_token){
                localStorage.setItem("authData", JSON.stringify(response));
                localStorage.setItem("isLoggedIn", "true");
                // @ts-ignore
                localStorage.setItem("token", response.access_token);
                // @ts-ignore
                localStorage.setItem("user", JSON.stringify(response.user));
                // @ts-ignore
                localStorage.setItem("tokenType", response.token_type);
                // @ts-ignore
                localStorage.setItem("expiresIn", response.expires_in.toString());
            }
            return response;
        } catch (error) {
            throw error;
        }
    }
);

export const updateProfileUser = createAsyncThunk(
    "auth/updateProfileUser",
    async ( params:UserProfile) => {
        try {
            const response = await apiService.updateUser(params);
            // @ts-ignore
            if(response?.access_token && response?.user){
                localStorage.setItem("authData", JSON.stringify(response));
                // @ts-ignore
                localStorage.setItem("user", JSON.stringify(response?.user));
            }
            return response;
        } catch (error) {
            throw error;
        }
    }
);
export const fetchOrderReview = createAsyncThunk(
    "auth/fetchOrderReview",
    async ( params:Review) => {
        try {
            const response = await apiService.getReviews(params);
            return response;
        } catch (error) {
            throw error;
        }
    }
);
export const storeReview = createAsyncThunk(
    "auth/fetchCustomerOrder",
    async ( params:Review) => {
        try {
            const response = await apiService.storeRating(params);
            return response;
        } catch (error) {
            throw error;
        }
    }
);

export const fetchCustomerOrder = createAsyncThunk(
    "auth/fetchCustomerOrder",
    async ( params:orderParams) => {
        try {
            const response = await apiService.getCustomerOrder(params);
            return response;
        } catch (error) {
            throw error;
        }
    }
);


export const fetchCustomerAddress = createAsyncThunk(
    "auth/fetchCustomerAddress",
    async () => {
        try {
            const response = await apiService.getCustomerAddress();
            return response;
        } catch (error) {
            throw error;
        }
    }
);


export const saveCustomerAddress = createAsyncThunk(
    "auth/saveCustomerAddress",
    async (params:CustomerAddress) => {
        try {
            const response = await apiService.storeCustomerOrder(params);
            console.log(response,'asdasdsad');
            
            return response;
        } catch (error) {
            throw error;
        }
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.authresponse = action.payload;
                //  @ts-ignore
                state.user = action.payload.user;
                 // @ts-ignore
                state.token = action.payload.access_token;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Profile Update
            .addCase(updateProfileUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProfileUser.fulfilled, (state, action) => {
                state.loading = false;
                state.authresponse = action.payload;
            })
            .addCase(updateProfileUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            //Order List
            .addCase(fetchCustomerOrder.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCustomerOrder.fulfilled, (state, action) => {
                state.loading = false;
                // @ts-ignore
                state.order_list = action.payload?.data;
            })
            .addCase(fetchCustomerOrder.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
             //fetchOrderReview List
             .addCase(fetchOrderReview.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchOrderReview.fulfilled, (state, action) => {
                state.loading = false;
                // @ts-ignore
                state.reviews = action.payload?.data;
            })
            .addCase(fetchOrderReview.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            
             //fetchCustomerAddressess List
             .addCase(fetchCustomerAddress.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCustomerAddress.fulfilled, (state, action) => {
                state.loading = false;
                state.address_list = action.payload;
            })
            .addCase(fetchCustomerAddress.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            
             //saveCustomerAddress List
             .addCase(saveCustomerAddress.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(saveCustomerAddress.fulfilled, (state, action) => {
                state.loading = false;
                state.address_list = action.payload;
            })
            .addCase(saveCustomerAddress.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });

    },
});

export default authSlice.reducer;
