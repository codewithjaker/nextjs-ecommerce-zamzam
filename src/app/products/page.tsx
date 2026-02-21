/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { useState, useEffect, Suspense } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSearchParams, useRouter } from "next/navigation";
import { RootState } from "@/store/store";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { LucideArrowDownUp } from "lucide-react";
import { IoMdArrowDropdownCircle } from "react-icons/io";
import {
     fetchTrendingNowProducts,
     fetchFeatureProducts,
     fetchNewArrivalProducts,
     fetchPopularProducts,
     fetchForYouProducts
} from '@/store/slices/homeSlice';
import FilterSidebar from "@/components/common/filterBar";
import Card from "@/components/common/Card";

interface PaginationLink {
     url: string | null;
     label: string;
     active: boolean;
}

interface PaginationData {
     current_page: number;
     last_page: number;
     links: PaginationLink[];
     total: number;
     data: any[];
}

const ProductContent = () => {
     const dispatch = useDispatch();
     const router = useRouter();
     const searchParams = useSearchParams();
     const locationState = useSelector((state: RootState) => state.location);

     const productType = searchParams.get('type') || 'new-arrival';
     const pageParam = searchParams.get('page');

     const [pagination, setPagination] = useState<PaginationData | null>(null);
     const [sortOrder, setSortOrder] = useState('');
     const [searchTerm, setSearchTerm] = useState('');
     const [isLoading, setIsLoading] = useState(false);
     const [priceRange, setPriceRange] = useState({ min: '', max: '' });
     const [isFilterOpen, setIsFilterOpen] = useState(false);

     const currentPage = pageParam ? parseInt(pageParam) : 1;

     const updateURL = (page: number, type?: string) => {
          const params = new URLSearchParams(searchParams.toString());
          params.set('page', page.toString());

          if (type) {
               params.set('type', type);
          }

          router.replace(`?${params.toString()}`, { scroll: false });
     };

     const fetchProducts = async (page: number, type: string) => {
          setIsLoading(true);
          try {
               let response;
               const params = {
                    page,
                    per_page: 15,
                    country: null
               };

               switch (type) {
                    case 'new-arrival':
                         response = await dispatch(fetchNewArrivalProducts(params) as any);
                         break;
                    case 'featured':
                         response = await dispatch(fetchFeatureProducts(params) as any);
                         break;
                    case 'popular':
                         response = await dispatch(fetchPopularProducts(params) as any);
                         break;
                    case 'trending':
                         response = await dispatch(fetchTrendingNowProducts(params) as any);
                         break;
                    case 'for-you':
                         response = await dispatch(fetchForYouProducts(params) as any);
                         break;
                    default:
                         response = await dispatch(fetchNewArrivalProducts(params) as any);
               }

               if (response?.payload) {
                    setPagination(response.payload);
                    window.scrollTo({ top: 0, behavior: "smooth" });
               }
          } catch (error) {
               console.error('Error fetching products:', error);
          } finally {
               setIsLoading(false);
          }
     };

     useEffect(() => {
          fetchProducts(currentPage, productType);
     }, [currentPage, productType, locationState.country]);

     useEffect(() => {
          updateURL(1, productType);
     }, [productType]);

     const handleProductTypeChange = (newType: string) => {
          updateURL(currentPage, newType);
     };

     const handlePageChange = (page: number) => {
          updateURL(page);
     };

     const getPageTitle = () => {
          return productType.split('-').map(word =>
               word.charAt(0).toUpperCase() + word.slice(1)
          ).join(' ') + ' Products';
     };

     const filterProducts = () => {
          if (!pagination?.data) return [];

          let filteredData = [...pagination.data];

          if (searchTerm) {
               filteredData = filteredData.filter(product =>
                    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    product.product_detail?.meta_title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    product.category?.name?.toLowerCase().includes(searchTerm.toLowerCase())
               );
          }

          if (priceRange.min || priceRange.max) {
               filteredData = filteredData.filter(product => {
                    const price = product.product_detail?.sale_price || 0;
                    const minPrice = priceRange.min ? parseFloat(priceRange.min) : 0;
                    const maxPrice = priceRange.max ? parseFloat(priceRange.max) : Infinity;
                    return price >= minPrice && price <= maxPrice;
               });
          }

          return filteredData;
     };

     const handleSort = (order: string) => {
          setSortOrder(order);
          if (pagination?.data) {
               const sortedData = [...pagination.data].sort((a, b) => {
                    const priceA = a.product_detail?.sale_price || 0;
                    const priceB = b.product_detail?.sale_price || 0;
                    return order === 'asc' ? priceA - priceB : priceB - priceA;
               });
               setPagination({ ...pagination, data: sortedData });
          }
     };
     const renderPagination = () => {
          if (!pagination || pagination.last_page <= 1) return null;

          const lastPage = pagination.last_page;
          const visiblePages = 3; 

          return (
               <div className="flex justify-center items-center gap-2 my-8 flex-wrap">
                    {/* Prev */}
                    <Button
                         variant="outline"
                         className="rounded-full w-10 h-10 disabled:opacity-40"
                         onClick={() => handlePageChange(currentPage - 1)}
                         disabled={currentPage === 1}
                    >
                         ←
                    </Button>

                    {/* Numbers */}
                    <div className="flex items-center gap-1 sm:gap-2">
                         {[...Array(Math.min(visiblePages, lastPage))].map((_, i) => {
                              const pageNum = i + 1;
                              return (
                                   <Button
                                        key={pageNum}
                                        onClick={() => handlePageChange(pageNum)}
                                        className={`rounded-full w-9 h-9 text-sm
              ${currentPage === pageNum
                                                  ? "bg-yellow-600 text-black "
                                                  : "bg-gray-100 hover:bg-gray-200 text-black"
                                             }`}
                                   >
                                        {pageNum}
                                   </Button>
                              );
                         })}

                         {/* DOTS */}
                         {lastPage > visiblePages + 1 && (
                              <span className="px-2 text-black">...</span>
                         )}

                         {/* Last Page */}
                         {lastPage > visiblePages && (
                              <Button
                                   onClick={() => handlePageChange(lastPage)}
                                   className={`rounded-full w-9 h-9 text-sm
            ${currentPage === lastPage
                                             ? "bg-yellow-600 text-black"
                                             : "bg-gray-100 hover:bg-gray-200 text-black"
                                        }`}
                              >
                                   {lastPage}
                              </Button>
                         )}
                    </div>

                    {/* Next */}
                    <Button
                         variant="outline"
                         className="rounded-full w-10 h-10 disabled:opacity-40"
                         onClick={() => handlePageChange(currentPage + 1)}
                         disabled={currentPage === lastPage}
                    >
                         →
                    </Button>
               </div>
          );
     };



   
     const hasProducts = () => {
          const filtered = filterProducts();
          return filtered && filtered.length > 0;
     };

     return (
          <div className="flex flex-col lg:flex-row gap-6">
               {/* Mobile Filter Toggle Button */}
               <div className="hidden mb-4">
                    <Button
                         onClick={() => setIsFilterOpen(!isFilterOpen)}
                         className="bg-yellow-600 text-white rounded-lg px-6 py-2 shadow-lg w-full max-w-xs"
                         size="lg"
                    >
                         {isFilterOpen ? '✕ Close Filters' : '☰ Show Filters'}
                    </Button>
               </div>

               {/* Filter Sidebar */}
               <div className={`
        ${isFilterOpen ? 'block' : 'hidden'} 
        lg:block lg:relative lg:top-0 lg:z-0
        w-full lg:w-auto
      `}>
                    <div className="bg-white lg:bg-transparent rounded-lg lg:rounded-none border lg:border-0 p-4 lg:p-0">
                         <FilterSidebar
                              onPriceChange={(min, max) => setPriceRange({ min, max })}
                              priceRange={priceRange}
                         />
                    </div>
               </div>

               {/* Main Content */}
               <div className="w-full px-4 lg:px-0">
                    <h1 className="text-xl sm:text-2xl font-bold mb-4 lg:mb-6">{getPageTitle()}</h1>

                    {/* Product Type Tabs */}
                    <div className="flex gap-2 mb-4 overflow-x-auto">
                         {['new-arrival', 'featured', 'popular', 'trending', 'for-you'].map((type) => (
                              <Button
                                   key={type}
                                   variant={productType === type ? "default" : "outline"}
                                   className={`whitespace-nowrap ${productType === type ? 'bg-yellow-600 text-white' : 'bg-gray-100'}`}
                                   onClick={() => handleProductTypeChange(type)}
                              >
                                   {type.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                              </Button>
                         ))}
                    </div>

                    {/* Search and Sort Section */}
                    <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-6">
                         <div className="w-full lg:max-w-md relative">
                              <input
                                   type="text"
                                   value={searchTerm}
                                   onChange={(e) => setSearchTerm(e.target.value)}
                                   placeholder="Find Product"
                                   className="border px-3 placeholder-black capitalize py-2 rounded w-full bg-gray-100 text-sm lg:text-base"
                              />
                              <button className="text-white absolute right-0 top-1/2 transform -translate-y-1/2 rounded-r px-3 lg:px-4 py-2 bg-yellow-600 text-sm lg:text-base">
                                   Search
                              </button>
                         </div>

                         <div className="flex gap-2 justify-between lg:justify-start">
                              <Button
                                   variant="outline"
                                   className="hidden font-bold bg-gray-100 text-gray-700 rounded-lg items-center gap-2 text-sm px-4"
                                   onClick={() => setIsFilterOpen(true)}
                              >
                                   ☰ Filters
                              </Button>

                              <DropdownMenu>
                                   <DropdownMenuTrigger asChild>
                                        <Button variant="outline" className="font-bold bg-yellow-600 text-white rounded-lg flex items-center gap-2 text-sm lg:text-base">
                                             <LucideArrowDownUp size={16} /> Sort <IoMdArrowDropdownCircle />
                                        </Button>
                                   </DropdownMenuTrigger>
                                   <DropdownMenuContent className="p-2 lg:p-4 w-48 lg:w-56" align="end">
                                        <button
                                             onClick={() => handleSort('asc')}
                                             className="py-2 hover:bg-slate-100 px-3 w-full text-left text-sm lg:text-base"
                                        >
                                             Price Low to High
                                        </button>
                                        <button
                                             onClick={() => handleSort('desc')}
                                             className="py-2 hover:bg-slate-100 px-3 w-full text-left text-sm lg:text-base"
                                        >
                                             Price High to Low
                                        </button>
                                   </DropdownMenuContent>
                              </DropdownMenu>
                         </div>
                    </div>

                    {/* Loading State */}
                    {isLoading ? (
                         <div className="grid mt-6 lg:mt-8 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3 lg:gap-4 mx-auto">
                              {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                                   <div key={item} className="animate-pulse">
                                        <div className="bg-gray-200 h-48 sm:h-56 lg:h-64 rounded-lg"></div>
                                   </div>
                              ))}
                         </div>
                    ) : !hasProducts() ? (
                         <div className="text-center py-10 lg:py-16">
                              <p className="text-gray-500 text-lg">No products found</p>
                         </div>
                    ) : (
                         <>
                              <div className="grid mt-6 lg:mt-8 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3 lg:gap-4 mx-auto">
                                   {filterProducts().map((product) => (
                                        <Card key={product.id} item={product} />
                                   ))}
                              </div>

                              {/* Pagination - শুধু পণ্য থাকলেই দেখাবে */}
                              {renderPagination()}
                         </>
                    )}
               </div>
          </div>
     );
};

const AllProduct = () => {
     return (
          <Suspense fallback={
               <div className="grid mt-6 lg:mt-8 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3 lg:gap-4 mx-auto">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                         <div key={item} className="animate-pulse">
                              <div className="bg-gray-200 h-48 sm:h-56 lg:h-64 rounded-lg"></div>
                         </div>
                    ))}
               </div>
          }>
               <ProductContent />
          </Suspense>
     );
};

export default AllProduct;