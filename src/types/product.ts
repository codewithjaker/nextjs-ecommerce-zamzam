export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    image: string;
    stock: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface ProductCreateInput {
    name: string;
    description: string;
    price: number;
    category: string;
    image: string;
    stock: number;
}

export interface ProductUpdateInput {
    name?: string;
    description?: string;
    price?: number;
    category?: string;
    image?: string;
    stock?: number;
}
