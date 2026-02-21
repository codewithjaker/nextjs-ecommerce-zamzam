import { ReactNode } from "react";

export interface AuthResponse {
    access_token: string | null;
    token_type: string  | null;
    expires_in: number  | null;
    user: User  | null;
}
export interface UserProfile {
    name?:string | null,
    phone?:string | null,
    email?:string | null,
    address?:string | null,
    current_password?:string | null,
    new_password?:string | null,
    image?:File | null,
}

export interface ProductImage {
    id: number;
    product_id: number;
    path: string;
    created_at: string;
    updated_at: string;
}

export interface Product {
    id: number;
    product_id: string;
    name: string;
    product_images: ProductImage[];
}

export interface OrderProduct {
    attributes: any;
    price: ReactNode;
    order_id: number;
    product_id: number;
    order_quantity: string;
    unit_price: number;
    sub_total: number;
    special_request: string;
    product: Product;
}

export interface Orders {
    tracking_id: string | null;
    is_rating: number;
    sub_total_amount: ReactNode;
    address: ReactNode;
    date: string | number | Date;
    id: number;
    txn_id: string;
    order_status: string;
    user_id: number;
    customer_name: string;
    customer_contact: string;
    total_amount: number;
    billing_address: string;
    shipping_address: string | null;
    delivery_fee: number;
    discount: number;
    customer_email: string | null;
    order_products: OrderProduct[];
}

export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface OrderResponse {
    status_code?: string | null;
    status_description?: string | null;
    data: Orders[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: PaginationLink[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
}

export interface orderParams{
    id?:number | null,
    txn_id?:number | null,
    status?:string | null,
    days_filter?:string | null,
    payment_status?:string | null,
    date?:string | null,
    per_page?:string | null,
    page?:string | null,

}

export interface CustomerAddress {
    id?: number | null;
    user_id?: number | null;
    address_name?: string | null;
    address?: string | null;
    building_number?: number | string  | null;
    door_number?: number | string  | null;
    phone?: number | string  | null;
    type?: 'house' | 'office' | 'other' | string  | null;
    instructions?: string  | null;
    latitude?: number | string  | null;
    longitude?: number | string  | null;
    country?: string  | null;
    city?: string  | null;
    created_at?: string  | null;
    updated_at?: string  | null;
  }

export interface Review {
    id?: number;
    per_page?: string | null;
    page?: string | null;
    order_id?: string | null;
    user_id?: number | null;
    shop_id?: string | null;
    product_id?: string | null;
    comment?: string | null;
    rating?: number | null;
    photos?: string | null;
}


export interface User {
    id: number;
    role_id: number | null;
    shop_id: string;
    branch_id: number;
    name: string;
    email: string;
    phone: string;
    image: string | null;
    email_verified_at: string | null;
    status: string;
    type: number;
    create_by: number | null;
    deleted_at: string | null;
    created_at: string;
    updated_at: string;
    password?: string;
    is_rider: number;
    address?:string | null;
}

export interface ReviewResponse {
    status_code?: string | null;
    status_description?: string | null;
    data: Review[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: PaginationLink[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
}

export interface AuthState {
    authresponse: AuthResponse[];
    order_list: Orders[];
    address_list: CustomerAddress[];
    reviews: ReviewResponse[];
    loading: boolean;
    error: string | null;
}
