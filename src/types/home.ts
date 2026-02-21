/* eslint-disable @typescript-eslint/no-explicit-any */
import { ReactNode } from "react";

export interface Group {
    rating: number;
    products: any;
    id: number;
    name: string;
    name_bn: string | null;
    status: string;
    order_by: number;
    shop_id: string;
    image: string;
    icon: string;
    is_home_page: number;
    design_pattern: string;
    create_by: number;
    deleted_at: string | null;
    created_at: string;
    updated_at: string;
    categories: Category[];
}

export interface Category {
    id: number;
    shop_id?: string | null;
    sl?: number | null;
    item_id: number;
    name?: string | null;
    name_bn?: string | null;
    status: "0" | "1";
    create_by: number | null;
    deleted_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
    icon?: string | null;
    slug?: string | null;
    image?: string | null;
    banner?: string | null;
    parent_id?: number | null;
    parent_category?:ParentCategory[];
}

export interface ParentCategory {
    id: number;
    shop_id?: string | null;
    sl?: number | null;
    item_id: number;
    name?: string | null;
    name_bn?: string | null;
    status: "0" | "1";
    create_by: number | null;
    deleted_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
    icon?: string | null;
    slug?: string | null;
    image?: string | null;
    banner?: string | null;
    parent_id?: number | null;
}
export interface Variant {
    id?: number;
    product_id?: number;
    regular_price?: number;
    discount_price?: number;
    discount_percentage?: number;
    sale_price?: number;
    sku?: string;
    created_at?: string;
    updated_at?: string;
    attribute_values?: AttributeValue[];
}

export interface AttributeValue {
    id?: number;
    slug?: string;
    attribute_id?: number;
    value?: string;
    language?: string;
    meta?: string | null;
    created_at?: string;
    updated_at?: string;
    attributes?: Attribute;
    pivot: {
        product_variant_id?: number;
        attribute_value_id?: number;
    };
}

export interface Attribute {
    id?: number;
    slug?: string;
    language?: string;
    name?: string;
    shop_id?: number;
    created_at?: string;
    updated_at?: string;
}
export interface Stock {
    id?: number;
    product_id?: number;
    variant_id?: number;
    quantity?: number;
    available_quantity?: number;
    created_at?: string;
    updated_at?: string;
}

export interface Product {
    whatsapp_button: string;
    video_url: string;
    slug: string;
    rating_count: number;
    reviews: any;
    stock_status: string;
    quantity: ReactNode;
    id: number;
    product_id?: string;
    shop_id: string;
    shop: Shop;
    brand: Brand;
    category: Category;
    item_id: number;
    category_id: number;
    brand_id: number;
    unit_id: number;
    name: string;
    name_bn?: string;
    purchase_price?: number;
    sale_price?: number | null;
    type?: number;
    over_stock?: number;
    stock_alert?: number;
    has_varient: "0" | "1";
    status: "0" | "1";
    create_by: number;
    deleted_at?: string;
    created_at?: string;
    updated_at?: string;
    product_detail?: ProductDetail;
    product_images?: ProductImage[];
    regular_price:number | null;
    is_new:boolean | true;
    discount:number | null;
    rating:number | null;
    meta_description:string | null;
    attribute_product?: [] | null;
    variants?: Variant[] | null;
    stock? : Stock[] | null;
}

export interface ProductDetail {
    id: number;
    product_id: number;
    sku?: string;
    slug?: string;
    meta_title?: string;
    meta_description?: string;
    keyword?: string;
    custom_url?: string;
    attribute_id?: number;
    type?: number;
    created_at?: string;
    updated_at?: string;
    currency_code:string | null;
    currency_symbol:string | null;
    country:string | null;
    sale_price:number | null;
    regular_price:number | null;
    discount_price:number | null;
    key_features:string | null;
    specification:string | null;
    description:string | null;
}

export interface ProductImage {
    attribute_value_id: null;
    id: number;
    product_id: number;
    path?: string;
    created_at?: string;
    updated_at?: string;
    product_variant_id?: string;
}


export interface Shop {
  items: any;
  isClosed: any;
  contact: ReactNode;
  id: number;
  shop_cat_id?: number | null;
  shop_id?: string | null;
  light_logo?: string | null;
  dark_logo?: string | null;
  favicon?: string | null;
  banner?: string | null;
  site_name?: string | null;
  phone?: string | null;
  email?: string | null;
  timezone: number;
  lang?: string | null;
  currency: number;
  copyright_text?: string | null;
  address?: string | null;
  fixed_commission: number;
  commission_percantage: number;
  status: "0" | "1"; // 0 - Active | 1 - Active (Check this logic, seems redundant)
  create_by?: number | null;
  deleted_at?: string | null; // Assuming it's a date, use `Date | null` if handling dates properly
  created_at?: string | null; // Use `Date | null` if handling dates properly
  updated_at?: string | null; // Use `Date | null` if handling dates properly
  categories: Category[];
  price: number | null;
  rating: number | null;
  estimate_time: number | null;
  symbol:string | null;
  start_time:string | null;
  end_time:string | null;
  current_address:string | null;
  tag:string | null;
  filter_type:string | null;
  brands?:Brand[] | null;
}

export interface Slider {
    alt: string;
    buttonText: any;
    buttonText: ReactNode | MotionValueNumber | MotionValueString;
    id: number | null;
    sl: number | null;
    title?: string | null;
    description?: string | null;
    link?: string | null;
    image: string | null;
    status: 0 | 1; // 0 - Inactive | 1 - Active
    create_by: number | null; // Foreign key referencing `users.id`
    created_at?: string | null; // Use `Date | null` if handling as Date object
    updated_at?: string | null; // Use `Date | null` if handling as Date object
}
export interface Brand {
    premium: unknown;
    id: number | null;
    shop_id: string | null;
    sl?: number | null;
    name?: string | null;
    name_bn?: string | null;
    status: "0" | "1";
    image?: string | null;
    create_by: number | null;
    deleted_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
}

export interface OfferPage {
    id: number;
    banner?: string;
    title?: string;
    description?: string;
    start_datetime: string;
    end_datetime: string;
    offer_type: number;
    offer_code?: string;
    create_by: number;
    created_at?: string;
    updated_at?: string;
}
export interface GroupShop {
    estimate_time: string | null;
    latitude: string | null;
    longitude: number | null;
    shop_id: string | null;
    site_name:  string | null;
}
interface LoadingStates {
    getFaq: boolean;
    groups: boolean;
    categories: boolean;
    products: boolean;
    shops: boolean;
    sliders: boolean;
    featureProducts: boolean;
    forYouProducts: boolean;
    popularProducts: boolean;
    popularProductsHome: boolean;
    forYouProductsHome:boolean;
    newarrivalProducts: boolean;
    trendingProducts: boolean;
    single_group: boolean;
    newArrival: boolean;
    trending: boolean;
    groupShops: boolean;
    brands: boolean;
    offers: boolean;
    singleProduct: boolean;
    singleGroup: boolean;
    featureProductsHome:boolean;
    trendingProductsHome:boolean;
    faq:boolean;
     createSeller: boolean,
}
export interface Faq{
    order: any;
    question:string,
    answer:string,
    status:number
}
export interface StoreState {
    groups: Group[];
    categories: Category[];
    products: Product[];
    related_products: any;
    shops: Shop[];
    sliders: Slider[];
    featureProducts: Product[];
    featureProductsHome: Product[];
    brands: Brand[];
    forYouProducts: Product[];
    forYouProductsHome: Product[];
    newarrivalProductsHome: Product[];
    popularProducts: Product[];
    popularProductsHome: Product[];
    newarrivalProducts: Product[];
    trendingProducts: Product[];
    trendingProductsHome: Product[];
    groupShops: GroupShop[];
    offers: OfferPage[];
    singleProduct: Product | null;
    single_group: Group | null;
    status_code:any;
    loading: boolean;
    error: string | null;
    loadingStates: LoadingStates;
    faq_list: Faq[];
}

export interface ShopState {
    shop: Shop | null;
    loading: boolean;
    error: string | null;
}

export interface ProductQueryParams {
    shop_id?: string | null;
    country?: string | null;
    page?: number;
    category_id?: string | number | null;
    brand_id?: string | null;
    per_page?: number | null;
    parent_id?: string | null;
    sort_by?: string;
    price_min?: number;
    price_max?: number;
    search?: string;
    status?: string;
    type?: boolean;
    // Add any other query parameters you need
}

export interface CartItem extends Product {
    quantity: number;
    special_request?: string;
    selectedAttributes?: {
        id: number;
        value: string;
        name: string;
    }[];
    
}
interface CustomerInfo {
    name?: string | null;
    email?: string | null;
    phone?: string | null;
    city?: string | null;
}

export interface CheckoutOrderParams {
    orderId?: string | null;
    items?: CartItem[] | [];
    totalAmount?: number | null;
    deliveryFee?: number | null;
    finalAmount?: number | null;
    deliveryAddress?: string | null;
    paymentMethod?: string | null;
    delivery_instruction?: string | null;
    customerInfo?: CustomerInfo | null;
}
// Add this interface
export interface WebsiteSetting {
    id: number;
    logo: string;
    banner: string;
    title: string;
    favicon: string | null;
    tax: number | null;
    meta_title: string | null;
    meta_description: string | null;
    created_at: string | null;
    updated_at: string;
}

export interface shopParams{
    shop_id?: string | null;
    id?: string | null;
    lat?: number | null;
    lng?: number | null;
    page?: number | null;
    per_page?: number | null;
    is_rest?: boolean | null;
    country?: string | null;
}

export interface WebsiteState {
    website_data_zam_zam: WebsiteSetting | null;
    loading: boolean;
    error: string | null;
}

export interface OfferProductParams{
    offer_id?: string | null;
    page?: number | null;
    per_page?: number | null;
    country?: string | null;
    brand_id?: string | null;
    category_id?: string | null;
}

export interface SearchParams{
    text?: string | null;
    country?: string | null;
}


export interface SearchProductParams{
    name?: string | null;
    category_name?: string | null;
    brand_name?: string | null;
    item_name?: string | null;
}

export interface OfferProduct{
    offer_product: Product[];
    loading: boolean;
    error: string | null;
}

export interface SearchList{
    search_list: SearchProductParams[];
    loading: boolean;
    error: string | null;
}

export interface SellerRequestParams{
    company_name?: string | null;
    shop_name?: string | null;
    phone?: string | null;
    company_phone?: string | null;
    email?: string | null;
    address?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    logo?: File | null;
    banner?: File | null;
}