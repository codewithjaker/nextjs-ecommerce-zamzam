/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { FaBiking, FaStar, FaClock, FaMapMarkerAlt,   } from "react-icons/fa";
import { Product } from "@/types/home";
import ProductImage from "../common/ProductImage";
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Link from "next/link";
import Card from "./Card";
import { useMemo } from "react";

// Enhanced ProductCardSkeleton with gold shimmer
const ProductCardSkeleton = () => (
     <div className="animate-pulse bg-gradient-to-br from-amber-50/50 to-yellow-50/30 p-4 rounded-2xl shadow-lg border border-amber-200/50 space-y-4 overflow-hidden relative">
          <div className="bg-gradient-to-r from-amber-200/50 to-yellow-200/50 h-48 w-full rounded-xl" />
          <div className="space-y-2">
               <div className="h-4 bg-amber-200/50 rounded-full w-4/5" />
               <div className="h-4 bg-amber-200/50 rounded-full w-3/5" />
               <div className="h-6 bg-amber-300/50 rounded-xl w-1/3 mt-3" />
          </div>
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-amber-50/40 to-transparent gold-shimmer" />
     </div>
);

// Enhanced ShopSkeleton with gold theme
const ShopSkeleton = () => (
     <div className="mb-12 bg-gradient-to-br from-amber-50/30 to-yellow-50/20 rounded-3xl p-6 shadow-lg border border-amber-200/30">
          <div className="flex items-center space-x-6 animate-pulse">
               <div className="w-28 h-28 bg-gradient-to-r from-amber-200/50 to-yellow-200/50 rounded-2xl flex-shrink-0" />
               <div className="flex flex-col space-y-3 flex-1">
                    <div className="w-64 h-8 bg-amber-200/50 rounded-2xl" />
                    <div className="w-48 h-6 bg-amber-200/50 rounded-2xl" />
                    <div className="flex space-x-4 mt-2">
                         <div className="w-32 h-6 bg-amber-200/50 rounded-full" />
                         <div className="w-24 h-6 bg-amber-200/50 rounded-full" />
                    </div>
               </div>
          </div>

          <div className="mt-8">
               <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
                    {Array.from({ length: 6 }).map((_, i) => (
                         <ProductCardSkeleton key={i} />
                    ))}
               </div>
          </div>
     </div>
);

type ShopGroup = {
     shop: {
          site_name: any;
          shop_id: any;
          id: string;
          name: string;
          image: string;
          delivery_time: string;
          address: string;
          rating?: number;
     };
     products: Product[];
};

interface SearchProductProps {
     loading: boolean;
     products: Product[];
}

const SearchProduct = ({ loading, products }: SearchProductProps) => {
     
     const groupedProducts = useMemo(() => {
          if (!Array.isArray(products)) return {};

          return products.reduce<Record<string, ShopGroup>>((acc, product) => {
               const shopId = product.shop_id;

               if (!acc[shopId]) {
                    acc[shopId] = {
                         shop: {
                              id: shopId,
                              name: product?.shop?.site_name || 'Unknown Shop',
                              image: product?.shop?.light_logo || '/images/default-shop.png',
                              delivery_time: product?.shop?.filter_type || 'Standard delivery',
                              address: product?.shop?.address || 'Dhaka',
                              rating: Math.random() * 2 + 3 // Random rating between 3-5 for demo
                              ,
                              site_name: undefined,
                              shop_id: undefined
                         },
                         products: []
                    };
               }

               acc[shopId].products.push(product);
               return acc;
          }, {});
     }, [products]);

     // Custom navigation handlers
   

    
     if (loading) {
          return (
               <div className="px-4 md:px-8 mt-6 space-y-8">
                    {Array.from({ length: 3 }).map((_, i) => (
                         <ShopSkeleton key={i} />
                    ))}
               </div>
          );
     }

     if (!loading && (!products || products.length === 0)) {
          return (
               <div className="text-center py-16 px-4">
                    <div className="max-w-6xl mx-auto">
                         <div className="w-32 h-32 bg-gradient-to-br from-amber-100 to-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-amber-200">
                              <FaBiking className="text-5xl text-amber-400" />
                         </div>
                         <h2 className="text-3xl font-bold text-amber-800 mb-3">
                              No Products Found
                         </h2>
                         <p className="text-amber-600/80 text-lg mb-8">
                              We couldnt find any products matching your search criteria.
                         </p>
                         <Link
                              href="/products"
                              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-8 py-4 rounded-2xl font-semibold hover:from-amber-600 hover:to-yellow-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 border border-amber-400"
                         >
                              Explore All Products
                         </Link>
                    </div>
               </div>
          );
     }
     
     return (
          <div className="space-y-8 md:space-y-12">
               {Object.values(groupedProducts).map((group, index) => (
                    <section
                         key={group.shop.id}
                         className="group bg-gradient-to-br from-amber-50/30 to-yellow-50/20 rounded-3xl p-4 sm:p-6 md:p-8 shadow-lg border border-amber-200/30 hover:shadow-2xl transition-all duration-500 hover:border-amber-300/50"
                         style={{
                              animationDelay: `${index * 100}ms`,
                         }}
                    >
                         {/* Shop Header */}
                         <div   className="group">
                              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
                                   <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                                        {/* Shop Avatar with Gold Border */}
                                        <div className="relative self-start sm:self-auto">
                                             <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-300"></div>
                                             <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden bg-white shadow-lg border border-amber-200">
                                                  <ProductImage
                                                       product={group.shop.image}
                                                       width={96}
                                                       height={96}
                                                       className="object-cover w-full h-full transform group-hover:scale-110 transition duration-500"
                                                  />
                                             </div>
                                        </div>

                                        {/* Shop Info */}
                                        <div className="flex-1 min-w-0">
                                             <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                                                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-900 to-yellow-800 bg-clip-text text-transparent truncate">
                                                       {group.shop.name}
                                                  </h2>
                                                  {group.shop.rating && (
                                                       <div className="flex items-center gap-1 bg-gradient-to-r from-amber-400 to-yellow-500 text-white px-2 py-1 rounded-full text-xs sm:text-sm font-semibold w-fit">
                                                            <FaStar className="text-xs" />
                                                            <span>{group.shop.rating.toFixed(1)}</span>
                                                       </div>
                                                  )}
                                             </div>

                                             <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-amber-700/80">
                                                  <div className="flex items-center gap-1 sm:gap-2 bg-amber-100/80 px-2 sm:px-3 py-1.5 rounded-full border border-amber-200">
                                                       <FaBiking className="text-amber-600 text-sm sm:text-base" />
                                                       <span className="font-semibold text-amber-800">{group.shop.delivery_time}</span>
                                                  </div>

                                                  <div className="flex items-center gap-1 sm:gap-2 bg-amber-100/80 px-2 sm:px-3 py-1.5 rounded-full border border-amber-200">
                                                       <FaMapMarkerAlt className="text-amber-600 text-sm sm:text-base" />
                                                       <span className="font-medium text-amber-800">{group.shop.address}</span>
                                                  </div>

                                                  <div className="flex items-center gap-1 sm:gap-2 bg-gradient-to-r from-amber-200/80 to-yellow-200/80 px-2 sm:px-3 py-1.5 rounded-full border border-amber-300">
                                                       <FaClock className="text-amber-700 text-sm sm:text-base" />
                                                       <span className="font-semibold text-amber-900">Open Now</span>
                                                  </div>
                                             </div>
                                        </div>
                                   </div>

                                   {/* View Shop Button */}
                                 
                              </div>
                         </div>

                         {/* Products Carousel */}
                         <div className="mt-4 sm:mt-6 relative">
                              {/* Custom Navigation Buttons - Desktop */}
                              <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 left-0 right-0 z-10 pointer-events-none">
                                   {/* <button
                                        onClick={() => handlePrev(group.shop.id)}
                                        className="absolute -left-6 bg-gradient-to-r from-amber-500 to-yellow-500 text-white w-12 h-12 rounded-2xl shadow-2xl border border-amber-400 hover:from-amber-600 hover:to-yellow-600 transition-all duration-200 transform hover:scale-110 pointer-events-auto flex items-center justify-center"
                                   >
                                        <FaChevronLeft className="text-lg" />
                                   </button>
                                   <button
                                        onClick={() => handleNext(group.shop.id)}
                                        className="absolute -right-6 bg-gradient-to-r from-amber-500 to-yellow-500 text-white w-12 h-12 rounded-2xl shadow-2xl border border-amber-400 hover:from-amber-600 hover:to-yellow-600 transition-all duration-200 transform hover:scale-110 pointer-events-auto flex items-center justify-center"
                                   >
                                        <FaChevronRight className="text-lg" />
                                   </button> */}
                              </div>

                              {/* Mobile Navigation Buttons */}
                              {/* <div className="flex lg:hidden justify-center gap-4 mb-4">
                                   <button
                                        onClick={() => handlePrev(group.shop.id)}
                                        className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white w-10 h-10 rounded-xl shadow-lg border border-amber-400 hover:from-amber-600 hover:to-yellow-600 transition-all duration-200 flex items-center justify-center"
                                   >
                                        <FaChevronLeft />
                                   </button>
                                   <button
                                        onClick={() => handleNext(group.shop.id)}
                                        className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white w-10 h-10 rounded-xl shadow-lg border border-amber-400 hover:from-amber-600 hover:to-yellow-600 transition-all duration-200 flex items-center justify-center"
                                   >
                                        <FaChevronRight />
                                   </button>
                              </div> */}

                              {/* Swiper Slider */}
                              {/* <Swiper
                                   onSwiper={(swiper) => {
                                        if (!swiperRef.current) swiperRef.current = {};
                                        swiperRef.current[group.shop.id] = swiper;
                                   }}
                                   modules={[Navigation, Autoplay]}
                                   autoplay={{
                                        delay: 5000,
                                        disableOnInteraction: true,
                                   }}
                                   spaceBetween={12}
                                   slidesPerView={1.2}
                                   breakpoints={{
                                        320: {
                                             slidesPerView: 1.3,
                                             spaceBetween: 12
                                        },
                                        400: {
                                             slidesPerView: 1.5,
                                             spaceBetween: 14
                                        },
                                        480: {
                                             slidesPerView: 1.8,
                                             spaceBetween: 14
                                        },
                                        560: {
                                             slidesPerView: 2.2,
                                             spaceBetween: 16
                                        },
                                        640: {
                                             slidesPerView: 2.5,
                                             spaceBetween: 16
                                        },
                                        768: {
                                             slidesPerView: 3,
                                             spaceBetween: 18
                                        },
                                        900: {
                                             slidesPerView: 3.5,
                                             spaceBetween: 18
                                        },
                                        1024: {
                                             slidesPerView: 4,
                                             spaceBetween: 20
                                        },
                                        1200: {
                                             slidesPerView: 4.5,
                                             spaceBetween: 20
                                        },
                                        1280: {
                                             slidesPerView: 5,
                                             spaceBetween: 20
                                        },
                                        1440: {
                                             slidesPerView: 5.5,
                                             spaceBetween: 22
                                        },
                                        1536: {
                                             slidesPerView: 6,
                                             spaceBetween: 24
                                        },
                                   }}
                                   className="!overflow-visible gold-slider"
                              >
                                   
                              </Swiper> */}

                              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                                   {group.products.map((product, idx) => (
                                      
                                             <div key={
                                                  idx
                                             } className="p-1">
                                                  <Card item={product} />
                                             </div>
                                       
                                   ))}
                              </div>

                          
                             
                         </div>

                         {/* Shop Footer */}
                         <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-amber-200/50">
                              <Link
                                   href={`/products`}
                                   className="inline-flex items-center justify-center w-full bg-gradient-to-r from-amber-100/50 to-yellow-100/30 text-amber-800 py-3 sm:py-4 rounded-xl font-semibold hover:from-amber-200/50 hover:to-yellow-200/30 transition-all duration-300 border border-amber-200 hover:border-amber-300 hover:shadow-lg group text-sm sm:text-base"
                              >
                                   <span>View All  Products</span>
                                   <FaBiking className="ml-2 transform group-hover:translate-x-1 transition-transform duration-200" />
                              </Link>
                         </div>
                    </section>
               ))}

               {/* Gold Theme Styles */}
               <style jsx global>{`
        .gold-slider .swiper-slide {
          transition: transform 0.3s ease;
        }
        
        .gold-slider .swiper-slide:hover {
          transform: translateY(-4px);
        }
        
        .gold-shimmer {
          animation: goldShimmer 3s infinite;
        }
        
        @keyframes goldShimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        /* Custom scrollbar for gold theme */
        ::-webkit-scrollbar {
          width: 6px;
        }
        
        ::-webkit-scrollbar-track {
          background: #fef3c7;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #f59e0b, #d97706);
          border-radius: 3px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #d97706, #b45309);
        }
      `}</style>
          </div>
     );
};

export default SearchProduct;