// import axios from 'axios';
import { AuthResponse, CustomerAddress, orderParams, OrderResponse,  Review, ReviewResponse, UserProfile } from '@/types/auth';
import { PaginatedResponse } from '@/types';
import axiosClient from '@/lib/axiosClient';
// const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

// const axiosInstance = axios.create({
//     baseURL: API_URL,
//     headers: {
//         'Content-Type': 'application/json'
//     }
// });

export const apiService = {
    login: async (email?: string | null, password: string | null,phone?:string | null,otp:string| null,code?:string | null,country_code?:string | null): Promise<AuthResponse[]> => {
        try {
            const response = await axiosClient.post('/login', { email, password,phone,otp,code,country_code });
            return response?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to login');
        }
    },

    updateUser: async (params: UserProfile ): Promise<AuthResponse[]> => {
        try {
            const token = localStorage.getItem('token');
            const response = await axiosClient.post(`/profile/update?api_token=${token}`, params, {
                headers: {
                    // 'Authorization': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to update User');
        }
    },

    getCustomerOrder: async (params: orderParams ): Promise<PaginatedResponse<OrderResponse>> => {
        try {
            const token = localStorage.getItem('token');
            const response = await axiosClient.post(`/customer/order/list?api_token=${token}`, params, {
                headers: {
                    // 'Authorization': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch groups');
        }
    },

    getReviews: async (params: Review ): Promise<PaginatedResponse<ReviewResponse>> => {
        try {
            const token = localStorage.getItem('token');
            const response = await axiosClient.post(`/get/reviews?api_token=${token}`, params, {
                headers: {
                    // 'Authorization': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch groups');
        }
    },

    storeRating: async (params: Review ): Promise<OrderResponse> => {
        try {
            const token = localStorage.getItem('token');
            const response = await axiosClient.post(`/order/review?api_token=${token}`, params, {
                headers: {
                    // 'Authorization': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch groups');
        }
    },

    getCustomerAddress: async (): Promise<CustomerAddress[]> => {
        try {
            const token = localStorage.getItem('token');
            const response = await axiosClient.get(`/customer/addresses?api_token=${token}`, {
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });
            return response?.data?.data || [];
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch customer Addresses');
        }
    },

    storeCustomerOrder: async (params: CustomerAddress ): Promise<CustomerAddress[]> => {
        try {
            const token = localStorage.getItem('token');
            const response = await axiosClient.post(`/customer/addresses?api_token=${token}`, params, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response?.data?.data || [];
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch customer Addresses');
        }
    },
};