/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { FaChevronRight, FaFilter, FaTimes } from 'react-icons/fa';
import { fetchGroupShops, fetchProducts } from '@/store/slices/homeSlice';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import Link from 'next/link';
import Card from '../common/Card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function GroupPageContent({ groupName, id }: { groupName: string, id: string }) {
     const dispatch = useDispatch<AppDispatch>();
     const [location, setLocation] = useState({ lat: 25.2854, lng: 51.5310 });
     const [searchQuery, setSearchQuery] = useState('');
     const [activeFilters, setActiveFilters] = useState<string[]>([]);
     const [visibleItems, setVisibleItems] = useState(12);
     const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
     const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
     const [priceRange, setPriceRange] = useState([0, 10000]);
     const [showMobileFilters, setShowMobileFilters] = useState(false);
     const searchParams = useSearchParams();
     const categoryFromUrl = searchParams?.get('category') || '';

     const { products } = useSelector((state: RootState) => state.data as any);
     const [isInitialLoading, setIsInitialLoading] = useState(true);
     const [isPaginating, setIsPaginating] = useState(false);

     // pick category from URL
     useEffect(() => {
          if (categoryFromUrl) setSelectedCategory(categoryFromUrl);
     }, [categoryFromUrl]);

     // fetch shops & products with proper loading
     useEffect(() => {
          const fetchAll = async () => {
               setIsInitialLoading(true);
               if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(
                         async (position) => {
                              const { latitude, longitude } = position.coords;
                              setLocation({ lat: latitude, lng: longitude });
                              await dispatch(fetchGroupShops({ id, lat: latitude, lng: longitude }));
                              await dispatch(fetchProducts(getQueryParams()));
                              setIsInitialLoading(false);
                         },
                         async () => {
                              await dispatch(fetchGroupShops({ id, lat: location.lat, lng: location.lng }));
                              await dispatch(fetchProducts(getQueryParams()));
                              setIsInitialLoading(false);
                         }
                    );
               } else {
                    await dispatch(fetchGroupShops({ id, lat: location.lat, lng: location.lng }));
                    await dispatch(fetchProducts(getQueryParams()));
                    setIsInitialLoading(false);
               }
          };
          fetchAll();
     }, [id, selectedCategory, selectedBrand]);

     const getQueryParams = () => ({
          shop_id: null,
          country: null,
          page: 1,
          category_id: selectedCategory || '',
          brand_id: selectedBrand || '',
          per_page: 12,
     });

     // filter products by current group - FIXED
     const filterDataByGroup = products?.data?.filter(
          (product: any) =>
               product?.item?.name?.toLowerCase() === groupName?.toLowerCase()
     ) || [];

     // FIXED FILTER FUNCTION - using correct data structure
     const filterProducts = (products: any[] | undefined) => {
          if (!products) return [];

          return products.filter(product => {
               const searchLower = searchQuery.toLowerCase();
               
               // FIXED: Using correct property paths from your data
               const matchesSearch =
                    product?.name?.toLowerCase().includes(searchLower) ||
                    product?.brand?.name?.toLowerCase().includes(searchLower) ||
                    product?.category?.name?.toLowerCase().includes(searchLower);

               // FIXED: Category filter
               const matchesCategory = selectedCategory
                    ? product?.category?.name?.toLowerCase() === selectedCategory.toLowerCase()
                    : true;

               // FIXED: Brand filter
               const matchesBrand = selectedBrand
                    ? product?.brand?.name?.toLowerCase() === selectedBrand.toLowerCase()
                    : true;

               // FIXED: Price filter - using sale_price from product data
               const productPrice = parseFloat(product?.sale_price) || 0;
               const matchesPrice = productPrice >= priceRange[0] && productPrice <= priceRange[1];

               if (!matchesSearch || !matchesCategory || !matchesBrand || !matchesPrice) return false;

               if (activeFilters.length === 0) return true;

               return activeFilters.every(filter => {
                    switch (filter) {
                         case "Low Stock": 
                              return parseInt(product.qty) < 10;
                         case "Discounted": 
                              // Check if there's a discount (regular_price vs sale_price)
                              const regularPrice = parseFloat(product?.product_detail?.regular_price) || 0;
                              const salePrice = parseFloat(product?.sale_price) || 0;
                              return regularPrice > salePrice;
                         case "Has Image": 
                              return product?.product_images?.length > 0;
                         case "In Stock": 
                              return parseInt(product.qty) > 0;
                         default: 
                              return true;
                    }
               });
          });
     };

     const handleScroll = () => {
          const filteredProducts = filterProducts(filterDataByGroup);
          if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 300) {
               if (!isPaginating && visibleItems < filteredProducts.length) {
                    setIsPaginating(true);
                    setTimeout(() => {
                         setVisibleItems(prev => prev + 8);
                         setIsPaginating(false);
                    }, 500);
               }
          }
     };

     useEffect(() => {
          window.addEventListener('scroll', handleScroll);
          return () => window.removeEventListener('scroll', handleScroll);
     }, [isPaginating, visibleItems, filterDataByGroup, activeFilters, searchQuery]);

     const filteredProducts = filterProducts(filterDataByGroup);

     // Skeleton Components (same as before)
     const ProductsSkeleton = () => (
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
               {[...Array(8)].map((_, i) => (
                    <div key={i} className="bg-gray-100 rounded-xl animate-pulse overflow-hidden">
                         <div className="h-40 sm:h-48 bg-gray-200"></div>
                         <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
                              <div className="h-3 sm:h-4 bg-gray-200 rounded w-3/4"></div>
                              <div className="h-3 sm:h-4 bg-gray-200 rounded w-1/2"></div>
                              <div className="h-4 sm:h-6 bg-gray-200 rounded w-1/3"></div>
                         </div>
                    </div>
               ))}
          </div>
     );

     const FilterSkeleton = () => (
          <div className="space-y-4 sm:space-y-6">
               {/* Price Range Skeleton */}
               <div className="bg-white p-3 sm:p-4 rounded-lg border">
                    <div className="h-5 sm:h-6 bg-gray-200 rounded w-1/2 mb-3 sm:mb-4"></div>
                    <div className="space-y-3 sm:space-y-4">
                         <div className="h-2 bg-gray-200 rounded"></div>
                         <div className="flex gap-2">
                              <div className="flex-1 h-7 sm:h-8 bg-gray-200 rounded"></div>
                              <div className="flex-1 h-7 sm:h-8 bg-gray-200 rounded"></div>
                         </div>
                    </div>
               </div>
               
               {/* Categories Skeleton */}
               <div className="bg-white p-3 sm:p-4 rounded-lg border">
                    <div className="h-5 sm:h-6 bg-gray-200 rounded w-1/2 mb-3 sm:mb-4"></div>
                    <div className="space-y-2">
                         {[...Array(5)].map((_, i) => (
                              <div key={i} className="h-7 sm:h-8 bg-gray-200 rounded"></div>
                         ))}
                    </div>
               </div>

               {/* Brands Skeleton */}
               <div className="bg-white p-3 sm:p-4 rounded-lg border">
                    <div className="h-5 sm:h-6 bg-gray-200 rounded w-1/2 mb-3 sm:mb-4"></div>
                    <div className="space-y-2">
                         {[...Array(5)].map((_, i) => (
                              <div key={i} className="h-7 sm:h-8 bg-gray-200 rounded"></div>
                         ))}
                    </div>
               </div>

               {/* Quick Filters Skeleton */}
               <div className="bg-white p-3 sm:p-4 rounded-lg border">
                    <div className="h-5 sm:h-6 bg-gray-200 rounded w-1/2 mb-3 sm:mb-4"></div>
                    <div className="space-y-2">
                         {[...Array(4)].map((_, i) => (
                              <div key={i} className="h-7 sm:h-8 bg-gray-200 rounded"></div>
                         ))}
                    </div>
               </div>
          </div>
     );

     // FIXED: Get unique brands & categories with proper data structure
     // const brands: string[] = Array.from(new Set(
     //      filterDataByGroup
     //           .map((p: any) => p.brand?.name)
     //           .filter((name: string | undefined): name is string => Boolean(name))
     // ));

     // const categories: string[] = Array.from(new Set(
     //      filterDataByGroup
     //           .map((p: any) => p.category?.name)
     //           .filter((name: string | undefined): name is string => Boolean(name))
     // ));

     // Quick filters
     const quickFilters = [
          { id: "In Stock", label: "In Stock" },
          { id: "Low Stock", label: "Low Stock" },
          { id: "Discounted", label: "On Sale" },
          { id: "Has Image", label: "With Images" }
     ];

     const toggleFilter = (filter: string) => {
          setActiveFilters(prev =>
               prev.includes(filter)
                    ? prev.filter(f => f !== filter)
                    : [...prev, filter]
          );
          setVisibleItems(12);
     };

     const clearAllFilters = () => {
          setSelectedCategory(null);
          setSelectedBrand(null);
          setActiveFilters([]);
          setPriceRange([0, 10000]);
          setSearchQuery('');
          setVisibleItems(12);
          setShowMobileFilters(false);
     };

     const handlePriceRangeChange = (value: number[]) => {
          setPriceRange(value);
          setVisibleItems(12);
     };

     const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const value = Math.max(0, Math.min(Number(e.target.value), priceRange[1]));
          setPriceRange([value, priceRange[1]]);
          setVisibleItems(12);
     };

     const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const value = Math.max(Number(e.target.value), priceRange[0]);
          setPriceRange([priceRange[0], value]);
          setVisibleItems(12);
     };

     // Debug function to check data
     // const debugData = () => {
     //      console.log('All Products:', products?.data);
     //      console.log('Filtered by Group:', filterDataByGroup);
     //      console.log('Brands:', brands);
     //      console.log('Categories:', categories);
     //      console.log('Filtered Products:', filteredProducts);
     //      console.log('Active Filters:', {
     //           searchQuery,
     //           selectedCategory,
     //           selectedBrand,
     //           priceRange,
     //           activeFilters
     //      });
     // };

     // Mobile filter sidebar component
     const MobileFilterSidebar = () => (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/50 bg-opacity-50">
               <div className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-white overflow-y-auto">
                    <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
                         <h2 className="text-lg font-semibold">Filters</h2>
                         <button 
                              onClick={() => setShowMobileFilters(false)}
                              className="p-2 hover:bg-gray-100 rounded-lg"
                         >
                              <FaTimes className="text-lg" />
                         </button>
                    </div>
                    <div className="p-4 space-y-6">
                         {/* Search */}
                         <div className="bg-white p-4 rounded-lg border">
                              <h3 className="text-lg font-semibold mb-3">Search Products</h3>
                              <input
                                   type="text"
                                   value={searchQuery}
                                   onChange={(e) => { setSearchQuery(e.target.value); setVisibleItems(12); }}
                                   placeholder="Search by name, brand..."
                                   className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm outline-none"
                              />
                         </div>

                         {/* Price Range */}
                         <div className="bg-white p-4 rounded-lg border">
                              <h3 className="text-lg font-semibold mb-4">Price Range</h3>
                              <div className="space-y-4">
                                   <div className="flex items-center justify-between gap-2">
                                        <div className="flex-1">
                                             <label className="text-xs text-gray-500">Min</label>
                                             <Input
                                                  type="number"
                                                  value={priceRange[0]}
                                                  onChange={handleMinPriceChange}
                                                  className="w-full text-sm"
                                             />
                                        </div>
                                        <div className="flex-1">
                                             <label className="text-xs text-gray-500">Max</label>
                                             <Input
                                                  type="number"
                                                  value={priceRange[1]}
                                                  onChange={handleMaxPriceChange}
                                                  className="w-full text-sm"
                                             />
                                        </div>
                                   </div>
                                   <input
                                        type="range"
                                        min={0}
                                        max={10000}
                                        step={100}
                                        value={priceRange[1]}
                                        onChange={(e) => handlePriceRangeChange([priceRange[0], Number(e.target.value)])}
                                        className="w-full"
                                   />
                              </div>
                         </div>

                         {/* Categories */}
                         {/* {categories.length > 0 && (
                              <div className="bg-white p-4 rounded-lg border">
                                   <h3 className="text-lg font-semibold mb-4">Categories</h3>
                                   <div className="space-y-2 max-h-40 overflow-y-auto">
                                        <button
                                             onClick={() => { setSelectedCategory(null); setVisibleItems(12); }}
                                             className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${!selectedCategory ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                                        >
                                             All Categories
                                        </button>
                                        {categories.map((category: string, index: number) => (
                                             <button
                                                  key={index}
                                                  onClick={() => { setSelectedCategory(category); setVisibleItems(12); }}
                                                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${selectedCategory === category ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                                             >
                                                  {category}
                                             </button>
                                        ))}
                                   </div>
                              </div>
                         )} */}

                         {/* Brands */}
                         {/* {brands.length > 0 && (
                              <div className="bg-white p-4 rounded-lg border">
                                   <h3 className="text-lg font-semibold mb-4">Brands</h3>
                                   <div className="space-y-2 max-h-40 overflow-y-auto">
                                        <button
                                             onClick={() => { setSelectedBrand(null); setVisibleItems(12); }}
                                             className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${!selectedBrand ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                                        >
                                             All Brands
                                        </button>
                                        {brands.map((brand: string, index: number) => (
                                             <button
                                                  key={index}
                                                  onClick={() => { setSelectedBrand(brand); setVisibleItems(12); }}
                                                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${selectedBrand === brand ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                                             >
                                                  {brand}
                                             </button>
                                        ))}
                                   </div>
                              </div>
                         )} */}

                         {/* Quick Filters */}
                         {/* <div className="bg-white p-4 rounded-lg border">
                              <h3 className="text-lg font-semibold mb-4">Quick Filters</h3>
                              <div className="space-y-2">
                                   {quickFilters.map((filter) => (
                                        <button
                                             key={filter.id}
                                             onClick={() => toggleFilter(filter.id)}
                                             className={`w-full text-left px-2 py-1.5 rounded transition-colors ${activeFilters.includes(filter.id)
                                                  ? 'bg-blue-50 text-blue-600 font-medium border border-blue-200'
                                                  : 'hover:bg-gray-100 text-gray-700'
                                                  }`}
                                        >
                                             {filter.label}
                                        </button>
                                   ))}
                              </div>
                         </div> */}

                         {/* Action Buttons */}
                         <div className="flex gap-3 sticky bottom-0 bg-white pt-4 border-t">
                              <Button
                                   onClick={clearAllFilters}
                                   variant="outline"
                                   className="flex-1"
                              >
                                   Clear All
                              </Button>
                              <Button
                                   onClick={() => setShowMobileFilters(false)}
                                   className="flex-1 bg-blue-600 hover:bg-blue-700"
                              >
                                   Apply Filters
                              </Button>
                         </div>
                    </div>
               </div>
          </div>
     );

     return (
          <div className="min-h-screen w-full px-3 sm:px-4 py-6 sm:py-8">
               {/* Header */}
               <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 sm:gap-8 mb-8 sm:mb-12">
                    <div className="max-w-2xl">
                         <div className="flex items-center text-gray-600 gap-2 mb-3 sm:mb-4 text-sm">
                              <Link href="/" className="hover:text-blue-600">HOME</Link>
                              <FaChevronRight className="text-xs" />
                              <span className="font-medium text-gray-800">{groupName?.toUpperCase()}</span>
                         </div>
                         <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">{groupName?.toUpperCase()}</h1>
                         <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                              Explore products from your favorite {groupName}. Filter by brand, category, or offers.
                         </p>
                    </div>

                    {/* Debug button - remove in production */}
                    {/* <button 
                         onClick={debugData}
                         className="hidden bg-gray-200 px-3 py-1 rounded text-xs"
                    >
                         Debug Data
                    </button> */}
               </div>

               {/* Mobile Filter Button */}
               <div className="lg:hidden mb-4">
                    <Button
                         onClick={() => setShowMobileFilters(true)}
                         className="w-full flex items-center justify-center gap-2"
                    >
                         <FaFilter />
                         Filters
                         {(selectedCategory || selectedBrand || activeFilters.length > 0) && (
                              <span className="bg-white text-blue-600 rounded-full w-5 h-5 text-xs flex items-center justify-center">
                                   {[selectedCategory, selectedBrand].filter(Boolean).length + activeFilters.length}
                              </span>
                         )}
                    </Button>
               </div>

               <div className="flex flex-col lg:flex-row gap-6">
                    {/* Desktop Filters Sidebar */}
                    <div className="hidden lg:block lg:w-1/4 space-y-6">
                         {/* Search */}
                         <div className="bg-white p-4 rounded-lg border">
                              <h3 className="text-lg font-semibold mb-3">Search Products</h3>
                              <input
                                   type="text"
                                   value={searchQuery}
                                   onChange={(e) => { setSearchQuery(e.target.value); setVisibleItems(12); }}
                                   placeholder="Search by name, brand..."
                                   className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm outline-none"
                              />
                         </div>

                         {isInitialLoading ? (
                              <FilterSkeleton />
                         ) : (
                              <>
                                   {/* Price Range */}
                                   <div className="bg-white p-4 rounded-lg border">
                                        <h3 className="text-lg font-semibold mb-4">Price Range</h3>
                                        <div className="space-y-4">
                                             <div className="flex items-center justify-between gap-2">
                                                  <div className="flex-1">
                                                       <label className="text-xs text-gray-500">Min</label>
                                                       <Input
                                                            type="number"
                                                            value={priceRange[0]}
                                                            onChange={handleMinPriceChange}
                                                            className="w-full"
                                                       />
                                                  </div>
                                                  <div className="flex-1">
                                                       <label className="text-xs text-gray-500">Max</label>
                                                       <Input
                                                            type="number"
                                                            value={priceRange[1]}
                                                            onChange={handleMaxPriceChange}
                                                            className="w-full"
                                                       />
                                                  </div>
                                             </div>
                                             <input
                                                  type="range"
                                                  min={0}
                                                  max={10000}
                                                  step={100}
                                                  value={priceRange[1]}
                                                  onChange={(e) => handlePriceRangeChange([priceRange[0], Number(e.target.value)])}
                                                  className="w-full"
                                             />
                                        </div>
                                   </div>

                                   {/* Categories */}
                                   {/* {categories.length > 0 && (
                                        <div className="bg-white p-4 rounded-lg border">
                                             <h3 className="text-lg font-semibold mb-4">Categories</h3>
                                             <div className="space-y-2 max-h-60 overflow-y-auto">
                                                  <button
                                                       onClick={() => { setSelectedCategory(null); setVisibleItems(12); }}
                                                       className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${!selectedCategory ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                                                  >
                                                       All Categories
                                                  </button>
                                                  {categories.map((category: string, index: number) => (
                                                       <button
                                                            key={index}
                                                            onClick={() => { setSelectedCategory(category); setVisibleItems(12); }}
                                                            className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${selectedCategory === category ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                                                       >
                                                            {category}
                                                       </button>
                                                  ))}
                                             </div>
                                        </div>
                                   )} */}

                                   {/* Brands */}
                                   {/* {brands.length > 0 && (
                                        <div className="bg-white p-4 rounded-lg border">
                                             <h3 className="text-lg font-semibold mb-4">Brands</h3>
                                             <div className="space-y-2 max-h-60 overflow-y-auto">
                                                  <button
                                                       onClick={() => { setSelectedBrand(null); setVisibleItems(12); }}
                                                       className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${!selectedBrand ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                                                  >
                                                       All Brands
                                                  </button>
                                                  {brands.map((brand: string, index: number) => (
                                                       <button
                                                            key={index}
                                                            onClick={() => { setSelectedBrand(brand); setVisibleItems(12); }}
                                                            className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${selectedBrand === brand ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                                                       >
                                                            {brand}
                                                       </button>
                                                  ))}
                                             </div>
                                        </div>
                                   )} */}

                                   {/* Quick Filters */}
                                   {/* <div className="bg-white p-4 rounded-lg border">
                                        <h3 className="text-lg font-semibold mb-4">Quick Filters</h3>
                                        <div className="space-y-2">
                                             {quickFilters.map((filter) => (
                                                  <button
                                                       key={filter.id}
                                                       onClick={() => toggleFilter(filter.id)}
                                                       className={`w-full text-left px-2 py-1.5 rounded transition-colors ${activeFilters.includes(filter.id)
                                                            ? 'bg-blue-50 text-blue-600 font-medium border border-blue-200'
                                                            : 'hover:bg-gray-100 text-gray-700'
                                                            }`}
                                                  >
                                                       {filter.label}
                                                  </button>
                                             ))}
                                        </div>
                                   </div> */}

                                   {/* Clear Filters */}
                                   {(selectedCategory || selectedBrand || activeFilters.length > 0 || searchQuery || priceRange[0] > 0 || priceRange[1] < 10000) && (
                                        <Button
                                             onClick={clearAllFilters}
                                             variant="outline"
                                             className="w-full"
                                        >
                                             Clear All Filters
                                        </Button>
                                   )}
                              </>
                         )}
                    </div>

                    {/* Products Section */}
                    <div className="lg:w-3/4">
                         {/* Results Info */}
                         {!isInitialLoading && (
                              <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4">
                                   <p className="text-gray-600 text-sm sm:text-base">
                                        Showing {Math.min(visibleItems, filteredProducts.length)} of {filteredProducts.length} products
                                   </p>
                                   {(selectedCategory || selectedBrand || activeFilters.length > 0) && (
                                        <div className="flex flex-wrap gap-1 sm:gap-2">
                                             {selectedCategory && (
                                                  <span className="bg-blue-100 text-blue-800 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm">
                                                       Category: {selectedCategory}
                                                  </span>
                                             )}
                                             {selectedBrand && (
                                                  <span className="bg-green-100 text-green-800 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm">
                                                       Brand: {selectedBrand}
                                                  </span>
                                             )}
                                             {activeFilters.map(filter => (
                                                  <span key={filter} className="bg-purple-100 text-purple-800 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm">
                                                       {quickFilters.find(f => f.id === filter)?.label}
                                                  </span>
                                             ))}
                                        </div>
                                   )}
                              </div>
                         )}

                         {/* Products Grid */}
                         {isInitialLoading ? (
                              <ProductsSkeleton />
                         ) : filteredProducts.length === 0 ? (
                              <div className="text-center py-8 sm:py-12">
                                   <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">No products found</h3>
                                   <p className="text-gray-500 mb-4 text-sm sm:text-base">Try adjusting your filters or search terms</p>
                                   <Button onClick={clearAllFilters} variant="outline" className="text-sm">
                                        Clear All Filters
                                   </Button>
                              </div>
                         ) : (
                              <div>
                                   <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                                        {filteredProducts.slice(0, visibleItems).map((item: any, index: number) => (
                                             <Card key={index} item={item} />
                                        ))}
                                   </div>
                                   {isPaginating && (
                                        <div className="flex justify-center py-6 sm:py-8">
                                             <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                                                  {[...Array(4)].map((_, i) => (
                                                       <div key={i} className="bg-gray-100 rounded-xl animate-pulse overflow-hidden">
                                                            <div className="h-40 sm:h-48 bg-gray-200"></div>
                                                            <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
                                                                 <div className="h-3 sm:h-4 bg-gray-200 rounded w-3/4"></div>
                                                                 <div className="h-3 sm:h-4 bg-gray-200 rounded w-1/2"></div>
                                                                 <div className="h-4 sm:h-6 bg-gray-200 rounded w-1/3"></div>
                                                            </div>
                                                       </div>
                                                  ))}
                                             </div>
                                        </div>
                                   )}
                                   {visibleItems < filteredProducts.length && !isPaginating && (
                                        <div className="text-center py-4 sm:py-6">
                                             <p className="text-gray-500 text-sm sm:text-base">Scroll down to load more products</p>
                                        </div>
                                   )}
                              </div>
                         )}
                    </div>
               </div>

               {/* Mobile Filter Sidebar */}
               {showMobileFilters && <MobileFilterSidebar />}
          </div>
     );
}