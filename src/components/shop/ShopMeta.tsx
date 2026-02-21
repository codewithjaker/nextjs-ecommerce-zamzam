'use client';


import { Shop } from '@/types/home';

export default function ShopMeta({ shop }: { shop: Shop | null }) {
     if (!shop) return null;

     return (
          <>
               <title>{shop?.site_name}</title>
               <meta name="description" content={`Order online from ${shop?.site_name}. ${shop.current_address || 'Best quality food and service'}. Estimated delivery time: ${shop?.estimate_time}`} />
               <meta name="keywords" content={`${shop?.site_name}, ${shop?.current_address}, food delivery, online ordering, 'restaurant'}`} />
               <meta property="og:title" content={`${shop?.site_name} - Online Ordering`} />
               <meta property="og:description" content={`Order online from ${shop?.site_name}. ${shop?.tag || 'Best quality food and service'}`} />
               <meta property="og:image" content={shop?.light_logo || ''} />
               <meta property="og:type" content="website" />
          </>
     );
}