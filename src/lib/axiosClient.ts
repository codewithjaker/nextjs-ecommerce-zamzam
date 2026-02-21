/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';

const axiosClient = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
});
let authContext: any = null;

export const setAuthContext = (context: any) => {
    authContext = context;
};

axiosClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

axiosClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Clear local storage
            localStorage.clear();
            
            // Use auth context to logout if available
            if (authContext?.logout) {
                authContext.logout();
            }

            // Redirect to login
            window.location.href = '/';
        }
        return Promise.reject(error);
    }
);

export default axiosClient;