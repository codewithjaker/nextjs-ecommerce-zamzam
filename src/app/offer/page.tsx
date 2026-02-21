/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { Suspense, useEffect, useState } from "react";
import { AppDispatch, RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "next/navigation";

import { Product } from "@/types/home";
import { singleOffer } from "@/store/slices/offerSlice";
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

const LoadingSkeleton = () => (
     <div className="min-h-screen bg-white animate-pulse">
          {/* Offer Header Skeleton */}
          <div className="container mx-auto px-4 py-6">
               <div className="bg-white rounded-lg shadow-sm border p-6">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                         <div className="flex-shrink-0 w-40 h-40 bg-gray-200 rounded-lg"></div>
                         <div className="flex-grow">
                              <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
                              <div className="flex flex-wrap gap-4">
                                   <div className="h-4 bg-gray-200 rounded w-24"></div>
                                   <div className="h-4 bg-gray-200 rounded w-48"></div>
                              </div>
                         </div>
                    </div>
               </div>
          </div>

          {/* Main Content Skeleton */}
          <div className="container mx-auto px-4 py-6">
               <div className="flex flex-col md:flex-row gap-6">
                    {/* Sidebar Skeleton */}
                    <div className="md:w-1/4 lg:w-1/5">
                         <div className="bg-white p-4 rounded-lg border mb-4">
                              <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                              <div className="space-y-2">
                                   {[1, 2, 3, 4].map((item) => (
                                        <div key={item} className="h-8 bg-gray-200 rounded"></div>
                                   ))}
                              </div>
                         </div>
                         <div className="bg-white p-4 rounded-lg border">
                              <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                              <div className="space-y-2">
                                   {[1, 2, 3, 4].map((item) => (
                                        <div key={item} className="h-8 bg-gray-200 rounded"></div>
                                   ))}
                              </div>
                         </div>
                    </div>

                    {/* Product Grid Skeleton */}
                    <div className="md:w-3/4 lg:w-4/5">
                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                              {[1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12].map((item) => (
                                   <div key={item} className="bg-white rounded-lg shadow">
                                        <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                                        <div className="p-4">
                                             <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                             <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                        </div>
                                   </div>
                              ))}
                         </div>
                    </div>
               </div>
          </div>
     </div>
);

const OfferProductContent = () => {
     const dispatch = useDispatch<AppDispatch>();
     const [isClient, setIsClient] = useState(false);
     const [categories, setCategories] = useState([]);
     const [brands, setBrands] = useState([]);
     // const [pagination, setPagination] = useState<PaginationData | null>(null);
     const [page, setPage] = useState(1);
     const [categoryId, setCategoryId] = useState(null);
     const [brandId, setBrandId] = useState(null);
     const [perPage, setPerPage] = useState(12);
     const locationState = useSelector((state: RootState) => state.location);
     const searchParams = useSearchParams();
     const offer_id = searchParams?.get('ofId') || null;
    
     const { offer_product, loading, error } = useSelector((state: RootState) => state.offer);


   

     
     useEffect(() => {
          setIsClient(true);
     }, []);
     const getQueryParams = () => {
          const params: any = {
               // country: locationState?.country,
               page: page,
               per_page: perPage,
          };

          if (offer_id) {
               params.offer_id = offer_id;
          }

          if (categoryId) {
               params.category_id = categoryId;
          }

          if (brandId) {
               params.brand_id = brandId;
          }

          return params;
     };
     useEffect(() => {
          if (offer_id) {
               // Fetch offer products
               dispatch(singleOffer(getQueryParams())).then((response: any) => {
                    
                    if (response?.payload) {
                         const uniqueCategories = response?.payload?.reduce((acc: any[], product: any) => {
                              if (product?.category && !acc.some(cat => cat.id === product?.category.id)) {
                                   acc.push(product?.category);
                              }
                              return acc;
                         }, []);

                         setCategories(uniqueCategories);

                         const uniqueBrands = response?.payload?.reduce((acc: any[], product: any) => {
                              if (product?.brand && !acc.some(bnd => bnd?.id === product?.brand.id)) {
                                   acc.push(product?.brand);
                              }
                              return acc;
                         }, []);

                         setBrands(uniqueBrands);
                    }
               });
          }
     }, [offer_id, locationState?.country]);
    



     // useEffect(() => {
     //     if (offer_id) {
     //         dispatch(singleOffer(offer_id));
     //     }
     // }, [offer_id]);

     const getFilteredProducts = () => {
          if (!offer_product?.length) return [];

          return offer_product.filter((product: any) => {
               const matchesCategory = !categoryId || product.category_id === categoryId;
               const matchesBrand = !brandId || product.brand_id === brandId;
               return matchesCategory && matchesBrand;
          });
     };


    

     const handleCategoryClick = (category_id: any) => {
          // alert(category_id)
          // setBrandId(null); // Reset brand when category changes
          setCategoryId(category_id);
          setPage(1); // Reset to first page
          window.scrollTo({
               top: 0,
               behavior: 'smooth'
          });
     };

     const handleBrandClick = (brandId: any) => {
          setBrandId(brandId);
          setPage(1);
          window.scrollTo({
               top: 0,
               behavior: 'smooth'
          });
     };
     // Add this state for tracking expanded categories
     const [expandedCategories, setExpandedCategories] = useState<number[]>([]);
     const toggleCategory = (categoryId: number) => {
          setExpandedCategories(prev =>
               prev.includes(categoryId)
                    ? prev.filter(id => id !== categoryId)
                    : [...prev, categoryId]
          );
     };
     // const renderPagination = () => {
     //     if (!pagination || pagination.last_page <= 1) return null;

     //     return (
     //         <div className="flex justify-center items-center my-8 space-x-4">
     //             <Button
     //                 variant="outline"
     //                 className="rounded-lg px-4 py-2 disabled:opacity-50"
     //                 onClick={() => setPage(page - 1)}
     //                 disabled={page === 1}
     //             >
     //                 ← Previous
     //             </Button>

     //             <div className="flex gap-2 items-center">
     //                 {pagination.links.map((link: any, index: number) => {
     //                     if (link.label.includes('Previous') || link.label.includes('Next')) return null;
     //                     return (
     //                         <Button
     //                             key={index}
     //                             variant="outline"
     //                             className={`px-4 py-2 ${
     //                                 Number(link.label) === page 
                                   //   ? "bg-gradient-to-r from-[#ff7f50] to-[#d62892] text-white" 
     //                                 : "bg-gray-100"
     //                             }`}
     //                             onClick={() => setPage(Number(link.label))}
     //                         >
     //                             {link.label}
     //                         </Button>
     //                     );
     //                 })}
     //             </div>

     //             <Button
     //                 variant="outline"
     //                 className="rounded-lg px-4 py-2 disabled:opacity-50"
     //                 onClick={() => setPage(page + 1)}
     //                 disabled={page === pagination.last_page}
     //             >
     //                 Next →
     //             </Button>
     //         </div>
     //     );
     // };
     // Modify the Offer header rendering
     //  const renderOfferHeader = () => {
     //     if (!isClient) return null;
     //     return(
     //         <div className="container mx-auto px-4 py-6">
     //                 <div className="bg-white rounded-lg shadow-sm border p-6">
     //                     <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
     //                         <div className="flex-shrink-0 w-40 h-40 relative">
     //                             <ProductImage
     //                                 product={Offer?.light_logo || ''}
     //                                 width={500}
     //                                 height={500}
     //                                 className="rounded-lg"
     //                             />
     //                         </div>
     //                         <div className="flex-grow">
     //                             <h1 className="text-2xl font-semibold mb-2">{Offer?.site_name || ''}</h1>
     //                             <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
     //                                 <div className="flex items-center gap-2">
     //                                     <div className="flex text-yellow-400">
     //                                         {[...Array(Math.floor(Offer?.rating || 0))].map((_, i) => (
     //                                             <IoStar key={i} />
     //                                         ))}
     //                                         {Offer?.rating || 0 % 1 >= 0.5 && <IoStarHalf />}
     //                                         {[...Array(5 - Math.ceil(Offer?.rating || 0))].map((_, i) => (
     //                                             <IoStarOutline key={i} />
     //                                         ))}
     //                                     </div>
     //                                     <span>({Offer?.rating || 0} Reviews)</span>
     //                                 </div>
     //                                 <span>•</span>
     //                                 <span>{Offer?.address || 'Location not available'}</span>
     //                             </div>
     //                         </div>
     //                     </div>
     //                 </div>
     //             </div>
     //     );
     // };
     // Modify the main content rendering

     const LoadingSkeleton = () => (
          <div className="min-h-screen bg-white animate-pulse">
               {/* Header Skeleton */}
               {/* <div className="bg-gray-100 py-4">
            <div className="container mx-auto px-4">
                <div className="h-8 bg-gray-200 rounded w-48"></div>
            </div>
        </div> */}

               {/* Main Content */}
               <div className="container mx-auto px-4 py-8">
                    {/* Title and Breadcrumb Skeleton */}
                    <div className="mb-8">
                         <div className="h-8 bg-gray-200 rounded w-64 mb-4"></div>
                         <div className="h-4 bg-gray-200 rounded w-96"></div>
                    </div>

                    {/* Content Grid */}
                    <div className="flex flex-col md:flex-row gap-8">
                         {/* Sidebar Skeleton */}
                         <div className="md:w-1/4 lg:w-1/5 space-y-6">
                              {/* Categories Section */}
                              <div className="bg-white p-6 rounded-lg border">
                                   <div className="h-6 bg-gray-200 rounded w-24 mb-6"></div>
                                   <div className="space-y-4">
                                        {[1, 2, 3, 4, 5].map((item) => (
                                             <div key={item} className="h-8 bg-gray-200 rounded"></div>
                                        ))}
                                   </div>
                              </div>

                              {/* Brands Section */}
                              <div className="bg-white p-6 rounded-lg border">
                                   <div className="h-6 bg-gray-200 rounded w-20 mb-6"></div>
                                   <div className="space-y-4">
                                        {[1, 2, 3, 4, 5].map((item) => (
                                             <div key={item} className="h-8 bg-gray-200 rounded"></div>
                                        ))}
                                   </div>
                              </div>

                              {/* Price Filter Section */}
                              <div className="bg-white p-6 rounded-lg border">
                                   <div className="h-6 bg-gray-200 rounded w-24 mb-6"></div>
                                   <div className="space-y-4">
                                        <div className="h-4 bg-gray-200 rounded"></div>
                                        <div className="h-8 bg-gray-200 rounded"></div>
                                   </div>
                              </div>
                         </div>

                         {/* Product Grid Skeleton */}
                         <div className="md:w-3/4 lg:w-4/5">
                              {/* Filters and Sort Bar */}
                              <div className="bg-white p-4 rounded-lg border mb-6 flex justify-between items-center">
                                   <div className="h-8 bg-gray-200 rounded w-48"></div>
                                   <div className="h-8 bg-gray-200 rounded w-32"></div>
                              </div>

                              {/* Products Grid */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                   {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((item) => (
                                        <div key={item} className="bg-white rounded-lg border p-4">
                                             <div className="aspect-square bg-gray-200 rounded-lg mb-4"></div>
                                             <div className="space-y-3">
                                                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                                  <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                                             </div>
                                        </div>
                                   ))}
                              </div>

                              {/* Pagination Skeleton */}
                              <div className="mt-8 flex justify-center items-center gap-4">
                                   <div className="h-10 bg-gray-200 rounded w-24"></div>
                                   <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map((item) => (
                                             <div key={item} className="h-10 w-10 bg-gray-200 rounded"></div>
                                        ))}
                                   </div>
                                   <div className="h-10 bg-gray-200 rounded w-24"></div>
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
     const renderMainContent = () => {
          if (!isClient) return null;
          return (
               <div className="max-w-[98%] mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row gap-6">
                         {/* Sidebar */}
                         <div className="md:w-1/4 lg:w-1/5">
                              {/* Categories */}
                              <div className="bg-white p-4 rounded-lg border mb-4">
                                   <h2 className="text-lg font-semibold mb-4">Categories</h2>
                                   <div className="space-y-2">
                                        <button
                                             onClick={() => handleCategoryClick(null)}
                                             className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${!categoryId ? 'text-blue-600 font-medium' : 'text-gray-700'
                                                  }`}
                                        >
                                             All Categories
                                        </button>
                                        {categories.map((cat: any, index: number) => (
                                             <div key={index} className="space-y-1">
                                                  <button
                                                       onClick={() => handleCategoryClick(cat.id)}
                                                       className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${categoryId === cat.id ? 'text-blue-600 font-medium' : 'text-gray-700'
                                                            }`}
                                                  >
                                                       {cat.name}
                                                  </button>
                                             </div>
                                        ))}
                                   </div>
                              </div>

                              {/* Brands */}
                              <div className="bg-white p-4 rounded-lg border mb-4">
                                   <h2 className="text-lg font-semibold mb-4">Brand</h2>
                                   <div className="space-y-2">
                                        <button
                                             onClick={() => handleBrandClick(null)}
                                             className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${!brandId ? 'text-blue-600 font-medium' : 'text-gray-700'
                                                  }`}
                                        >
                                             All Brand
                                        </button>
                                        {brands.map((bnd: any, index: number) => (
                                             <div key={index} className="space-y-1">
                                                  <button
                                                       onClick={() => handleBrandClick(bnd?.id)}
                                                       className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${brandId === bnd?.id ? 'text-blue-600 font-medium' : 'text-gray-700'
                                                            }`}
                                                  >
                                                       {bnd?.name}
                                                  </button>
                                             </div>
                                        ))}
                                   </div>
                              </div>
                         </div>

                         {/* Product Grid */}
                         <div className="md:w-3/4 lg:w-4/5">
                              {loading ? (
                                   <div className="grid mt-10 md:mt-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mx-auto">
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                                             <div key={item} className="animate-pulse">
                                                  <div className="bg-gray-200 h-64 rounded-lg"></div>
                                             </div>
                                        ))}
                                   </div>
                              ) : !getFilteredProducts().length ? (
                                   <div className="text-center py-10">
                                        <p className="text-gray-500">No products found</p>
                                   </div>
                              ) : (
                                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                        {getFilteredProducts().map((product: Product, index: number) => (
                                             <Card item={product}  key={index} />
                                        ))}
                                   </div>
                              )}
                         </div>
                    </div>
               </div>
          );
     };

     // useEffect(() => {
     //     setTimeout(() => {
     //     if (!loading && !offer_product?.length) {
     //         toast.error('Offer Product not found');
     //     }
     //     }, 5000);
     // }, [loading, offer_product]);


     if (loading) {
          return <LoadingSkeleton />;
     }

     if (!offer_product?.length) {
          return (
               <div className="min-h-screen flex items-center justify-center bg-white">
                    <p className="text-gray-500 text-lg font-semibold">
                         This offer is not available.
                    </p>
               </div>
          );
     }

    
     return (
          <div className="min-h-screen bg-white">
              
               {renderMainContent()}

          </div>
     );
};

const OfferProduct = () => {
     return (
          <Suspense fallback={<LoadingSkeleton />}>
               <OfferProductContent />
          </Suspense>
     );
};

export default OfferProduct;