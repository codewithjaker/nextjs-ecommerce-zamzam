import axios from 'axios';
const API_URL = process.env.NEXT_PUBLIC_API_URL;
export const paymentService = {
    initializePayment: async (paymentData: any) => {
        try {
            if (typeof window !== 'undefined') {
                const token = localStorage.getItem('token');
                const response = await axios.post(`${API_URL}/order/payment?api_token=${token}`, paymentData, {
                    withCredentials: true,
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
                return response.data;
            }
        } catch (error) {
            console.error('order Error:', error);
            throw new Error('Payment initialization failed');
        }
    },

};