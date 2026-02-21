/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/rules-of-hooks */
"use client"

import ProductImage from "@/components/common/ProductImage";
import { fetchGroups } from "@/store/slices/homeSlice";
import { AppDispatch, RootState } from "@/store/store";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Search, Filter, ChevronRight, Grid, List, Star } from "lucide-react";

const Page = () => {
     const dispatch = useDispatch<AppDispatch>();
     const { groups } = useSelector((state: RootState) => state.data);
     const [searchTerm, setSearchTerm] = useState("");
     const [viewMode, setViewMode] = useState<'grid' | 'compact'>('grid');
     const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
     const [activeFilter, setActiveFilter] = useState('all');
     const [isLoading, setIsLoading] = useState(true);

     useEffect(() => {
          const loadData = async () => {
               setIsLoading(true);
               await dispatch(fetchGroups());
               setIsLoading(false);
          };
          loadData();
     }, [dispatch]);

     // Filter groups based on search
     const filteredGroups = groups.filter(group =>
          group.name.toLowerCase().includes(searchTerm.toLowerCase())
     );

     // Sort groups - popular ones first (categories with more subcategories)
     const sortedGroups = [...filteredGroups].sort((a, b) => {
          if (activeFilter === 'popular') {
               return (b.categories?.length || 0) - (a.categories?.length || 0);
          }
          return a.name.localeCompare(b.name);
     });

     // Popular categories (top 5 by number of subcategories)
     const popularCategories = [...groups]
          .sort((a, b) => (b.categories?.length || 0) - (a.categories?.length || 0))
          .slice(0, 5);

     // Category count badge
     const getCategoryCount = (group: any) => {
          return group.categories?.length || 0;
     };

     // Get category color based on index
     const getCategoryColor = (index: number) => {
          const colors = [
               'bg-blue-50 border-blue-100 hover:bg-blue-100',
               'bg-green-50 border-green-100 hover:bg-green-100',
               'bg-purple-50 border-purple-100 hover:bg-purple-100',
               'bg-orange-50 border-orange-100 hover:bg-orange-100',
               'bg-pink-50 border-pink-100 hover:bg-pink-100',
               'bg-indigo-50 border-indigo-100 hover:bg-indigo-100',
               'bg-teal-50 border-teal-100 hover:bg-teal-100',
          ];
          return colors[index % colors.length];
     };

     // Skeleton loader
     const SkeletonLoader = () => (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
               {Array.from({ length: 14 }).map((_, index) => (
                    <div
                         key={index}
                         className="bg-gray-100 rounded-xl p-4"
                    >
                         <div className="w-16 h-16 mx-auto mb-3 bg-gray-200 rounded-full" />
                         <div className="h-4 bg-gray-200 rounded mb-2" />
                         <div className="h-3 bg-gray-200 rounded w-3/4 mx-auto" />
                    </div>
               ))}
          </div>
     );

     return (
          <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
               {/* Header Section */}
             

               {/* Popular Categories Section */}
               {popularCategories.length > 0 && (
                    <div className="container mx-auto px-4 py-8">
                         <div className="flex items-center justify-between mb-6">
                              <div className="flex items-center gap-2">
                                   <Star className="text-yellow-500" size={24} />
                                   <h2 className="text-2xl font-bold text-gray-900">Popular Categories</h2>
                              </div>
                              <span className="text-gray-600">
                                   Most shopped categories
                              </span>
                         </div>

                         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                              {popularCategories.map((category, index) => (
                                   <Link
                                        key={category.id}
                                        href={`/groupProduct?group=${category?.name?.toLowerCase()
                                             .replace(/[^a-z0-9]+/g, '-')
                                             .replace(/^-+|-+$/g, '')
                                             .replace(/-+/g, '-')
                                             .replace(/ & |, |\s+/g, '-')}&gId=${category?.id}`}
                                        className="group"
                                   >
                                        <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 h-full">
                                             <div className="flex flex-col items-center text-center">
                                                  <div className="w-20 h-20 mb-4 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 p-4 group-hover:scale-110 transition-transform duration-300">
                                                       <ProductImage
                                                            product={category?.image || 'https://i.ibb.co.com/wrL5bDQD/traditional-gulas-dish-arrangement-with-smartphone-1.jpg'}
                                                            width={48}
                                                            height={48}
                                                            className="w-full h-full object-contain"
                                                       />
                                                  </div>
                                                  <h3 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                                       {category.name}
                                                  </h3>
                                                  <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                                                       <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
                                                            {getCategoryCount(category)} items
                                                       </span>
                                                       <span className="text-yellow-500 flex items-center">
                                                            <Star size={14} fill="currentColor" />
                                                            <span className="ml-1">Popular</span>
                                                       </span>
                                                  </div>
                                             </div>
                                        </div>
                                   </Link>
                              ))}
                         </div>
                    </div>
               )}

               {/* Main Categories Section */}
               <div className="container mx-auto px-4 py-8">
                    {/* Controls */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
                         <div>
                              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                                   All Categories
                              </h2>
                              <p className="text-gray-600">
                                   Browse through all available categories
                              </p>
                         </div>

                         <div className="flex items-center gap-4">
                              {/* View Toggle */}
                              <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
                                   <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-white shadow' : 'hover:bg-gray-200'}`}
                                   >
                                        <Grid size={20} />
                                   </button>
                                   <button
                                        onClick={() => setViewMode('compact')}
                                        className={`p-2 rounded-lg ${viewMode === 'compact' ? 'bg-white shadow' : 'hover:bg-gray-200'}`}
                                   >
                                        <List size={20} />
                                   </button>
                              </div>

                              {/* Filter Buttons */}
                              <div className="flex items-center gap-2">
                                   <button
                                        onClick={() => setActiveFilter('all')}
                                        className={`px-4 py-2 cursor-pointer rounded-lg transition-colors ${activeFilter === 'all' ? 'bg-yellow-600 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
                                   >
                                        All
                                   </button>
                                   <button
                                        onClick={() => setActiveFilter('popular')}
                                        className={`px-4 py-2 cursor-pointer rounded-lg transition-colors ${activeFilter === 'popular' ? 'bg-yellow-600 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
                                   >
                                        Popular
                                   </button>
                              </div>
                         </div>
                    </div>

                    {/* Categories Grid */}
                    {isLoading ? (
                         <SkeletonLoader />
                    ) : (
                         <div className={`${viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4' : 'space-y-4'}`}>
                              {sortedGroups.map((category, index) => (
                                   <div
                                        key={category.id}
                                        className={`${viewMode === 'grid' ? '' : 'flex items-center bg-white rounded-xl p-4 border hover:border-blue-300 hover:shadow-md'} ${viewMode === 'grid' ? getCategoryColor(index) : 'bg-white'} border-gray-200 hover:shadow-lg transition-all duration-300`}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                   >
                                        <Link
                                             href={`/groupProduct?group=${category?.name?.toLowerCase()
                                                  .replace(/[^a-z0-9]+/g, '-')
                                                  .replace(/^-+|-+$/g, '')
                                                  .replace(/-+/g, '-')
                                                  .replace(/ & |, |\s+/g, '-')}&gId=${category?.id}`}
                                             className={`${viewMode === 'grid' ? 'block' : 'flex items-center w-full'}`}
                                        >
                                             {viewMode === 'grid' ? (
                                                  <div className="p-4 flex flex-col items-center text-center h-full">
                                                       <div className={`w-16 h-16 mb-3 rounded-full ${hoveredIndex === index ? 'scale-110' : ''} transition-transform duration-300 flex items-center justify-center`}>
                                                            <ProductImage
                                                                 product={category?.image || 'https://i.ibb.co.com/wrL5bDQD/traditional-gulas-dish-arrangement-with-smartphone-1.jpg'}
                                                                 width={48}
                                                                 height={48}
                                                                 className="w-full h-full object-contain"
                                                            />
                                                       </div>
                                                       <h3 className="font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                                                            {category.name}
                                                       </h3>
                                                       <div className="mt-auto pt-3">
                                                            <span className="inline-flex items-center gap-1 text-sm text-gray-600 bg-white/50 px-3 py-1 rounded-full">
                                                                 {getCategoryCount(category)} items
                                                                 <ChevronRight size={14} />
                                                            </span>
                                                       </div>
                                                  </div>
                                             ) : (
                                                  <>
                                                       <div className="w-12 h-12 rounded-lg bg-gray-100 mr-4 flex-shrink-0 flex items-center justify-center">
                                                            <ProductImage
                                                                 product={category?.image || 'https://i.ibb.co.com/wrL5bDQD/traditional-gulas-dish-arrangement-with-smartphone-1.jpg'}
                                                                 width={32}
                                                                 height={32}
                                                                 className="object-contain"
                                                            />
                                                       </div>
                                                       <div className="flex-1">
                                                            <h3 className="font-bold text-gray-900">
                                                                 {category.name}
                                                            </h3>
                                                            <p className="text-sm text-gray-600">
                                                                 {getCategoryCount(category)} items available
                                                            </p>
                                                       </div>
                                                       <ChevronRight className="text-gray-400 ml-4" size={20} />
                                                  </>
                                             )}
                                        </Link>
                                   </div>
                              ))}
                         </div>
                    )}

                    {/* Empty State */}
                    {!isLoading && filteredGroups.length === 0 && (
                         <div className="text-center py-12">
                              <div className="w-24 h-24 mx-auto mb-6 text-gray-300">
                                   <Filter size={96} className="mx-auto" />
                              </div>
                              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                   No categories found
                              </h3>
                              <p className="text-gray-600 mb-6">
                                   Try adjusting your search term or filter
                              </p>
                              <button
                                   onClick={() => setSearchTerm("")}
                                   className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                              >
                                   Clear Search
                              </button>
                         </div>
                    )}
               </div>

               {/* Stats Section */}
               <div className="bg-gray-50 border-t border-gray-200 py-8 mt-12">
                    <div className="container mx-auto px-4">
                         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                              <div className="text-center">
                                   <div className="text-3xl font-bold text-blue-600 mb-2">
                                        {groups.length}
                                   </div>
                                   <div className="text-gray-600">Total Categories</div>
                              </div>
                              <div className="text-center">
                                   <div className="text-3xl font-bold text-green-600 mb-2">
                                        {groups.reduce((acc, group) => acc + (group.categories?.length || 0), 0)}
                                   </div>
                                   <div className="text-gray-600">Total Subcategories</div>
                              </div>
                              <div className="text-center">
                                   <div className="text-3xl font-bold text-purple-600 mb-2">
                                        {popularCategories.length}
                                   </div>
                                   <div className="text-gray-600">Popular Categories</div>
                              </div>
                              <div className="text-center">
                                   <div className="text-3xl font-bold text-pink-600 mb-2">
                                        {filteredGroups.length}
                                   </div>
                                   <div className="text-gray-600">Currently Showing</div>
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default Page;