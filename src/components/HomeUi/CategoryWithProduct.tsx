/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import ProductImage from "@/components/common/ProductImage";
import { fetchGroups } from "@/store/slices/homeSlice";
import { fetchFeatureProducts } from "@/store/slices/homeSlice";
import { AppDispatch, RootState } from "@/store/store";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ChevronRight, ShoppingBag, Flame, Sparkles, ArrowRight } from "lucide-react";
import Card from "@/components/common/Card";

const CombinedCategoriesProductsPage = () => {
     const dispatch = useDispatch<AppDispatch>();
     const { groups ,loadingStates } = useSelector((state: RootState) => state.data);
     const [isLoading, setIsLoading] = useState(true);
     const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
     const [loadingProducts, setLoadingProducts] = useState(false);

     useEffect(() => {
          const loadData = async () => {
               setIsLoading(true);

               // Load category data
               await dispatch(fetchGroups());

               // Load featured products
               setLoadingProducts(true);
               try {
                    const response = await dispatch(
                         fetchFeatureProducts({
                              page: 1,
                              per_page: 10,
                              country: null,
                         }) as any
                    );

                    if (response?.payload?.data) {
                         setFeaturedProducts(response.payload.data.slice(0, 8));
                    }
               } catch (error) {
                    console.error("Error loading products:", error);
               } finally {
                    setLoadingProducts(false);
                    setIsLoading(false);
               }
          };

          loadData();
     }, []);

     // Popular categories (by subcategory count)
     const popularCategories = [...groups]
          .sort((a, b) => (b.categories?.length || 0) - (a.categories?.length || 0))
          .slice(0, 4);

     // Category colors
     const getCategoryColor = (index: number) => {
          const colors = [
               "from-blue-500/10 to-blue-100",
               "from-emerald-500/10 to-emerald-100",
               "from-purple-500/10 to-purple-100",
               "from-amber-500/10 to-amber-100",
          ];
          return colors[index % colors.length];
     };

     // Loading skeletons
     const CategorySkeleton = () => (
          <div className="grid grid-cols-2 lg:grid-cols-2 gap-4">
               {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-gradient-to-br from-gray-100 to-gray-50 rounded-2xl p-6 animate-pulse">
                         <div className="w-24 h-24 mx-auto mb-4 bg-gray-200 rounded-2xl" />
                         <div className="h-5 bg-gray-200 rounded-lg mb-2" />
                         <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto" />
                    </div>
               ))}
          </div>
     );

     const ProductSkeleton = () => (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <div key={i} className="bg-gray-100 rounded-xl p-4 animate-pulse">
                         <div className="aspect-square w-full bg-gray-200 rounded-lg mb-3" />
                         <div className="h-4 bg-gray-200 rounded mb-2" />
                         <div className="h-3 bg-gray-200 rounded w-3/4" />
                    </div>
               ))}
          </div>
     );

     return (
          <div className="min-h-screen bg-gradient-to-b from-gray-50/50 via-white to-gray-50/30">
               {/* Main Content */}
               <div className="max-w-[98%] mx-auto md:px-4 py-2 md:py-8">
                    {/* Header Section */}
                    <div className="text-center mb-10">
                         <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
                              Discover Amazing{" "}
                              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                   Products
                              </span>
                         </h1>
                         <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                              Explore handpicked categories and trending products curated just for you
                         </p>
                    </div>

                    {/* Categories & Products Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                         {/* Categories Section */}
                         <div className="lg:col-span-4">
                              <div className="sticky top-8">
                                   <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-200/80 p-6 shadow-lg shadow-gray-200/20">
                                        <div className="flex items-center justify-between mb-8">
                                             <div className="flex items-center gap-3">
                                                  <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg shadow-blue-200">
                                                       <ShoppingBag className="text-white" size={22} />
                                                  </div>
                                                  <div>
                                                       <h2 className="text-2xl font-bold text-gray-900">Shop Categories</h2>
                                                       <p className="text-gray-500 text-sm">Browse by collections</p>
                                                  </div>
                                             </div>
                                             <Sparkles className="text-yellow-500" size={20} />
                                        </div>

                                        {isLoading ? (
                                             <CategorySkeleton />
                                        ) : (
                                             <div className="space-y-4">
                                                  {popularCategories.map((category, index) => (
                                                       <Link
                                                            key={category.id}
                                                            href={`/groupProduct?group=${category?.name
                                                                 ?.toLowerCase()
                                                                 .replace(/[^a-z0-9]+/g, "-")
                                                                 .replace(/^-+|-+$/g, "")
                                                                 .replace(/-+/g, "-")
                                                                 .replace(/ & |, |\s+/g, "-")}&gId=${category?.id}`}
                                                            className="block group"
                                                       >
                                                            <div
                                                                 className={`bg-gradient-to-br ${getCategoryColor(
                                                                      index
                                                                 )} border border-gray-200/50 rounded-2xl p-5 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] hover:border-gray-300`}
                                                            >
                                                                 <div className="flex items-center gap-5">
                                                                      <div className="relative flex-shrink-0">
                                                                           <div className="w-20 h-20 rounded-2xl bg-white p-1 shadow-lg group-hover:shadow-xl transition-shadow">
                                                                                <div className="w-full h-full rounded-xl overflow-hidden">
                                                                                     <ProductImage
                                                                                          product={
                                                                                               category?.image ||
                                                                                               "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop"
                                                                                          }
                                                                                          width={80}
                                                                                          height={80}
                                                                                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                                                     />
                                                                                </div>
                                                                           </div>
                                                                           <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white border-2 border-gray-50 flex items-center justify-center shadow-md">
                                                                                <span className="text-xs font-bold text-gray-700">
                                                                                     {category.categories?.length || 0}
                                                                                </span>
                                                                           </div>
                                                                      </div>
                                                                      <div className="flex-1 min-w-0">
                                                                           <h3 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-blue-600 transition-colors truncate">
                                                                                {category.name}
                                                                           </h3>
                                                                           <div className="flex items-center gap-2">
                                                                                <span className="text-gray-500 text-sm">
                                                                                     Explore collection
                                                                                </span>
                                                                                <ArrowRight
                                                                                     size={16}
                                                                                     className="text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all"
                                                                                />
                                                                           </div>
                                                                      </div>
                                                                 </div>
                                                            </div>
                                                       </Link>
                                                  ))}
                                             </div>
                                        )}

                                        <div className="mt-8 pt-6 border-t border-gray-100">
                                             <Link
                                                  href="/all-categories"
                                                  className="w-full py-3.5 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 text-gray-700 font-medium rounded-xl flex items-center justify-center gap-2 transition-all hover:shadow-md"
                                             >
                                                  View All Categories
                                                  <ChevronRight size={18} />
                                             </Link>
                                        </div>
                                   </div>
                              </div>
                         </div>

                         {/* Products Section */}
                         <div className="lg:col-span-8">
                              <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-200/80 p-2 md:p-6 shadow-lg shadow-gray-200/20">
                                   <div className="flex items-center justify-between mb-8">
                                        <div className="flex items-center gap-3">
                                             <div className="p-2.5 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl shadow-lg shadow-orange-200">
                                                  <Flame className="text-white" size={22} />
                                             </div>
                                             <div>
                                                  <h2 className="text-xl md:text-2xl font-bold text-gray-900">Trending Now</h2>
                                                  <p className="text-gray-500 text-sm">Popular picks this week</p>
                                             </div>
                                        </div>
                                        <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-50 to-orange-50 rounded-full">
                                             <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                                             <span className="text-sm font-medium text-red-700">Live</span>
                                        </div>
                                   </div>

                                   {loadingStates.trendingProducts ? (
                                        <ProductSkeleton />
                                   ) : featuredProducts.length > 0 ? (
                                        <>
                                             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-2">
                                                  {featuredProducts.map((product, index) => (
                                                       <div
                                                            key={index}
                                                            className="transform transition-all duration-300 hover:scale-[1.03] hover:z-10"
                                                       >
                                                            <Card item={product} />
                                                       </div>
                                                  ))}
                                             </div>
                                             <div className=" md:mt-10 pt-8 border-t border-gray-100 text-center">
                                                  <Link
                                                       href="/products?type=trending"
                                                       className="inline-flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-gray-900 to-gray-800 text-white font-medium rounded-xl hover:shadow-xl hover:shadow-gray-300 transition-all hover:gap-4"
                                                  >
                                                       See All Trending Products
                                                       <ArrowRight size={18} />
                                                  </Link>
                                             </div>
                                        </>
                                   ) : (
                                        <div className="text-center py-12">
                                             <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                                  <ShoppingBag className="text-gray-400" size={32} />
                                             </div>
                                             <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                                  No Trending Products Yet
                                             </h3>
                                             <p className="text-gray-600 mb-6 max-w-md mx-auto">
                                                  Check back soon for featured products or explore our full collection
                                             </p>
                                             <Link
                                                  href="/all-products"
                                                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-50 text-blue-600 font-medium rounded-lg hover:bg-blue-100 transition-colors"
                                             >
                                                  Browse All Products
                                                  <ChevronRight size={16} />
                                             </Link>
                                        </div>
                                   )}
                              </div>

                              {/* Stats Banner */}
                              <div className="mt-8 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-6 border border-blue-100/50">
                                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        <div className="text-center p-4">
                                             <div className="text-2xl font-bold text-gray-900">500+</div>
                                             <div className="text-gray-600 text-sm">Categories</div>
                                        </div>
                                        <div className="text-center p-4">
                                             <div className="text-2xl font-bold text-gray-900">10K+</div>
                                             <div className="text-gray-600 text-sm">Products</div>
                                        </div>
                                        <div className="text-center p-4">
                                             <div className="text-2xl font-bold text-gray-900">24/7</div>
                                             <div className="text-gray-600 text-sm">Support</div>
                                        </div>
                                        <div className="text-center p-4">
                                             <div className="text-2xl font-bold text-gray-900">100%</div>
                                             <div className="text-gray-600 text-sm">Authentic</div>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default CombinedCategoriesProductsPage;