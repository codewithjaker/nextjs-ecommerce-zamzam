export interface Product {
    slug: any;
    sale_price: any;
    brand: any;
    category: any;
    product_images: any;
    id: number;
    name: string;
    price: number;
    oldPrice?: number;
    image: string;
    stock?: number;
  }
  
  export interface Category {
    name: string;
    image: string;
    path?:string
  }
  

  
  export interface TrendingItem {
    id: number;
    image: string;
    name: string;
    rating: number;
    price: string;
    categories: string[];
    deliveryTime: string;
  }

  
export interface GoogleMapsResult {
  formatted_address: string;
  geometry: {
      location: {
          lat: () => number;
          lng: () => number;
      };
  };
}
export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  next_page_url: string | null;
  prev_page_url: string | null;
}


export type Order = {
  id: string;
  productName: string;
  orderDate: string;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled'; // example status values
  totalAmount: string; // or number if you'll parse the currency
};

export interface ProductQty{
    product_id:number
    qty:number
}