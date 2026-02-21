
// import axios from 'axios';
import { Group, Category, Product, Shop, Slider, Brand, OfferPage, ProductQueryParams, CheckoutOrderParams, SearchParams, shopParams, SellerRequestParams } from '@/types/home';
import { PaginatedResponse } from '@/types';
import axiosClient from '@/lib/axiosClient';

// const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// const axiosInstance = axios.create({
//     baseURL: API_URL,
//     headers: {
//         'Content-Type': 'application/json'
//     }
// });

export const apiService = {
    getGroups: async (): Promise<Group[]> => {
        try {
            const response = await axiosClient.get('/group/list');
            return response.data.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch groups');
        }
    },

    getSearchList: async (params: SearchParams) => {
        try {
            const response = await axiosClient.post('/get/search', params);
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch groups');
        }
    },

    getCategories: async (): Promise<Category[]> => {
        try {
            const response = await axiosClient.get('/category/list');
            // console.log(response.data.data,'sss')
            return response.data.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch categories');
        }
    },

    getProducts: async (params: ProductQueryParams): Promise<Product[]> => {
        try {
            const response = await axiosClient.post('/product/list', params);
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch products');
        }
    },

    getRelatedProducts: async (params: ProductQueryParams): Promise<Product[]> => {
        try {
            const response = await axiosClient.post('/product/list', params);
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch getRelatedProducts');
        }
    },

    getSliders: async (): Promise<Slider[]> => {
        try {
            const response = await axiosClient.get('/get/sliders');
            return response.data.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch products');
        }
    },

    getBrands: async (): Promise<Brand[]> => {
        try {
            const response = await axiosClient.post('/get/brands');
            return response.data.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch Brands');
        }
    },
    getShops: async (params: shopParams): Promise<Shop[]> => {
        try {
            const response = await axiosClient.post('/get/shops', params);
            return response.data.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch shops');
        }
    },
    findGroup: async (id: number | string | null) => {
        try {
            const response = await axiosClient.get(`/group/${id}`);
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch feature product');
        }
    },
    // getShops: async (page: number = 1, perPage: number = 10): Promise<PaginatedResponse<Shop>> => {
    //     try {
    //         const response = await axiosInstance.post('/get/shops', {
    //             page,
    //             per_page: perPage
    //         });
    //         return  response.data.data;
    //     } catch (error) {
    //         console.error(error)
    //         throw new Error('Failed to fetch shops');
    //     }
    // },
    getFeatureProducts: async (page: number = 1, perPage: number = 10, country: string | null): Promise<PaginatedResponse<Product>> => {
        try {
            const response = await axiosClient.post('feature/product', {
                page,
                per_page: perPage,
                type: '6',
                country: country
            });
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch feature product');
        }
    },
    getForYouProducts: async (page: number = 1, perPage: number = 10, country: string | null): Promise<PaginatedResponse<Product>> => {
        try {
            const response = await axiosClient.post('feature/product', {
                page,
                per_page: perPage,
                type: '1',
                country: country
            });
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch feature product');
        }
    },
    getPopularProducts: async (page: number = 1, perPage: number = 10, country: string | null): Promise<PaginatedResponse<Product>> => {
        try {
            const response = await axiosClient.post('feature/product', {
                page,
                per_page: perPage,
                type: '2',
                country: country
            });
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch feature product');
        }
    },
    getNewArrivalProducts: async (page: number = 1, perPage: number = 10, country: string | null): Promise<PaginatedResponse<Product>> => {
        try {
            const response = await axiosClient.post('feature/product', {
                page,
                per_page: perPage,
                type: '4',
                country: country
            });
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch feature product');
        }
    },
    getTrendingProducts: async (page: number = 1, perPage: number = 10, country: string | null): Promise<PaginatedResponse<Product>> => {
        try {
            const response = await axiosClient.post('feature/product', {
                page,
                per_page: perPage,
                type: '5',
                country: country
            });
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch feature product');
        }
    },
    getOffers: async (): Promise<OfferPage[]> => {
        try {
            const response = await axiosClient.post('/get/offers');
            return response.data.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch Offers');
        }
    },
    getGroupShops: async (id: string, lat?: number, lng?: number) => {
        try {
            const response = await axiosClient.post(`/get-group-shop`, {
                id,
                lat,
                lng
            });
            return response?.data?.data;
        } catch (error) {
            console.error(error);
            throw new Error('Failed to fetch group shops');
        }
    },
    findSingleProduct: async (params: ProductQueryParams) => {
        try {
            const response = await axiosClient.post('single/product', params);
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch feature product');
        }
    },
    storeOrder: async (params: CheckoutOrderParams) => {
        try {
            const response = await axiosClient.post('/order/placed', params);
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch products');
        }
    },

    getWebsiteSetting: async () => {
        try {
            const response = await axiosClient.get('web_settings');
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch products');
        }
    },


    getFaq: async () => {
        try {
            const response = await axiosClient.post('get_faq');
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch products');
        }
    },
    getCountries: async () => {
        try {
            const response = await axiosClient.get('get_countries');
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch products');
        }
    },


    privacy_policy: async () => {
        try {
            const response = await axiosClient.post(`/pages?slug=privacy_policy`)
            return response?.data?.data

        } catch (error) {
            console.log(error)
        }
    },
    refund_policy: async () => {
        try {
            const response = await axiosClient.post(`/pages?slug=refund_policy`)
            return response?.data?.data

        } catch (error) {
            console.log(error)
        }
    },
    terms_service: async () => {
        try {
            const response = await axiosClient.post(`/pages?slug=terms_service`)
            return response?.data?.data

        } catch (error) {
            console.log(error)
        }
    },
    about_us: async () => {
        try {
            const response = await axiosClient.post(`/pages?slug=about_us`)
            return response?.data?.data

        } catch (error) {
            console.log(error)
        }
    },
    storeSeller: async (params: SellerRequestParams) => {
        try {
            const response = await axiosClient.post('/vendor/registration', params);
            return response?.data?.data;
        } catch (error) {
            console.error(error)
            throw new Error('Failed to fetch groups');
        }
    },



};