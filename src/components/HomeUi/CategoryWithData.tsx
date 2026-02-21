/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import Link from 'next/link';
import ProductImage from '@/components/common/ProductImage';
import { Group } from '@/types/home';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { useRef } from 'react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

interface CategorySectionProps {
    categories: Group[];
}

export default function CategorySection({ categories }: CategorySectionProps) {
    const swiperRef = useRef<any>(null);
    const categoryList = Array.isArray(categories) ? categories : [];

    return (
        <div className="max-w-[98%] mx-auto md:px-4 py-6">
            {/* Mobile UI (unchanged) */}
            <div className="block md:hidden">
                <div className="grid grid-cols-5 gap-1 py-1">
                    {categoryList.slice(0, 10).map((category, index) => (
                        <div
                            key={index}
                            className="p-2 text-center transition-transform hover:scale-105"
                        >
                            <Link
                                href={
                                    `/groupProduct?group=${category?.name?.toLowerCase()
                                        .replace(/[^a-z0-9]+/g, '-')
                                        .replace(/^-+|-+$/g, '')
                                        .replace(/-+/g, '-')
                                        .replace(/ & |, |\s+/g, '-')}&gId=${category?.id}`
                                }
                                className="block"
                            >
                                <div className="flex items-center justify-center  mx-auto w-[60px] h-[60px] overflow-hidden">
                                    <ProductImage
                                        product={category?.image || 'https://i.ibb.co.com/wrL5bDQD/traditional-gulas-dish-arrangement-with-smartphone-1.jpg'}
                                        width={100}
                                        height={100}
                                        className="w-full h-full object-contain border-gray-200 bg-gray-50 rounded-xl p-1 border"
                                    />
                                </div>
                                <div className="mt-2 text-[9px] text-black font-medium">
                                    {category.name}
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
                <div className='flex justify-end hidden cursor-pointer'>
                    <Link href={'/all-categories'} className='border p-2 bg-yellow-600 text-white text-[10px] rounded-md mt-1 cursor-pointer'> All-categories</Link>
                </div>
            </div>

            {/* Desktop UI - Modern Design with Swiper */}
            <div className="hidden md:block">
                <div className=" text-center relative py-4 px-4">
                    {/* Gradient Background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-50/80 via-white to-yellow-50/80 rounded-3xl"></div>

                    {/* Animated Gradient Border */}
                    <div className="absolute inset-0 rounded-3xl p-1 opacity-20 animate-gradient-x"></div>

                    {/* Content */}
                    <div className="relative z-10">
                        {/* Gradient Badge */}
                        <div className="inline-block mb-5">
                            <span className="inline-flex items-center px-4 py-2 text-sm font-semibold text-yellow-700 bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-full border border-yellow-200 shadow-sm">
                                <span className="mr-2 w-1.5 h-1.5 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full"></span>
                                Curated Collections
                            </span>
                        </div>

                        {/* Gradient Text */}
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-yellow-600 via-yellow-700 to-yellow-800 bg-clip-text text-transparent">
                                Shop by Categories
                            </span>
                        </h2>

                        {/* Animated Subtitle */}
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed animate-fade-in-up">
                            Discover our wide range of premium products organized by category
                        </p>

                        {/* Animated Underline */}
                        <div className="mt-6 flex justify-center">
                            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 rounded-full animate-pulse"></div>
                        </div>
                    </div>
                </div>

                {/* Header with View More and Navigation */}
                <div className='flex justify-between items-center mb-6'>
                    <div></div> {/* Empty div for spacing */}
                    <div className='flex items-center gap-4'>
                        {/* Navigation Buttons */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => swiperRef.current?.slidePrev()}
                                className="bg-white w-10 h-10 rounded-full shadow-md flex items-center justify-center hover:bg-yellow-600 hover:text-white transition-all duration-300 border border-gray-200"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                onClick={() => swiperRef.current?.slideNext()}
                                className="bg-white w-10 h-10 rounded-full shadow-md flex items-center justify-center hover:bg-yellow-600 hover:text-white transition-all duration-300 border border-gray-200"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>

                        {/* View More Button */}
                        <Link
                            href={'/all-categories'}
                            className='border border-gray-300 px-4 py-2 rounded-2xl text-gray-600 hover:bg-yellow-600 hover:text-white hover:border-yellow-600 transition-all duration-300 cursor-pointer text-sm font-medium'
                        >
                            View More
                        </Link>
                    </div>
                </div>

                {/* Swiper Slider */}
                <div className="relative">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        spaceBetween={15}
                        slidesPerView={7}
                        onSwiper={(swiper) => {
                            swiperRef.current = swiper;
                        }}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        breakpoints={{
                            320: {
                                slidesPerView: 2,
                                spaceBetween: 10
                            },
                            640: {
                                slidesPerView: 3,
                                spaceBetween: 10
                            },
                            768: {
                                slidesPerView: 4,
                                spaceBetween: 12
                            },
                            1024: {
                                slidesPerView: 5,
                                spaceBetween: 15
                            },
                            1280: {
                                slidesPerView: 7,
                                spaceBetween: 15
                            }
                        }}
                        className="category-swiper"
                    >
                        {categoryList.slice(0, 14).map((category, index) => (
                            <SwiperSlide key={index}>
                                <div className="relative group overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-lg transition-all duration-300 border p-3 h-full">
                                    <Link
                                        href={
                                            `/groupProduct?group=${category?.name?.toLowerCase()
                                                .replace(/[^a-z0-9]+/g, '-')
                                                .replace(/^-+|-+$/g, '')
                                                .replace(/-+/g, '-')
                                                .replace(/ & |, |\s+/g, '-')}&gId=${category?.id}`
                                        }
                                        className="block h-full"
                                    >
                                        <div className="p-3 flex flex-col items-center h-full">
                                            <div className="relative w-24 h-16 mb-4 rounded-2xl flex items-center justify-center p-3 transition-colors">
                                                <ProductImage
                                                    product={category?.image || 'https://i.ibb.co.com/wrL5bDQD/traditional-gulas-dish-arrangement-with-smartphone-1.jpg'}
                                                    width={150}
                                                    height={50}
                                                    className=""
                                                />
                                            </div>
                                            <h3 className="text-xs font-semibold text-yellow-600 transition-colors text-center">
                                                {category.name}
                                            </h3>
                                            <div className="mt-1 text-xs text-yellow-600 transition-colors">
                                                Shop now →
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>

            {/* Tablet/MD UI */}
            <div className="hidden sm:block md:hidden">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Categories</h2>
                <div className="grid grid-cols-3 gap-4">
                    {categoryList.slice(0, 6).map((category, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg shadow-xs overflow-hidden border border-gray-100 hover:shadow-md transition-all"
                        >
                            <Link
                                href={`/group/${category?.name?.toLowerCase().replace(/ & |, |\s+/g, '-')}/${category?.id}`}
                                className="block p-4"
                            >
                                <div className="flex flex-col items-center">
                                    <div className="w-16 h-16 mb-3 rounded-xl bg-gray-50 flex items-center justify-center p-2">
                                        <ProductImage
                                            product={category?.image || 'https://i.ibb.co.com/wrL5bDQD/traditional-gulas-dish-arrangement-with-smartphone-1.jpg'}
                                            width={64}
                                            height={64}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <span className="text-sm font-medium text-gray-800 text-center">
                                        {category.name || 'Category'}
                                    </span>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}