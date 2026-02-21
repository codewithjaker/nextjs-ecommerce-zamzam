import SingleShopContent from '@/components/shop/SingleShopContent';
import axios from 'axios';
import { Shop } from "@/types/home";

// Main Component
export default async function SingleShop({
    params,
}: {
    params: { name: string; id: string };
}) {
    try {
        return <SingleShopContent id={params.id} />;
    } catch (error) {
        console.error("Error fetching shop data:", error);
        return <div>Error loading shop data</div>;
    }
}

// Required for static export of dynamic routes
export async function generateStaticParams() {
    try {
        const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/get/shops`);
        const data = response.data?.data || [];

        if (!Array.isArray(data) || data.length === 0) {
     
            // i use dummy data for when data.length is zero :-----------------
            return [
                { name: "dummy-shop", id: "0" }
            ]; 
        }

        return data.map((shop: Shop) => ({
            name: shop.site_name?.toLowerCase().replace(/ & |, |\s+/g, '-'),
            id: shop.shop_id?.toString() ?? '',
        }));
    } catch (error) {
        console.error("Error generating static params:", error);
        return [];
    }
}

