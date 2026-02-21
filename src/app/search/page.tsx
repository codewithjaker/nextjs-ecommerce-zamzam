/* eslint-disable react-hooks/exhaustive-deps */
"use client"

import { useRouter, useSearchParams } from "next/navigation";
import { FaAngleRight, FaSearch, FaBoxOpen, FaAngleLeft, FaAngleDoubleLeft, FaAngleDoubleRight } from "react-icons/fa";
import { Suspense, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { fetchProducts } from "@/store/slices/homeSlice";
import Link from "next/link";
import SearchProduct from "@/components/common/searchProduct";

// Enhanced ProductCardSkeleton with shimmer effect
const ProductCardSkeleton = () => {
     return (
          <div className="animate-pulse bg-white p-4 rounded-2xl shadow-lg border border-gray-100 space-y-4 overflow-hidden relative">
               <div className="bg-gradient-to-r from-gray-200 to-gray-300 h-48 w-full rounded-xl" />
               <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded-full w-4/5" />
                    <div className="h-4 bg-gray-200 rounded-full w-3/5" />
                    <div className="h-6 bg-gray-300 rounded-xl w-1/3 mt-3" />
               </div>
               {/* Shimmer overlay */}
               <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent shimmer" />
          </div>
     );
};

// Enhanced Skeleton grid with responsive design
const SkeletonGrid = () => (
     <div className="mt-6 px-4 md:px-8">
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
               {[...Array(10)].map((_, index) => (
                    <ProductCardSkeleton key={index} />
               ))}
          </div>
     </div>
);

// No Results Component
const NoResults = ({ searchQuery }: { searchQuery: string }) => {
     return (
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
               <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mb-6">
                    <FaBoxOpen className="text-4xl text-gray-400" />
               </div>
               <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    No products found
               </h3>
               <p className="text-gray-600 max-w-md mb-6">
                    We couldnt find any products matching <span className="font-medium text-gray-800">"{searchQuery}"</span>. Try checking your spelling or using different keywords.
               </p>
               <Link
                    href="/"
                    className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
               >
                    Browse All Products
               </Link>
          </div>
     );
};

// Awesome Pagination Component
const Pagination = ({
     currentPage,
     totalPages,
     onPageChange,
     totalItems,
     itemsPerPage
}: {
     currentPage: number;
     totalPages: number;
     onPageChange: (page: number) => void;
     totalItems: number;
     itemsPerPage: number;
}) => {
     const getVisiblePages = () => {
          const delta = 2; // Number of pages to show on each side of current page
          const range = [];
          const rangeWithDots = [];

          for (
               let i = Math.max(2, currentPage - delta);
               i <= Math.min(totalPages - 1, currentPage + delta);
               i++
          ) {
               range.push(i);
          }

          if (currentPage - delta > 2) {
               rangeWithDots.push(1, '...');
          } else {
               rangeWithDots.push(1);
          }

          rangeWithDots.push(...range);

          if (currentPage + delta < totalPages - 1) {
               rangeWithDots.push('...', totalPages);
          } else {
               rangeWithDots.push(totalPages);
          }

          return rangeWithDots;
     };

     const startItem = (currentPage - 1) * itemsPerPage + 1;
     const endItem = Math.min(currentPage * itemsPerPage, totalItems);

     return (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 px-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100">
               {/* Results counter */}
               <div className="text-sm text-gray-600">
                    Showing <span className="font-semibold text-gray-800">{startItem}-{endItem}</span> of{' '}
                    <span className="font-semibold text-gray-800">{totalItems}</span> results
               </div>

               {/* Pagination controls */}
               <div className="flex items-center gap-2">
                    {/* First Page */}
                    <button
                         onClick={() => onPageChange(1)}
                         disabled={currentPage === 1}
                         className="p-2 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:text-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
                         aria-label="First page"
                    >
                         <FaAngleDoubleLeft className="text-sm" />
                    </button>

                    {/* Previous Page */}
                    <button
                         onClick={() => onPageChange(currentPage - 1)}
                         disabled={currentPage === 1}
                         className="p-2 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:text-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
                         aria-label="Previous page"
                    >
                         <FaAngleLeft className="text-sm" />
                    </button>

                    {/* Page Numbers */}
                    <div className="flex items-center gap-1">
                         {getVisiblePages().map((page, index) => (
                              page === '...' ? (
                                   <span key={`dots-${index}`} className="px-3 py-2 text-gray-400">
                                        ...
                                   </span>
                              ) : (
                                   <button
                                        key={page}
                                        onClick={() => onPageChange(page as number)}
                                        className={`w-10 h-10 rounded-xl border font-medium transition-all duration-200 shadow-sm hover:shadow-md ${currentPage === page
                                                  ? 'bg-gradient-to-br from-yellow-600 to-yellow-700 text-white  shadow-lg transform scale-105'
                                                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:text-blue-600'
                                             }`}
                                        aria-label={`Page ${page}`}
                                        aria-current={currentPage === page ? 'page' : undefined}
                                   >
                                        {page}
                                   </button>
                              )
                         ))}
                    </div>

                    {/* Next Page */}
                    <button
                         onClick={() => onPageChange(currentPage + 1)}
                         disabled={currentPage === totalPages}
                         className="p-2 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:text-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
                         aria-label="Next page"
                    >
                         <FaAngleRight className="text-sm" />
                    </button>

                    {/* Last Page */}
                    <button
                         onClick={() => onPageChange(totalPages)}
                         disabled={currentPage === totalPages}
                         className="p-2 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:text-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
                         aria-label="Last page"
                    >
                         <FaAngleDoubleRight className="text-sm" />
                    </button>
               </div>
          </div>
     );
};

// Search Header Component
const SearchHeader = ({ searchText, resultCount }: { searchText: string; resultCount: number }) => {
     return (
          <div className="bg-gray-200 text-black px-4 md:px-8 py-7">
               <div className="max-w-7xl mx-auto">
                    <div className="flex items-center gap-2 text-lg mb-4">
                         <Link
                              href="/"
                              className="hover:text-blue-200 cursor-pointer transition-colors duration-200 font-medium"
                         >
                              Home
                         </Link>
                         <FaAngleRight className="text-sm opacity-70" />
                         <span className="font-semibold text-black">Search Results</span>
                    </div>

                    <div className="flex items-center gap-4">
                         <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm">
                              <FaSearch className="text-2xl text-black" />
                         </div>
                         <div>
                              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                                   Search Results
                              </h1>
                              <p className="text-black text-lg">
                                   {resultCount > 0
                                        ? `Found ${resultCount} product${resultCount === 1 ? '' : 's'} for "${searchText}"`
                                        : `Searching for "${searchText}"`
                                   }
                              </p>
                         </div>
                    </div>
               </div>
          </div>
     );
};

// Main SearchResults component
const SearchResults = () => {
     const router = useRouter();
     const [mounted, setMounted] = useState(false);
     const [currentPage, setCurrentPage] = useState(1);
     const searchParams = useSearchParams();
     const searchText = searchParams?.get("q") || '';
     const dispatch = useDispatch<AppDispatch>();
     const locationState = useSelector((state: RootState) => state.location);
     const { products, loadingStates } = useSelector((state: RootState) => state.data);

     // Constants for pagination
     const ITEMS_PER_PAGE = 10;

     const getQueryParams = () => ({
          free_text: searchText || undefined
     });

     useEffect(() => {
          setMounted(true);
     }, []);

     useEffect(() => {
          if (!searchText) {
               router.push(`/`);
          }
     }, [searchText]);

     useEffect(() => {
          if (mounted && typeof window !== 'undefined') {
               const timer = setTimeout(() => {
                    dispatch(fetchProducts(getQueryParams()));
               }, 300);

               return () => clearTimeout(timer);
          }
     }, [searchText, dispatch, mounted, locationState?.country]);

     // Reset to page 1 when search changes
     useEffect(() => {
          setCurrentPage(1);
     }, [searchText]);

     // Calculate paginated products
     const getPaginatedProducts = () => {
          if (!products || products.length === 0) return [];

          const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
          const endIndex = startIndex + ITEMS_PER_PAGE;
          return products.slice(startIndex, endIndex);
     };

     // Calculate total pages
     const totalPages = products ? Math.ceil(products.length / ITEMS_PER_PAGE) : 0;
     const paginatedProducts = getPaginatedProducts();
     const totalItems = products?.length || 0;

     const handlePageChange = (page: number) => {
          setCurrentPage(page);
          // Scroll to top when page changes
          window.scrollTo({ top: 0, behavior: 'smooth' });
     };

     // Show loading skeleton while mounting or data loading
     if (!mounted || loadingStates.products) {
          return (
               <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
                    <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white px-4 md:px-8 py-12">
                         <div className="max-w-7xl mx-auto">
                              <div className="animate-pulse">
                                   <div className="h-6 bg-blue-800/50 rounded-full w-48 mb-4" />
                                   <div className="h-10 bg-blue-800/50 rounded-2xl w-64 mb-2" />
                                   <div className="h-6 bg-blue-800/50 rounded-full w-80" />
                              </div>
                         </div>
                    </div>
                    <SkeletonGrid />
               </div>
          );
     }

     const hasResults = products && products.length > 0;

     return (
          <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
               {/* Enhanced Header */}
               <SearchHeader
                    searchText={searchText}
                    resultCount={totalItems}
               />

               {/* Main Content */}
               <div className="w-full mx-auto px-4 md:px-8 py-8">
                    <div className="relative mb-8">
                         <SearchProduct
                              loading={loadingStates.products}
                              products={paginatedProducts}
                         />
                    </div>

                    {/* Pagination */}
                    {hasResults && totalPages > 1 && (
                         <div className="max-w-7xl mx-auto mt-8">
                              <Pagination
                                   currentPage={currentPage}
                                   totalPages={totalPages}
                                   onPageChange={handlePageChange}
                                   totalItems={totalItems}
                                   itemsPerPage={ITEMS_PER_PAGE}
                              />
                         </div>
                    )}

                    {/* Results Area */}
                    {!hasResults && searchText && (
                         <NoResults searchQuery={searchText} />
                    )}
               </div>
          </div>
     );
};

// Suspense wrapper with enhanced fallback
const SearchPage = () => {
     return (
          <Suspense
               fallback={
                    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
                         <SkeletonGrid />
                    </div>
               }
          >
               <SearchResults />
          </Suspense>
     );
};

export default SearchPage;