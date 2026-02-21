/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { useState, useEffect, useRef, useCallback } from "react";
import { FaSearch, FaTimes, FaTrash, FaExchangeAlt, FaMobile, FaCamera, FaBatteryFull, FaMicrochip, FaExpand, FaLayerGroup } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";

import { fetchProducts } from "@/store/slices/homeSlice";
import Link from "next/link";
import { clearItem, setItem1, setItem2 } from "@/store/slices/compareslice";
import ProductImage from "@/components/common/ProductImage";

// Debounce hook for performance
function useDebounce(value: string, delay: number) {
     const [debouncedValue, setDebouncedValue] = useState(value);

     useEffect(() => {
          const handler = setTimeout(() => {
               setDebouncedValue(value);
          }, delay);

          return () => {
               clearTimeout(handler);
          };
     }, [value, delay]);

     return debouncedValue;
}

// Helper function to extract specifications from HTML description
const extractSpecifications = (product: any) => {
     if (!product || !product.product_detail) return {};

     const specs: any = {};

     // Basic product info
     specs.name = product.name;
     specs.brand = product.brand?.name || "N/A";
     specs.category = product.category?.name || "N/A";
     specs.item_type = product.item?.name || "N/A";
     specs.price = product.sale_price || product.product_detail?.sale_price;
     specs.regular_price = product.product_detail?.regular_price;
     specs.sku = product.product_id || product.product_detail?.sku;

     // Extract from specification HTML
     const specHtml = product.product_detail?.specification;
     if (specHtml) {
          // Simple extraction - in a real app you'd want more robust parsing
          const storageMatch = specHtml.match(/Storage[^<]*<td[^>]*>([^<]*)<\/td>/i);
          const displayMatch = specHtml.match(/Display[^<]*<td[^>]*>([^<]*)<\/td>/i);
          const processorMatch = specHtml.match(/Processor[^<]*<td[^>]*>([^<]*)<\/td>/i);
          const cameraMatch = specHtml.match(/Camera[^<]*<td[^>]*>([^<]*)<\/td>/i);
          const batteryMatch = specHtml.match(/Battery[^<]*<td[^>]*>([^<]*)<\/td>/i);
          const osMatch = specHtml.match(/Operating System[^<]*<td[^>]*>([^<]*)<\/td>/i);

          specs.storage = storageMatch ? storageMatch[1].trim() : "N/A";
          specs.display = displayMatch ? displayMatch[1].trim() : "N/A";
          specs.processor = processorMatch ? processorMatch[1].trim() : "N/A";
          specs.camera = cameraMatch ? cameraMatch[1].trim() : "N/A";
          specs.battery = batteryMatch ? batteryMatch[1].trim() : "N/A";
          specs.os = osMatch ? osMatch[1].trim() : "N/A";
     }

     // Additional product details
     specs.condition = product.item?.name === "Used Device" ? "Used" : "New";
     specs.shop = product.shop?.site_name || "N/A";
     specs.warranty = product.product_detail?.warranty_info || "N/A";

     return specs;
};

export default function ComparePage() {
     const [searchValue1, setSearchValue1] = useState("");
     const [searchValue2, setSearchValue2] = useState("");
     const [isFocused1, setIsFocused1] = useState(false);
     const [isFocused2, setIsFocused2] = useState(false);
     const [activeSearch, setActiveSearch] = useState<1 | 2>(1);
     const [allProducts, setAllProducts] = useState<any[]>([]);
     const [isLoading, setIsLoading] = useState(false);

     const searchRef1 = useRef<HTMLDivElement>(null);
     const searchRef2 = useRef<HTMLDivElement>(null);
     const inputRef1 = useRef<HTMLInputElement>(null);
     const inputRef2 = useRef<HTMLInputElement>(null);

     const dispatch = useDispatch<AppDispatch>();
     const { items1, items2 } = useSelector((state: RootState) => state.compare_zam_zam);

     const debouncedSearchValue1 = useDebounce(searchValue1, 300);
     const debouncedSearchValue2 = useDebounce(searchValue2, 300);

     // Extract specifications for both products
     const specs1 = extractSpecifications(items1);
     const specs2 = extractSpecifications(items2);

     // Load all products on component mount
     useEffect(() => {
          const loadAllProducts = async () => {
               setIsLoading(true);
               try {
                    const params = {
                         limit: 1000, // Load more products for local search
                         page: 1
                    };
                    const result = await dispatch(fetchProducts(params)).unwrap();
                    //@ts-ignore
                    if (result && result.data) {
                         //@ts-ignore
                         setAllProducts(result.data);
                    } else if (result && Array.isArray(result)) {
                         setAllProducts(result);
                    }
               } catch (error) {
                    console.error('Failed to load products:', error);
               } finally {
                    setIsLoading(false);
               }
          };

          loadAllProducts();
     }, [dispatch]);

     // Local search function - filters products based on title/name
     const filterProducts = useCallback((searchValue: string) => {
          if (!searchValue.trim()) {
               return [];
          }

          const searchTerm = searchValue.toLowerCase().trim();

          return allProducts.filter((product: any) => {
               // Search in product name
               const productName = product.name?.toLowerCase() || '';
               const categoryName = product.category?.name?.toLowerCase() || '';
               const brandName = product.brand?.name?.toLowerCase() || '';
               const itemName = product.item?.name?.toLowerCase() || '';

               return (
                    productName.includes(searchTerm) ||
                    categoryName.includes(searchTerm) ||
                    brandName.includes(searchTerm) ||
                    itemName.includes(searchTerm)
               );
          });
     }, [allProducts]);

     // Handle search input focus
     const handleFocus = (searchNumber: 1 | 2) => {
          setActiveSearch(searchNumber);
          if (searchNumber === 1) {
               setIsFocused1(true);
          } else {
               setIsFocused2(true);
          }
     };

     // Add product to comparison
     const handleAddProduct = (product: any, position: 1 | 2) => {
          if (position === 1) {
               dispatch(setItem1(product));
               setSearchValue1("");
               setIsFocused1(false);
          } else {
               dispatch(setItem2(product));
               setSearchValue2("");
               setIsFocused2(false);
          }
     };

     // Remove product from comparison
     const handleRemoveProduct = (position: 1 | 2) => {
          if (position === 1) {
               dispatch(setItem1(null));
               setSearchValue1("");
          } else {
               dispatch(setItem2(null));
               setSearchValue2("");
          }
     };

     // Swap products
     const handleSwapProducts = () => {
          if (items1 && items2) {
               const temp = items1;
               dispatch(setItem1(items2));
               dispatch(setItem2(temp));
          }
     };

     // Clear all comparisons
     const handleClearAll = () => {
          dispatch(clearItem());
          setSearchValue1("");
          setSearchValue2("");
     };

     // Close search results if clicked outside
     useEffect(() => {
          const handleClickOutside = (e: MouseEvent) => {
               if (searchRef1.current && !searchRef1.current.contains(e.target as Node)) {
                    setIsFocused1(false);
               }
               if (searchRef2.current && !searchRef2.current.contains(e.target as Node)) {
                    setIsFocused2(false);
               }
          };
          document.addEventListener("mousedown", handleClickOutside);
          return () => document.removeEventListener("mousedown", handleClickOutside);
     }, []);

     // Get filtered results based on search value
     const getFilteredResults = (searchValue: string) => {
          if (!searchValue.trim()) {
               return [];
          }
          return filterProducts(searchValue);
     };

     // Check if we have products to compare
     const hasProductsToCompare = items1 || items2;

     // Specification categories for organized display
     const specificationCategories = [
          {
               id: 'basic-info',
               title: "Basic Information",
               icon: <FaMobile className="w-4 h-4" />,
               specs: [
                    { key: 'name', label: 'Product Name' },
                    { key: 'brand', label: 'Brand' },
                    { key: 'category', label: 'Category' },
                    { key: 'item_type', label: 'Item Type' },
                    { key: 'condition', label: 'Condition' },
                    { key: 'sku', label: 'SKU' },
               ]
          },
          {
               id: 'display',
               title: "Display",
               icon: <FaExpand className="w-4 h-4" />,
               specs: [
                    { key: 'display', label: 'Display' },
               ]
          },
          {
               id: 'performance',
               title: "Performance",
               icon: <FaMicrochip className="w-4 h-4" />,
               specs: [
                    { key: 'processor', label: 'Processor' },
                    { key: 'storage', label: 'Storage' },
                    { key: 'os', label: 'Operating System' },
               ]
          },
          {
               id: 'camera',
               title: "Camera",
               icon: <FaCamera className="w-4 h-4" />,
               specs: [
                    { key: 'camera', label: 'Camera' },
               ]
          },
          {
               id: 'battery',
               title: "Battery",
               icon: <FaBatteryFull className="w-4 h-4" />,
               specs: [
                    { key: 'battery', label: 'Battery' },
               ]
          },
          {
               id: 'pricing-seller',
               title: "Pricing & Seller",
               icon: <FaLayerGroup className="w-4 h-4" />,
               specs: [
                    { key: 'price', label: 'Price', isPrice: true },
                    // { key: 'regular_price', label: 'Regular Price', isPrice: true },
                    { key: 'shop', label: 'Seller' },
                    { key: 'warranty', label: 'Warranty' },
               ]
          }
     ];

     return (
          <div className="min-h-screen bg-gray-50 py-8">
               <div className="container mx-auto px-4">
                    <div className="text-center mb-10">
                         <h1 className="text-3xl font-bold text-gray-800 mb-2">Compare Products</h1>
                         <p className="text-gray-600 max-w-2xl mx-auto">
                              Side-by-side comparison to help you make the best choice
                         </p>
                    </div>

                    {/* Search Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                         {/* Product 1 Search */}
                         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                              <div className="flex justify-between items-center mb-4">
                                   <h2 className="text-xl font-semibold text-gray-800">Product 1</h2>
                                   {items1 && (
                                        <button
                                             onClick={() => handleRemoveProduct(1)}
                                             className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm"
                                        >
                                             <FaTrash className="w-3 h-3" />
                                             Remove
                                        </button>
                                   )}
                              </div>

                              {!items1 ? (
                                   <div ref={searchRef1} className="relative">
                                        <div className="relative">
                                             <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                                                  <FaSearch className="w-4 h-4" />
                                             </div>
                                             <input
                                                  ref={inputRef1}
                                                  type="text"
                                                  value={searchValue1}
                                                  onChange={(e) => {
                                                       setSearchValue1(e.target.value);
                                                       setActiveSearch(1);
                                                  }}
                                                  onFocus={() => handleFocus(1)}
                                                  placeholder="Search for a product (iphone, watch, etc)..."
                                                  className="w-full pl-12 pr-12 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 placeholder-gray-500"
                                             />
                                             {searchValue1 && (
                                                  <button
                                                       onClick={() => setSearchValue1("")}
                                                       className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-red-500"
                                                  >
                                                       <FaTimes className="w-4 h-4" />
                                                  </button>
                                             )}
                                        </div>

                                        {/* Search Dropdown */}
                                        {isFocused1 && (
                                             <div className="absolute left-0 right-0 mt-2 bg-white rounded-xl border border-gray-200 shadow-lg max-h-80 overflow-y-auto z-50">
                                                  {/* Loading State */}
                                                  {isLoading && (
                                                       <div className="p-4 text-center">
                                                            <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                                                            <p className="text-gray-500 mt-2">Loading products...</p>
                                                       </div>
                                                  )}

                                                  {/* Search Results */}
                                                  {!isLoading && searchValue1 && (
                                                       <>
                                                            {getFilteredResults(searchValue1).length > 0 ? (
                                                                 <div className="max-h-80 overflow-y-auto">
                                                                      {getFilteredResults(searchValue1).map((item: any) => (
                                                                           <button
                                                                                key={`product-1-${item.id}-${item.slug || ''}`}
                                                                                onClick={() => handleAddProduct(item, 1)}
                                                                                className="w-full text-left p-4 hover:bg-blue-50 border-b border-gray-100 last:border-b-0 flex items-center gap-4 transition-colors"
                                                                           >
                                                                                <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                                                                                     <ProductImage
                                                                                          product={
                                                                                               item.product_images?.[0]?.path || "/default-image.webp"
                                                                                          }
                                                                                          width={48}
                                                                                          height={48}
                                                                                          className="w-full h-full object-cover"
                                                                                     />
                                                                                </div>
                                                                                <div className="flex-1 min-w-0">
                                                                                     <p className="font-medium text-gray-800 truncate">
                                                                                          {item.name}
                                                                                     </p>
                                                                                     <p className="text-sm text-gray-500 mt-1 truncate">
                                                                                          {item.category?.name || item.category_name || "No category"}
                                                                                     </p>
                                                                                     {item.brand?.name && (
                                                                                          <p className="text-xs text-gray-400 mt-1">
                                                                                               Brand: {item.brand.name}
                                                                                          </p>
                                                                                     )}
                                                                                     {item.sale_price && (
                                                                                          <p className="text-sm font-semibold text-blue-600 mt-1">
                                                                                               {item.sale_price} AED
                                                                                          </p>
                                                                                     )}
                                                                                </div>
                                                                           </button>
                                                                      ))}
                                                                 </div>
                                                            ) : (
                                                                 <div className="p-6 text-center">
                                                                      <div className="text-gray-400 text-4xl mb-3">🔍</div>
                                                                      <p className="text-gray-600 font-medium">No products found</p>
                                                                      <p className="text-gray-500 text-sm mt-1">
                                                                           {allProducts.length === 0 ?
                                                                                "No products available" :
                                                                                "Try different keywords like 'iphone', 'watch', etc."
                                                                           }
                                                                      </p>
                                                                 </div>
                                                            )}
                                                       </>
                                                  )}

                                                  {/* Initial State */}
                                                  {!isLoading && !searchValue1 && (
                                                       <div className="p-6 text-center">
                                                            <div className="text-gray-400 text-4xl mb-3">⌨️</div>
                                                            <p className="text-gray-600 font-medium">Start typing to search</p>
                                                            <p className="text-gray-500 text-sm mt-1">
                                                                 {allProducts.length > 0 ?
                                                                      `Search from ${allProducts.length} products` :
                                                                      "Loading products..."
                                                                 }
                                                            </p>
                                                       </div>
                                                  )}
                                             </div>
                                        )}
                                   </div>
                              ) : (
                                   <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                                        <div className="flex items-center gap-4">
                                             <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center border border-blue-200 overflow-hidden flex-shrink-0">
                                                  <ProductImage
                                                       product={
                                                            items1.product_images?.[0]?.path || "/default-image.webp"
                                                       }
                                                       width={64}
                                                       height={64}
                                                       className="w-full h-full object-cover"
                                                  />
                                             </div>
                                             <div className="flex-1 min-w-0">
                                                  <h3 className="font-semibold text-gray-800 truncate">{items1.name}</h3>
                                                  <p className="text-sm text-gray-600 truncate">{items1.category?.name}</p>
                                                  {items1.brand?.name && (
                                                       <p className="text-xs text-gray-500">Brand: {items1.brand.name}</p>
                                                  )}
                                                  {items1.sale_price && (
                                                       <p className="text-lg font-bold text-blue-600 mt-1">{items1.sale_price} AED</p>
                                                  )}
                                             </div>
                                        </div>
                                   </div>
                              )}
                         </div>

                         {/* Product 2 Search */}
                         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                              <div className="flex justify-between items-center mb-4">
                                   <h2 className="text-xl font-semibold text-gray-800">Product 2</h2>
                                   {items2 && (
                                        <button
                                             onClick={() => handleRemoveProduct(2)}
                                             className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm"
                                        >
                                             <FaTrash className="w-3 h-3" />
                                             Remove
                                        </button>
                                   )}
                              </div>

                              {!items2 ? (
                                   <div ref={searchRef2} className="relative">
                                        <div className="relative">
                                             <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                                                  <FaSearch className="w-4 h-4" />
                                             </div>
                                             <input
                                                  ref={inputRef2}
                                                  type="text"
                                                  value={searchValue2}
                                                  onChange={(e) => {
                                                       setSearchValue2(e.target.value);
                                                       setActiveSearch(2);
                                                  }}
                                                  onFocus={() => handleFocus(2)}
                                                  placeholder="Search for a product (iphone, watch, etc)..."
                                                  className="w-full pl-12 pr-12 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 placeholder-gray-500"
                                             />
                                             {searchValue2 && (
                                                  <button
                                                       onClick={() => setSearchValue2("")}
                                                       className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-red-500"
                                                  >
                                                       <FaTimes className="w-4 h-4" />
                                                  </button>
                                             )}
                                        </div>

                                        {/* Search Dropdown */}
                                        {isFocused2 && (
                                             <div className="absolute left-0 right-0 mt-2 bg-white rounded-xl border border-gray-200 shadow-lg max-h-80 overflow-y-auto z-50">
                                                  {/* Loading State */}
                                                  {isLoading && (
                                                       <div className="p-4 text-center">
                                                            <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                                                            <p className="text-gray-500 mt-2">Loading products...</p>
                                                       </div>
                                                  )}

                                                  {/* Search Results */}
                                                  {!isLoading && searchValue2 && (
                                                       <>
                                                            {getFilteredResults(searchValue2).length > 0 ? (
                                                                 <div className="max-h-80 overflow-y-auto">
                                                                      {getFilteredResults(searchValue2).map((item: any) => (
                                                                           <button
                                                                                key={`product-2-${item.id}-${item.slug || ''}`}
                                                                                onClick={() => handleAddProduct(item, 2)}
                                                                                className="w-full text-left p-4 hover:bg-blue-50 border-b border-gray-100 last:border-b-0 flex items-center gap-4 transition-colors"
                                                                           >
                                                                                <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                                                                                     <ProductImage
                                                                                          product={
                                                                                               item.product_images?.[0]?.path || "/default-image.webp"
                                                                                          }
                                                                                          width={48}
                                                                                          height={48}
                                                                                          className="w-full h-full object-cover"
                                                                                     />
                                                                                </div>
                                                                                <div className="flex-1 min-w-0">
                                                                                     <p className="font-medium text-gray-800 truncate">
                                                                                          {item.name}
                                                                                     </p>
                                                                                     <p className="text-sm text-gray-500 mt-1 truncate">
                                                                                          {item.category?.name || item.category_name || "No category"}
                                                                                     </p>
                                                                                     {item.brand?.name && (
                                                                                          <p className="text-xs text-gray-400 mt-1">
                                                                                               Brand: {item.brand.name}
                                                                                          </p>
                                                                                     )}
                                                                                     {item.sale_price && (
                                                                                          <p className="text-sm font-semibold text-blue-600 mt-1">
                                                                                               {item.sale_price} AED
                                                                                          </p>
                                                                                     )}
                                                                                </div>
                                                                           </button>
                                                                      ))}
                                                                 </div>
                                                            ) : (
                                                                 <div className="p-6 text-center">
                                                                      <div className="text-gray-400 text-4xl mb-3">🔍</div>
                                                                      <p className="text-gray-600 font-medium">No products found</p>
                                                                      <p className="text-gray-500 text-sm mt-1">
                                                                           {allProducts.length === 0 ?
                                                                                "No products available" :
                                                                                "Try different keywords like 'iphone', 'watch', etc."
                                                                           }
                                                                      </p>
                                                                 </div>
                                                            )}
                                                       </>
                                                  )}

                                                  {/* Initial State */}
                                                  {!isLoading && !searchValue2 && (
                                                       <div className="p-6 text-center">
                                                            <div className="text-gray-400 text-4xl mb-3">⌨️</div>
                                                            <p className="text-gray-600 font-medium">Start typing to search</p>
                                                            <p className="text-gray-500 text-sm mt-1">
                                                                 {allProducts.length > 0 ?
                                                                      `Search from ${allProducts.length} products` :
                                                                      "Loading products..."
                                                                 }
                                                            </p>
                                                       </div>
                                                  )}
                                             </div>
                                        )}
                                   </div>
                              ) : (
                                   <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                                        <div className="flex items-center gap-4">
                                             <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center border border-blue-200 overflow-hidden flex-shrink-0">
                                                  <ProductImage
                                                       product={
                                                            items2.product_images?.[0]?.path || "/default-image.webp"
                                                       }
                                                       width={64}
                                                       height={64}
                                                       className="w-full h-full object-cover"
                                                  />
                                             </div>
                                             <div className="flex-1 min-w-0">
                                                  <h3 className="font-semibold text-gray-800 truncate">{items2.name}</h3>
                                                  <p className="text-sm text-gray-600 truncate">{items2.category?.name}</p>
                                                  {items2.brand?.name && (
                                                       <p className="text-xs text-gray-500">Brand: {items2.brand.name}</p>
                                                  )}
                                                  {items2.sale_price && (
                                                       <p className="text-lg font-bold text-blue-600 mt-1">{items2.sale_price} AED</p>
                                                  )}
                                             </div>
                                        </div>
                                   </div>
                              )}
                         </div>
                    </div>

                    {/* Action Buttons */}
                    {hasProductsToCompare && (
                         <div className="flex justify-center gap-4 mb-10">
                              {items1 && items2 && (
                                   <button
                                        onClick={handleSwapProducts}
                                        className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors border border-gray-300"
                                   >
                                        <FaExchangeAlt className="w-4 h-4" />
                                        Swap Products
                                   </button>
                              )}
                              <button
                                   onClick={handleClearAll}
                                   className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors border border-red-300"
                              >
                                   <FaTrash className="w-4 h-4" />
                                   Clear All
                              </button>
                         </div>
                    )}

                    {/* Comparison Table */}
                    {hasProductsToCompare ? (
                         <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
                              <div className="overflow-x-auto">
                                   <table className="w-full">
                                        <thead>
                                             <tr className="bg-gray-50 border-b border-gray-200">
                                                  <th className="py-4 px-6 text-left font-semibold text-gray-700 w-1/4 border-r border-gray-200">
                                                       Specifications
                                                  </th>
                                                  <th className="py-4 px-6 text-center font-semibold text-gray-700 w-3/8 border-r border-gray-200">
                                                       {items1 ? items1.name : "No Product Selected"}
                                                  </th>
                                                  <th className="py-4 px-6 text-center font-semibold text-gray-700 w-3/8">
                                                       {items2 ? items2.name : "No Product Selected"}
                                                  </th>
                                             </tr>
                                        </thead>
                                        <tbody>
                                             {/* Product Images */}
                                             <tr className="border-b border-gray-200">
                                                  <td className="py-6 px-6 font-medium text-gray-700 bg-gray-50 border-r border-gray-200">Image</td>
                                                  <td className="py-6 px-6 text-center border-r border-gray-200">
                                                       {items1 ? (
                                                            <div className="flex justify-center">
                                                                 <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center overflow-hidden border border-gray-200">
                                                                      <ProductImage
                                                                           product={
                                                                                items1.product_images?.[0]?.path || "/default-image.webp"
                                                                           }
                                                                           width={128}
                                                                           height={128}
                                                                           className="w-full h-full object-cover"
                                                                      />
                                                                 </div>
                                                            </div>
                                                       ) : (
                                                            <span className="text-gray-400">-</span>
                                                       )}
                                                  </td>
                                                  <td className="py-6 px-6 text-center">
                                                       {items2 ? (
                                                            <div className="flex justify-center">
                                                                 <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center overflow-hidden border border-gray-200">
                                                                      <ProductImage
                                                                           product={
                                                                                items2.product_images?.[0]?.path || "/default-image.webp"
                                                                           }
                                                                           width={128}
                                                                           height={128}
                                                                           className="w-full h-full object-cover"
                                                                      />
                                                                 </div>
                                                            </div>
                                                       ) : (
                                                            <span className="text-gray-400">-</span>
                                                       )}
                                                  </td>
                                             </tr>

                                             {/* Specification Categories */}
                                             {/* Specification Categories */}
                                             {specificationCategories.map((category) => (
                                                  <React.Fragment key={category.id}>
                                                       {/* Category Header */}
                                                       <tr className="bg-gray-100 border-b border-gray-200">
                                                            <td colSpan={3} className="py-3 px-6">
                                                                 <div className="flex items-center gap-2 text-gray-800 font-semibold">
                                                                      {category.icon}
                                                                      {category.title}
                                                                 </div>
                                                            </td>
                                                       </tr>

                                                       {/* Specification Rows */}
                                                       {category.specs.map((spec) => (
                                                            <tr
                                                                 key={`${category.id}-${spec.key}`}
                                                                 className="border-b border-gray-200 even:bg-gray-50 odd:bg-white"
                                                            >
                                                                 <td className="py-4 px-6 font-medium text-gray-700 pl-8 border-r border-gray-200">
                                                                      {spec.label}
                                                                 </td>
                                                                 <td className="py-4 px-6 text-center border-r border-gray-200">
                                                                      {items1 ? (
                                                                           spec.isPrice ? (
                                                                                <span className="font-semibold text-blue-600">
                                                                                     {specs1[spec.key] || "N/A"} AED
                                                                                </span>
                                                                           ) : (
                                                                                <span className="text-gray-600">{specs1[spec.key] || "N/A"}</span>
                                                                           )
                                                                      ) : (
                                                                           <span className="text-gray-400">-</span>
                                                                      )}
                                                                 </td>
                                                                 <td className="py-4 px-6 text-center">
                                                                      {items2 ? (
                                                                           spec.isPrice ? (
                                                                                <span className="font-semibold text-blue-600">
                                                                                     {specs2[spec.key] || "N/A"} AED
                                                                                </span>
                                                                           ) : (
                                                                                <span className="text-gray-600">{specs2[spec.key] || "N/A"}</span>
                                                                           )
                                                                      ) : (
                                                                           <span className="text-gray-400">-</span>
                                                                      )}
                                                                 </td>
                                                            </tr>
                                                       ))}
                                                  </React.Fragment>
                                             ))}

                                             {/* Action Buttons */}
                                             <tr className="bg-gray-50">
                                                  <td className="py-6 px-6 font-medium text-gray-700 border-r border-gray-200">Actions</td>
                                                  <td className="py-6 px-6 text-center border-r border-gray-200">
                                                       {items1 ? (
                                                            <div className="flex justify-center gap-2">
                                                                 <Link
                                                                      href={`/details?title=${items1.name?.toLowerCase()
                                                                           .replace(/[^a-z0-9]+/g, '-')
                                                                           .replace(/^-+|-+$/g, '')
                                                                           .replace(/-+/g, '-')
                                                                           .replace(/ & |, |\s+/g, '-')}&pId=${items1.id}&slug=${items1.slug}`}
                                                                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors border border-red-700"
                                                                 >
                                                                      View Details
                                                                 </Link>
                                                                 <button
                                                                      onClick={() => handleRemoveProduct(1)}
                                                                      className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors border border-red-300"
                                                                 >
                                                                      Remove
                                                                 </button>
                                                            </div>
                                                       ) : (
                                                            <span className="text-gray-400">-</span>
                                                       )}
                                                  </td>
                                                  <td className="py-6 px-6 text-center">
                                                       {items2 ? (
                                                            <div className="flex justify-center gap-2">
                                                                 <Link
                                                                      href={`/details?title=${items2.name?.toLowerCase()
                                                                           .replace(/[^a-z0-9]+/g, '-')
                                                                           .replace(/^-+|-+$/g, '')
                                                                           .replace(/-+/g, '-')
                                                                           .replace(/ & |, |\s+/g, '-')}&pId=${items2.id}&slug=${items2.slug}`}
                                                                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors border border-red-700"
                                                                 >
                                                                      View Details
                                                                 </Link>
                                                                 <button
                                                                      onClick={() => handleRemoveProduct(2)}
                                                                      className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors border border-red-300"
                                                                 >
                                                                      Remove
                                                                 </button>
                                                            </div>
                                                       ) : (
                                                            <span className="text-gray-400">-</span>
                                                       )}
                                                  </td>
                                             </tr>
                                        </tbody>
                                   </table>
                              </div>
                         </div>
                    ) : (
                         /* Empty State */
                         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                              <div className="max-w-md mx-auto">
                                   <div className="text-6xl mb-6">🔍</div>
                                   <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                        No Products to Compare
                                   </h3>
                                   <p className="text-gray-600 mb-6">
                                        Search and add products above to start comparing their features and specifications.
                                   </p>
                              </div>
                         </div>
                    )}

                    {/* Summary Section when both products are selected */}
                    {/* {items1 && items2 && (
                         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                              <h3 className="text-xl font-semibold text-gray-800 mb-4">Comparison Summary</h3>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                   <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                                        <h4 className="font-semibold text-green-800 mb-2">Product 1 Advantages</h4>
                                        <ul className="text-sm text-green-700 space-y-1">
                                             {specs1.price < specs2.price && (
                                                  <li>• Better price (${specs1.price} vs ${specs2.price})</li>
                                             )}
                                             {specs1.storage !== "N/A" && specs2.storage !== "N/A" &&
                                                  parseInt(specs1.storage) > parseInt(specs2.storage) && (
                                                       <li>• More storage ({specs1.storage} vs {specs2.storage})</li>
                                                  )}
                                             {specs1.condition === "New" && specs2.condition === "Used" && (
                                                  <li>• Brand new condition</li>
                                             )}
                                             {specs1.warranty !== "N/A" && specs2.warranty === "N/A" && (
                                                  <li>• Includes warranty</li>
                                             )}
                                        </ul>
                                   </div>
                                   <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                                        <h4 className="font-semibold text-blue-800 mb-2">Product 2 Advantages</h4>
                                        <ul className="text-sm text-blue-700 space-y-1">
                                             {specs2.price < specs1.price && (
                                                  <li>• Better price (${specs2.price} vs ${specs1.price})</li>
                                             )}
                                             {specs1.storage !== "N/A" && specs2.storage !== "N/A" &&
                                                  parseInt(specs2.storage) > parseInt(specs1.storage) && (
                                                       <li>• More storage ({specs2.storage} vs {specs1.storage})</li>
                                                  )}
                                             {specs2.condition === "New" && specs1.condition === "Used" && (
                                                  <li>• Brand new condition</li>
                                             )}
                                             {specs2.warranty !== "N/A" && specs1.warranty === "N/A" && (
                                                  <li>• Includes warranty</li>
                                             )}
                                        </ul>
                                   </div>
                              </div>
                         </div>
                    )} */}
               </div>
          </div>
     );
}