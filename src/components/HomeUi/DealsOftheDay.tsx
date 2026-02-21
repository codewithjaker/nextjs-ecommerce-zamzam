/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
"use client";
import { Product } from '@/types/home';
import Link from 'next/link';
import {  FaStar, FaFire } from 'react-icons/fa';
import ProductImage from '../common/ProductImage';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
// import { useState, useEffect } from 'react';

const generateProductUrl = (product: Product) => {
    const slug = product?.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .replace(/-+/g, '-')
        .replace(/ & |, |\s+/g, '-');

    return `/details?title=${slug}&pId=${product?.id}&slug=${product?.product_detail?.slug || slug}`;
};

const DealsOfTheDay = ({ trendingProducts }: { trendingProducts: Product[] }) => {
    const {loadingStates}=useSelector((state:RootState)=>state.data)
    // const calculateTimeLeft = () => {
    //     const endDate = new Date();
    //     endDate.setDate(endDate.getDate() + 1);
    //     endDate.setHours(23, 59, 59, 999);

    //     const difference = +endDate - +new Date();

    //     return {
    //         days: Math.max(0, Math.floor(difference / (1000 * 60 * 60 * 24))),
    //         hours: Math.max(0, Math.floor((difference / (1000 * 60 * 60)) % 24)),
    //         minutes: Math.max(0, Math.floor((difference / 1000 / 60) % 60)),
    //         seconds: Math.max(0, Math.floor((difference / 1000) % 60))
    //     };
    // };

    // const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    // useEffect(() => {
    //     const timer = setInterval(() => {
    //         setTimeLeft(calculateTimeLeft());
    //     }, 1000);

    //     return () => clearInterval(timer);
    // }, []);

    if (loadingStates.trendingProductsHome) {
        return (
            <section className="px-4 py-16 bg-gradient-to-b from-green-50 to-white">
                <div className="container mx-auto ">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[...Array(4)].map((_, idx) => (
                            <div key={`skeleton-${idx}`} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
                                <div className="h-64 bg-gray-200 animate-pulse relative">
                                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                                        {[...Array(4)].map((_, i) => (
                                            <div key={i} className="bg-white bg-opacity-90 w-12 h-12 rounded-md animate-pulse"></div>
                                        ))}
                                    </div>
                                </div>
                                <div className="p-5 space-y-3">
                                    <div className="h-5 bg-gray-200 animate-pulse rounded w-3/4"></div>
                                    <div className="flex">
                                        {[...Array(5)].map((_, i) => (
                                            <div key={i} className="w-4 h-4 bg-gray-200 animate-pulse rounded-full mr-1"></div>
                                        ))}
                                    </div>
                                    <div className="h-4 bg-gray-200 animate-pulse rounded w-1/2"></div>
                                    <div className="flex justify-between items-center">
                                        <div className="h-6 bg-gray-200 animate-pulse rounded w-16"></div>
                                        <div className="h-8 w-8 bg-gray-200 animate-pulse rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className=" py-12 bg-gradient-to-b from-green-50 to-white">
            <div className="max-w-[98%] mx-auto ">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-3 md:mb-10">
                    <div className="flex items-center mb-6 md:mb-0">
                        <div className="bg-red-100 p-3 rounded-full mr-4">
                            <FaFire className="text-red-500 text-2xl" />
                        </div>
                        <div>
                            <h2 className="text-xl md:text-3xl font-bold text-gray-900">Deals of the Day</h2>
                            <p className="text-gray-600 mt-1 text-xs md:text-xl">Limited time offers on trending products</p>
                        </div>
                    </div>

                    <Link
                        href={'/products?type=trending'}
                        className="flex items-center text-yellow-600 hover:text-green-800 font-medium transition-colors border-b border-yellow-600 pb-1"
                    >
                        Browse All Products
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </Link>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
                    {trendingProducts?.slice(0, 5).map((product) => {
                        const discountPercentage = product.product_detail?.regular_price && product.product_detail?.sale_price
                            ? Math.round(((product.product_detail.regular_price - product.product_detail.sale_price) / product.product_detail.regular_price) * 100)
                            : 0;


                        const productUrl = generateProductUrl(product);

                        return (
                            <div key={product.id} className='border rounded '>
                                <Link href={productUrl}
                                    className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300  "
                                >
                                    <div className="block">
                                        {/* Product Image with Badges */}
                                        <div className="relative  overflow-hidden">
                                            <ProductImage
                                                product={product.product_images?.[0]?.path || ''}
                                                width={400}
                                                height={400}
                                                className=" w-full h-full group-hover:scale-105 transition-transform duration-500"
                                            />

                                            {/* Discount Badge */}
                                            {discountPercentage > 0 && (
                                                <div className="absolute top-4 right-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-md">
                                                    {discountPercentage}% OFF
                                                </div>
                                            )}

                                           
                                           
                                        </div>
                                    </div>

                                    {/* Product Info */}
                                    <div className="p-2">
                                        {/* Category & Brand */}
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                                {product.category?.name || 'Electronics'}
                                            </span>
                                            <span className="text-sm hidden md:block md:text-xs font-medium text-yellow-600">
                                                {product.brand?.name || 'Premium Brand'}
                                            </span>
                                        </div>

                                        {/* Product Title */}
                                        <h3 className="font-semibold text-gray-900 hover:text-green-600 line-clamp-2 h-7 md:h-6 mt-2">
                                            {product.name}
                                        </h3>

                                        {/* Rating */}
                                        {/* <div className="flex hidden md:block items-center mt-3">
                                            <div className="flex text-yellow-400">
                                                {[...Array(5)].map((_, i) => (
                                                    <FaStar
                                                        key={i}
                                                        className={`w-4 h-4 ${i < Math.floor(product.rating || 0) ? 'fill-current' : 'text-gray-300'}`}
                                                    />
                                                ))}
                                            </div>
                                            <span className="text-xs text-gray-500 ml-2">
                                                ({0} reviews)
                                            </span>
                                        </div> */}

                                        {/* Price & Add to Cart */}
                                        <div className="mt-5 flex items-center justify-between">
                                            <div>
                                                <span className="text-yellow-600 font-bold text-xl">
                                                    {product.product_detail?.sale_price}&nbsp;{product?.product_detail?.currency_code}
                                                </span>
                                                {product.product_detail?.regular_price && product.product_detail?.sale_price !== product.product_detail?.regular_price && (
                                                    <span className="ml-2 line-through text-gray-400 text-sm">
                                                        {product.product_detail?.regular_price}&nbsp;{product?.product_detail?.currency_code}
                                                    </span>
                                                )}

                                                {
                                                    product.product_detail?.sale_price !== product.product_detail?.regular_price && <p className="text-xs text-gray-500 mt-1">
                                                        You save  {(product.product_detail?.regular_price! - (product.product_detail)?.sale_price!).toFixed(2)} AED
                                                    </p>
                                                }
                                               
                                            </div>
                                            {/* <button
                                                className="flex items-center justify-center text-green-600 rounded-full cursor-pointer px-2 transition-colors bg-gray-200 "
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    // Add to cart logic here
                                                }}
                                                aria-label="Add to cart"
                                            >
                                                Details
                                            </button> */}
                                        </div>

                                      
                                    </div>
                                </Link>
                            </div>
                        );
                    })}
                </div>

                {/* View More Button (Mobile) */}
                <div className="mt-10 text-center md:hidden">
                    <Link
                        href="/products"
                        className="inline-block py-1 px-3 md:px-6 md:py-3 bg-yellow-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                    >
                        View All Deals
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default DealsOfTheDay;