import axios from "axios";
import { ProductQty } from "@/types";

export const fetchShippingAreas = async (countryId?: string | number) => {
    const url = countryId
        ? `${process.env.NEXT_PUBLIC_API_URL}/shipping_area?is_api=true&country_id=${countryId}`
        : `${process.env.NEXT_PUBLIC_API_URL}/shipping_area?is_api=true`;
    const response = await axios.get(url);
    return response.data;
};

export const fetchShippingCharge = async (data: { products: ProductQty[], zone_id: number }) => {
    const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/shipping_charge`, data);
    return response.data;
};