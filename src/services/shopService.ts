import axios from 'axios';
import { OfferProductParams, Product, Shop, shopParams } from '@/types/home';
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const axiosInstance = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

export const apiService = {
    findShop: async (params:shopParams): Promise<Shop[]> => {
        try {
            const response = await axiosInstance.post('/fetch/shop', params);
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch groups');
        }
    },

    findOfferProduct: async (params: OfferProductParams): Promise<Product[]> => {
        try {
            const response = await axiosInstance.post('/offer/product', params);
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch groups');
        }
    },
};