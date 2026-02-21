'use client';

import { useState } from 'react';
import { IoMdClose } from 'react-icons/io';
import { Product } from '@/types/home';
import ProductImage from '../common/ProductImage';
import Link from 'next/link';

const OfferedModal = ({ offerProduct }: { offerProduct: Product[] }) => {
    const [isOpen, setIsOpen] = useState(true);

   
    const isLoading = !offerProduct || offerProduct.length === 0;


    const findDiscountProduct = !isLoading
        ? offerProduct.filter((product) => product!.product_detail!.discount_price! > 0)[0]
        : null;

    if (!isOpen) return null;

    const productSlug = findDiscountProduct?.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .replace(/-+/g, '-')
        .replace(/ & |, |\s+/g, '-');

    return (
        <div className="fixed inset-0 z-[1000] bg-black/50 flex items-center justify-center">
            <div className="relative bg-white rounded-2xl p-6 w-[90%] max-w-4xl  shadow-xl overflow-hidden">
                {/* Close icon */}
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 cursor-pointer text-2xl text-gray-500 hover:text-black"
                    aria-label="Close"
                >
                    <IoMdClose />
                </button>

                {/* Modal Content */}
                <div className="flex flex-col md:flex-row justify-center items-center gap-6">
                    {isLoading ? (
                        // Skeleton loader while data is loading
                        <>
                            <div className="flex-1 space-y-4">
                                <div className="h-6 w-32 bg-gray-200 rounded animate-pulse"></div>
                                <div className="h-8 w-48 bg-gray-200 rounded animate-pulse"></div>
                                <div className="h-6 w-40 bg-gray-200 rounded animate-pulse"></div>
                                <div className="h-10 w-32 bg-gray-200 rounded animate-pulse"></div>
                            </div>
                            <div className="flex-1">
                                <div className="w-full h-48 bg-gray-200 rounded-xl animate-pulse"></div>
                            </div>
                        </>
                    ) : findDiscountProduct ? (
                      
                        <>
                            {/* Left Content */}
                            <div className="flex-1 space-y-4">
                                <p className="text-yellow-500 font-semibold">Deal of the Day</p>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                                    {findDiscountProduct.name}
                                </h2>

                                <div className="flex items-center gap-2 text-lg">
                                    <span className="text-green-600 font-bold text-3xl">
                                        {findDiscountProduct.product_detail?.sale_price}{findDiscountProduct.product_detail?.currency_code}
                                    </span>
                                    <span className="text-orange-500 font-semibold text-sm">
                                        {findDiscountProduct.product_detail?.discount_price}{findDiscountProduct.product_detail?.currency_code} Off
                                    </span>
                                    <span className="line-through text-gray-400">
                                        {findDiscountProduct.product_detail?.regular_price}{findDiscountProduct.product_detail?.currency_code}
                                    </span>
                                </div>

                                {/* Rating and CTA */}
                                <div className="flex items-center gap-2">
                                    ⭐⭐⭐⭐☆ <span className="text-sm text-gray-500">(32 rates)</span>
                                </div>

                                    <Link onClick={()=>setIsOpen(false)} href={`/details?title=${productSlug}&pId=${findDiscountProduct?.id}&slug=${findDiscountProduct?.product_detail?.slug}`}>
                                        <button className="bg-green-500 cursor-pointer text-white px-6 py-2 rounded-md hover:bg-green-600 transition">
                                            Shop Now
                                        </button>
                                </Link>
                            </div>

                            {/* Right Image */}
                            <div className="flex-1">
                                <ProductImage
                                    product={findDiscountProduct.product_images?.[0]?.path || ''}
                                    width={160}
                                    height={160}
                                    className="rounded-xl !object-cover max-h-full w-auto"
                                />
                            </div>
                        </>
                    ) : (
                        // Message when no offer is available
                        <div className="w-full text-center py-8">
                            <p className="text-xl font-medium text-gray-600">No offer available</p>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="mt-4 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md transition"
                            >
                                Close
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OfferedModal;