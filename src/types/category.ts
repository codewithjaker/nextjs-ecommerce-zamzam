import { JSX } from "react";

export type CategorySideBar = {
    name: string;
    icon: JSX.Element | string;
    subCategories: {
        name: string;
        icon: string;
        link: string;
    }[];
};



export type CategoryForMobile = {
    name: string;
    icon: string;
    subCategories: {
        name: string;
        icon: string;
        link: string;
    }[];
};

export type CategoryItem = {
    name: string;
    icon: string;
    path?: string; // Optional because top-level items might not have links
    subCategories?: SubCategoryItem[];
};

export type SubCategoryItem = {
    name: string;
    icon?: string; // Optional because not all subcategories have icons in your data
    link: string;
    subCategories?: SubSubCategoryItem[];
};

export type SubSubCategoryItem = {
    name: string;
    link: string;
    // No further nesting shown in your example
};