"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, useCallback, Suspense, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import Link from "next/link";

import { useInView } from "react-intersection-observer";
import { RootState, AppDispatch } from "@/store/store";
import { fetchProducts, fetchSliders, fetchBrands, fetchInitialData } from "@/store/slices/homeSlice";
import Card from "@/components/common/Card";
import { Slider } from "@/components/HomeUi/Header";
import ProductImage from "@/components/common/ProductImage";

// Brand Filter Component - NOW SHOWS ONLY BRANDS WITH PRODUCTS
const BrandFilter = ({
     brands,
     selectedBrand,
     onBrandSelect,
     onClearFilter
}: {
     brands: any[];
     selectedBrand: string | null;
     onBrandSelect: (brandId: string) => void;
     onClearFilter: () => void;
}) => {
     // Filter out brands that have no products
     const brandsWithProducts = brands.filter(brand => brand.productCount > 0);

     if (brandsWithProducts.length === 0) return null;

     return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
               <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">Filter by Brand</h3>
                    {selectedBrand && (
                         <button
                              onClick={onClearFilter}
                              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                         >
                              Clear Filter
                         </button>
                    )}
               </div>

               <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3">
                    {brandsWithProducts.map((brand) => (
                         <button
                              key={brand.id}
                              onClick={() => onBrandSelect(brand.id)}
                              className={`flex flex-col items-center p-3 rounded-lg border cursor-pointer transition-all duration-200 ${selectedBrand === brand.id
                                   ? "border-blue-500 bg-blue-50 shadow-sm"
                                   : "border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-gray-100"
                                   }`}
                              type="button"
                         >
                              {brand.image ? (
                                   <div className="w-12 h-12 flex items-center justify-center mb-2">
                                        <ProductImage
                                             product={brand.image || ""}
                                             width={50}
                                             height={50}
                                             className="w-full h-full object-contain"
                                        />
                                   </div>
                              ) : (
                                   <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mb-2">
                                        <span className="text-xs font-medium text-gray-600">
                                             {brand.name?.charAt(0)}
                                        </span>
                                   </div>
                              )}
                              <span className={`text-xs font-medium text-center line-clamp-2 ${selectedBrand === brand.id ? "text-blue-700" : "text-gray-700"
                                   }`}>
                                   {brand.name}
                              </span>
                              {/* Show product count for each brand */}
                              <span className="text-xs text-gray-500 mt-1">
                                   ({brand.productCount})
                              </span>
                         </button>
                    ))}
               </div>
          </div>
     );
};

// Subcategory Filter Component for Phones and Laptops
const SubcategoryFilter = ({
     title,
     groups,
     onSubcategorySelect
}: {
     title: string | null;
     groups: any[];
     onSubcategorySelect: (subcategoryId: string, subcategoryName: string) => void;
}) => {
     // Get subcategories from groups data based on title
     const getSubcategories = () => {
          if (!title || !groups || groups.length === 0) return [];

          const titleLower = title.toLowerCase();

          // Find the group that matches the title
          const matchingGroup = groups.find(group =>
               group.name?.toLowerCase().includes(titleLower) ||
               titleLower.includes(group.name?.toLowerCase())
          );

          if (!matchingGroup || !matchingGroup.categories) return [];

          // Get main categories (parent_id === null)
          const mainCategories = matchingGroup.categories.filter((cat: any) => cat.parent_id === null);

          // If we have main categories, get their subcategories
          if (mainCategories.length > 0) {
               const allSubcategories: any[] = [];

               mainCategories.forEach((mainCat: any) => {
                    if (mainCat.parent_category && mainCat.parent_category.length > 0) {
                         allSubcategories.push(...mainCat.parent_category);
                    }
               });

               return allSubcategories.slice(0, 12); // Limit to 12 subcategories
          }

          return [];
     };

     const subcategories = getSubcategories();

     if (subcategories.length === 0) return null;

     return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
               <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">Browse by Category</h3>
               </div>

               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {subcategories.map((subcategory) => (
                         <Link
                              key={subcategory.id}
                              href={`/items?title=${subcategory.name?.toLowerCase().replace(/\s+/g, '-')}&sId=${subcategory.id}`}
                              className="flex flex-col items-center p-3 rounded-lg border border-gray-200 bg-gray-50 hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-all duration-200 group"
                         >
                              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-2 group-hover:bg-blue-100 transition-colors">
                                   {subcategory.image ? (
                                        <ProductImage
                                             product={subcategory.image}
                                             width={40}
                                             height={40}
                                             className="w-10 h-10 object-contain"
                                        />
                                   ) : (
                                        <span className="text-lg font-semibold text-gray-600 group-hover:text-blue-600">
                                             {subcategory.name?.charAt(0)}
                                        </span>
                                   )}
                              </div>
                              <span className="text-xs font-medium text-center text-gray-700 group-hover:text-blue-700 line-clamp-2">
                                   {subcategory.name}
                              </span>
                         </Link>
                    ))}
               </div>
          </div>
     );
};

const ProductsSkeleton = () => (
     <div className="w-full">
          <div className="flex items-center gap-3 container mx-auto">
               <div className="w-4 h-4 bg-gray-200 rounded animate-pulse" />
               <div className="w-2 h-4 bg-gray-200 animate-pulse" />
               <div className="w-32 h-4 bg-gray-200 rounded animate-pulse" />
          </div>
          <div className="flex container mx-auto gap-3 mt-3 md:flex-row flex-col">
               <div className="w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 p-4 gap-4">
                         {[...Array(12)].map((_, i) => (
                              <div key={i} className="animate-pulse">
                                   <div className="bg-gray-200 h-48 rounded-lg mb-2" />
                                   <div className="space-y-2">
                                        <div className="h-4 bg-gray-200 rounded w-3/4" />
                                        <div className="h-4 bg-gray-200 rounded w-1/2" />
                                        <div className="h-4 bg-gray-200 rounded w-1/4" />
                                   </div>
                              </div>
                         ))}
                    </div>
               </div>
          </div>
     </div>
);

const ElectronicPageContent = () => {
     const dispatch = useDispatch<AppDispatch>();
     const searchParams = useSearchParams();
     const title = searchParams.get("title");
     const categoryId = searchParams.get("cId");
     const subCategoryId = searchParams.get("sId");
     const brandId = searchParams.get("bId");

     const [sortOrder, setSortOrder] = useState("asc");
     const [page, setPage] = useState(1);
     const [hasMore, setHasMore] = useState(true);
     const [allProducts, setAllProducts] = useState<any[]>([]);
     const [isInitialLoading, setIsInitialLoading] = useState(true);
     const [searchTerm, setSearchTerm] = useState("");
     const [isMounted, setIsMounted] = useState(false);
     const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
     const [availableBrands, setAvailableBrands] = useState<any[]>([]);
     const [allAvailableBrands, setAllAvailableBrands] = useState<any[]>([]);
     const [displayedProducts, setDisplayedProducts] = useState<any[]>([]);
     const [isBrandFilterActive, setIsBrandFilterActive] = useState(false);
     const [isUrlBrandFilter, setIsUrlBrandFilter] = useState(false);

     const locationState = useSelector((state: RootState) => state.location);
     const {
          products: categoryProducts,
          loading,
          sliders,
          brands: reduxBrands,
          groups
     } = useSelector((state: RootState) => state.data);

     const { ref, inView } = useInView({ threshold: 0 });

     // Get current URL parameters as a string to detect changes
     const currentParams = `${categoryId}-${subCategoryId}-${brandId}-${title}`;

     // Use ref to track if we're currently loading more
     const isLoadingMoreRef = useRef(false);

     // Check if current title is phones, laptops or computers (ONLY THESE WILL SHOW BRAND FILTER)
     const showBrandFiltering = title?.toLowerCase().includes('phone') ||
          title?.toLowerCase().includes('mobile') ||
          title?.toLowerCase().includes('laptop') ||
          title?.toLowerCase().includes('computer');

     const getQueryParams = useCallback(() => ({
          shop_id: null,
          country: null,
          page: page,
          category_id: categoryId || "",
          brand_id: selectedBrand || "",
          per_page: 12,
          sub_category_id: subCategoryId || "",
          sort_by: sortOrder === "low-to-high" ? "asc" : "desc",
     }), [page, categoryId, selectedBrand, subCategoryId, sortOrder]);

     // Extract unique brands from products AND COUNT PRODUCTS PER BRAND
     const extractBrandsFromProducts = useCallback((products: any[]) => {
          const brandMap = new Map();

          products.forEach(product => {
               if (product.brand && product.brand.id) {
                    const brandId = product.brand.id.toString();
                    if (!brandMap.has(brandId)) {
                         brandMap.set(brandId, {
                              id: brandId,
                              name: product.brand.name,
                              image: product.brand.image,
                              productCount: 1
                         });
                    } else {
                         // Increment product count for existing brand
                         const existingBrand = brandMap.get(brandId);
                         existingBrand.productCount += 1;
                         brandMap.set(brandId, existingBrand);
                    }
               }
          });

          return Array.from(brandMap.values());
     }, []);

     // Calculate product counts for all available brands
     const calculateBrandProductCounts = useCallback((products: any[], availableBrands: any[]) => {
          const productCountByBrand = new Map();

          // Count products per brand
          products.forEach(product => {
               if (product.brand && product.brand.id) {
                    const brandId = product.brand.id.toString();
                    productCountByBrand.set(brandId, (productCountByBrand.get(brandId) || 0) + 1);
               }
          });

          // Update available brands with product counts
          return availableBrands.map(brand => ({
               ...brand,
               id: brand.id.toString(),
               productCount: productCountByBrand.get(brand.id.toString()) || 0
          }));
     }, []);

     const sortProducts = useCallback((products: any[], order: string) => {
          return [...products].sort((a, b) => {
               const priceA = parseFloat(a.product_detail?.sale_price || 0);
               const priceB = parseFloat(b.product_detail?.sale_price || 0);

               if (order === "low-to-high") return priceA - priceB;
               if (order === "high-to-low") return priceB - priceA;
               if (order === "newest")
                    return (
                         new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
                    );
               if (order === "popular") return (b.rating || 0) - (a.rating || 0);
               return 0;
          });
     }, []);

     // Filter products by brand
     const filterProductsByBrand = useCallback((products: any[], brandId: string | null) => {
          if (!brandId) return products;
          return products.filter(product => product.brand?.id?.toString() === brandId.toString());
     }, []);

     // Handle brand selection - NOW FILTERS EXISTING PRODUCTS
     const handleBrandSelect = (brandId: string) => {
          const newSelectedBrand = brandId === selectedBrand ? null : brandId;
          setSelectedBrand(newSelectedBrand);
          setIsBrandFilterActive(!!newSelectedBrand);
          setIsUrlBrandFilter(false); // এটি ইউজার সিলেক্ট করা ব্র্যান্ড

          // Don't fetch new data, just filter existing products
          if (newSelectedBrand) {
               const filtered = filterProductsByBrand(allProducts, newSelectedBrand);
               const sortedFiltered = sortProducts(filtered, sortOrder);
               setDisplayedProducts(sortedFiltered);
          } else {
               // If no brand selected, show all products
               const sortedAll = sortProducts(allProducts, sortOrder);
               setDisplayedProducts(sortedAll);
          }
     };

     // Clear brand filter
     const handleClearBrandFilter = () => {
          setSelectedBrand(null);
          setIsBrandFilterActive(false);
          setIsUrlBrandFilter(false);
          // Show all products when clearing filter
          const sortedAll = sortProducts(allProducts, sortOrder);
          setDisplayedProducts(sortedAll);
     };

     // Fetch all brands for the category
     const fetchAllBrands = useCallback(() => {
          if (categoryId && showBrandFiltering) {
               console.log("Fetching all brands for category:", categoryId);
               dispatch(fetchBrands({
                    category_id: categoryId,
                    sub_category_id: subCategoryId || ""
               }));
          }
     }, [categoryId, subCategoryId, dispatch, showBrandFiltering]);

     // Fetch groups data if not available
     useEffect(() => {
          if (!groups || groups.length === 0) {
               dispatch(fetchInitialData());
          }
     }, [dispatch, groups]);

     // Fixed: Handle initial mount
     useEffect(() => {
          setIsMounted(true);
     }, []);

     // Handle URL brand parameter - এটি নতুন useEffect
     useEffect(() => {
          if (brandId && isMounted && !selectedBrand) {
               console.log("URL brand parameter detected:", brandId);
               setSelectedBrand(brandId);
               setIsBrandFilterActive(true);
               setIsUrlBrandFilter(true);
          }
     }, [brandId, isMounted, selectedBrand]);

     // Fixed: Reset everything when URL parameters change
     useEffect(() => {
          if (!isMounted) return;

          console.log("Parameters changed, resetting state...", currentParams);

          setPage(1);
          setAllProducts([]);
          setDisplayedProducts([]);
          setHasMore(true);
          setIsInitialLoading(true);
          setSearchTerm("");
          setSelectedBrand(brandId || null); // URL থেকে brandId থাকলে সেট করবে
          setIsBrandFilterActive(!!brandId); // brandId থাকলে true সেট করবে
          setIsUrlBrandFilter(!!brandId); // brandId থাকলে true সেট করবে
          isLoadingMoreRef.current = false;

          // Fetch all brands when parameters change (ONLY for phones, laptops and computers)
          if (showBrandFiltering) {
               fetchAllBrands();
          }

          // API কলে brand_id পাঠাবে যদি URL এ থাকে
          if (categoryId || brandId || subCategoryId) {
               const params = {
                    ...getQueryParams(),
                    brand_id: brandId || "" // URL থেকে brandId পাঠাবে
               };
               console.log("Dispatching fetchProducts with brand filter:", params);
               dispatch(fetchProducts(params));
          }
     }, [currentParams, locationState?.country, isMounted, fetchAllBrands, showBrandFiltering]);

     // Update available brands from Redux store WITH PRODUCT COUNTS (ONLY for phones, laptops and computers)
     useEffect(() => {
          if (showBrandFiltering && reduxBrands?.data && reduxBrands.data.length > 0) {
               console.log("Setting brands from Redux:", reduxBrands.data.length);
               const brandsWithCounts = calculateBrandProductCounts(allProducts, reduxBrands.data);
               setAllAvailableBrands(brandsWithCounts);
               setAvailableBrands(brandsWithCounts);
          }
     }, [reduxBrands, allProducts, calculateBrandProductCounts, showBrandFiltering]);

     // Update brands from products as fallback WITH PRODUCT COUNTS (ONLY for phones, laptops and computers)
     useEffect(() => {
          if (showBrandFiltering && categoryProducts?.data && categoryProducts.data.length > 0) {
               const brandsFromProducts = extractBrandsFromProducts(categoryProducts.data);

               if (brandsFromProducts.length > 0) {
                    // Merge brands from products with existing brands
                    setAvailableBrands(prev => {
                         const brandMap = new Map();

                         // Add all existing brands with their counts
                         prev.forEach(brand => brandMap.set(brand.id, brand));

                         // Add brands from current products
                         brandsFromProducts.forEach(brand => {
                              if (!brandMap.has(brand.id)) {
                                   brandMap.set(brand.id, brand);
                              } else {
                                   // Update product count for existing brand
                                   const existingBrand = brandMap.get(brand.id);
                                   existingBrand.productCount += brand.productCount;
                                   brandMap.set(brand.id, existingBrand);
                              }
                         });

                         return Array.from(brandMap.values());
                    });

                    // Also update all available brands
                    setAllAvailableBrands(prev => {
                         const brandMap = new Map();

                         // Add all existing brands
                         prev.forEach(brand => brandMap.set(brand.id, brand));

                         // Add brands from current products
                         brandsFromProducts.forEach(brand => {
                              if (!brandMap.has(brand.id)) {
                                   brandMap.set(brand.id, brand);
                              } else {
                                   // Update product count for existing brand
                                   const existingBrand = brandMap.get(brand.id);
                                   existingBrand.productCount += brand.productCount;
                                   brandMap.set(brand.id, existingBrand);
                              }
                         });

                         return Array.from(brandMap.values());
                    });
               }
          }
     }, [categoryProducts, extractBrandsFromProducts, showBrandFiltering]);

     // Update brand counts when allProducts changes (ONLY for phones, laptops and computers)
     useEffect(() => {
          if (showBrandFiltering && allProducts.length > 0 && allAvailableBrands.length > 0) {
               const updatedBrands = calculateBrandProductCounts(allProducts, allAvailableBrands);
               setAvailableBrands(updatedBrands);
          }
     }, [allProducts, allAvailableBrands, calculateBrandProductCounts, showBrandFiltering]);

     // Fixed: Handle sort order changes separately
     useEffect(() => {
          if (!isMounted || allProducts.length === 0) return;

          console.log("Sort order changed, resorting products...");
          const sortedProducts = sortProducts(allProducts, sortOrder);
          setAllProducts(sortedProducts);

          // Also update displayed products based on current brand filter
          if (selectedBrand) {
               const filtered = filterProductsByBrand(sortedProducts, selectedBrand);
               const sortedFiltered = sortProducts(filtered, sortOrder);
               setDisplayedProducts(sortedFiltered);
          } else {
               setDisplayedProducts(sortedProducts);
          }
     }, [sortOrder, isMounted, selectedBrand, filterProductsByBrand, sortProducts]);

     // Fixed: Handle products data update - REMOVED allProducts FROM DEPENDENCY
     useEffect(() => {
          if (categoryProducts?.data) {
               console.log("Received products data:", categoryProducts.data.length);

               let products = categoryProducts.data;

               // Only sort when loading new data, not when just changing sort order
               if (page === 1) {
                    products = sortProducts(products, sortOrder);
                    setAllProducts(products);

                    // Apply brand filter if URL has brandId
                    if (selectedBrand) {
                         const filtered = filterProductsByBrand(products, selectedBrand);
                         const sortedFiltered = sortProducts(filtered, sortOrder);
                         setDisplayedProducts(sortedFiltered);
                    } else {
                         setDisplayedProducts(products);
                    }
               } else {
                    // For subsequent pages, sort the new products before adding
                    const sortedNewProducts = sortProducts(products, sortOrder);
                    setAllProducts((prev) => {
                         const combined = [...prev, ...sortedNewProducts];
                         const sortedCombined = sortProducts(combined, sortOrder);
                         return sortedCombined;
                    });

                    // Update displayed products
                    if (selectedBrand) {
                         setDisplayedProducts(prev => {
                              const newFiltered = filterProductsByBrand([...prev, ...sortedNewProducts], selectedBrand);
                              const sortedFiltered = sortProducts(newFiltered, sortOrder);
                              return sortedFiltered;
                         });
                    } else {
                         setDisplayedProducts(prev => {
                              const combined = [...prev, ...sortedNewProducts];
                              const sortedCombined = sortProducts(combined, sortOrder);
                              return sortedCombined;
                         });
                    }
               }

               setHasMore(page < categoryProducts.last_page);
               setIsInitialLoading(false);

               // Reset loading more flag
               isLoadingMoreRef.current = false;
          }
     }, [categoryProducts, page, sortOrder, selectedBrand, filterProductsByBrand, sortProducts]);

     // Fixed: Load more products when in view - PREVENT INFINITE LOOP
     useEffect(() => {
          if (inView && hasMore && !loading && !isInitialLoading && isMounted && !isLoadingMoreRef.current && !isBrandFilterActive) {
               console.log("Loading more products, page:", page + 1);
               isLoadingMoreRef.current = true;
               const nextPage = page + 1;
               setPage(nextPage);
               dispatch(fetchProducts({ ...getQueryParams(), page: nextPage, brand_id: "" }));
          }
     }, [inView, hasMore, loading, isInitialLoading, isMounted, page, dispatch, getQueryParams, isBrandFilterActive]);

     const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
          setSortOrder(e.target.value);
     };

     const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          setSearchTerm(e.target.value.toLowerCase());
     };

     // Search within displayed products (which may be filtered by brand)
     const filteredProducts = displayedProducts.filter((product) =>
          product.name?.toLowerCase().includes(searchTerm)
     );

     useEffect(() => {
          if (!sliders.length) {
               dispatch(fetchSliders());
          }
     }, [dispatch, sliders.length]);

     // Show skeleton on initial load
     if (!isMounted || isInitialLoading) return <ProductsSkeleton />;

     return (
          <div className="mt-2 bg-white/100">
               <div className={`${title === "phones" || title === "laptop" ? "block mx-2 md:hidden" : "hidden"}`}>
                    <Slider sliders={sliders}></Slider>
               </div>

               {/* Breadcrumb */}
               <div className="flex hidden md:block items-center gap-3 container mx-auto px-4">
                    <Link href="/" className="text-gray-600 hover:text-gray-900">
                         Home
                    </Link>
                    <span className="text-gray-400">/</span>
                    <span className="text-gray-800 font-medium">
                         {title?.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ") || "Products"}
                    </span>
                    {selectedBrand && (
                         <>
                              <span className="text-gray-400">/</span>
                              <span className="text-blue-600 font-medium">
                                   {availableBrands.find(b => b.id === selectedBrand)?.name}
                              </span>
                         </>
                    )}
               </div>

               <div>
                    <div className="flex max-w-[90%] mx-auto gap-3 mt-3 md:flex-row flex-col md:px-4">
                         {/* Product Section */}
                         <div className="w-full">
                              {/* Show Subcategory Filter for Phones and Laptops */}
                              {showBrandFiltering && (
                                   <SubcategoryFilter
                                        title={title}
                                        groups={groups}
                                        onSubcategorySelect={(id, name) => console.log('Subcategory selected:', id, name)}
                                   />
                              )}

                              {/* Brand Filter Section - NOW SHOWS ONLY FOR PHONES, LAPTOPS AND COMPUTERS */}
                              {showBrandFiltering && availableBrands.filter(brand => brand.productCount > 0).length > 0 && (
                                   <BrandFilter
                                        brands={availableBrands}
                                        selectedBrand={selectedBrand}
                                        onBrandSelect={handleBrandSelect}
                                        onClearFilter={handleClearBrandFilter}
                                   />
                              )}

                              {/* Search + Filter */}
                              <div className="flex flex-col sm:flex-row justify-between gap-3 border-b pb-3 mb-4">
                                   <h2 className="text-black font-semibold text-start text-lg md:text-xl">
                                        {title
                                             ?.split("-")
                                             .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                                             .join(" ") || ""}
                                        {selectedBrand && (
                                             <span className="text-blue-600 ml-2">
                                                  {availableBrands.find(b => b.id === selectedBrand)?.name}
                                             </span>
                                        )}
                                   </h2>

                                   <div className="flex items-center gap-3 w-full sm:w-auto">
                                        {/* Search Input */}
                                        <input
                                             type="text"
                                             placeholder="Search product..."
                                             value={searchTerm}
                                             onChange={handleSearchChange}
                                             className="w-full sm:w-56 border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                        />

                                        {/* Sort Dropdown */}
                                        <div className="flex items-center gap-2 text-sm">
                                             <span className="text-gray-600">Sort:</span>
                                             <select
                                                  className="border rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                                  onChange={handleSortChange}
                                                  value={sortOrder}
                                             >
                                                  <option value="high-to-low">Price: High to Low</option>
                                                  <option value="low-to-high">Price: Low to High</option>
                                                  <option value="newest">Newest First</option>
                                                  <option value="popular">Most Popular</option>
                                             </select>
                                        </div>
                                   </div>
                              </div>

                              {/* Products Grid */}
                              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 md:p-4 gap-2 md:gap-4 mx-auto">
                                   {filteredProducts.length > 0 ? (
                                        <>
                                             {filteredProducts.map((product, index) => (
                                                  <div key={`${product.id}-${index}-${currentParams}`} className="w-full">
                                                       <Card item={product} />
                                                  </div>
                                             ))}

                                             {/* Show load more only if no brand filter is applied */}
                                             {!isBrandFilterActive && hasMore && (
                                                  <div
                                                       ref={ref}
                                                       className="col-span-full flex justify-center py-4"
                                                  >
                                                       {!isInitialLoading && loading && (
                                                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                                                       )}
                                                  </div>
                                             )}
                                        </>
                                   ) : (
                                        <div className="col-span-full text-center py-8 text-gray-500">
                                             {searchTerm ? "No products found for your search" : "No products found"}
                                             {isBrandFilterActive && (
                                                  <div className="mt-2">
                                                       <button
                                                            onClick={handleClearBrandFilter}
                                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                                       >
                                                            Clear brand filter
                                                       </button>
                                                  </div>
                                             )}
                                        </div>
                                   )}
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
};

const ElectronicPage = () => {
     return (
          <Suspense fallback={<ProductsSkeleton />}>
               <ElectronicPageContent />
          </Suspense>
     );
};

export default ElectronicPage;