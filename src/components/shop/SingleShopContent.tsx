/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import ShopMeta from './ShopMeta';
import { useEffect, useState } from "react";
import { FaChevronDown, FaChevronUp, FaSearch } from "react-icons/fa";
import { useInView } from 'react-intersection-observer';
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { singleShop } from '@/store/slices/shopSlice';
import { fetchProducts } from '@/store/slices/homeSlice';
import formatTime from '@/lib/TimeFormate';
import ProductModal from '@/components/common/ProductModal';
// import ProductCardHorizontal from '@/components/common/ProductCardHorizontal';
import { Product } from '@/types/home';
import CardShop from '../common/CardShop';

const SingleShop = ({ id }: { id: string }) => {
     const [showDescription, setShowDescription] = useState(false);
     const dispatch = useDispatch<AppDispatch>();
     const locationState = useSelector((state: RootState) => state.location);
     const { shop, loading } = useSelector((state: RootState) => state.shop);
     const { products, loading: productsLoading } = useSelector((state: RootState) => state.data);
     const [page, setPage] = useState(1);
     const [hasMore, setHasMore] = useState(true);
     const [allProducts, setAllProducts] = useState([]);
     const [selectedItem, setSelectedItem] = useState(null);
     const [quantity, setQuantity] = useState(1);
     const [searchQuery, setSearchQuery] = useState('');
     const [filteredProducts, setFilteredProducts] = useState([]);



     const getQueryParams = () => {
          return {
               shop_id: id,
               country: null,
               page: page,
               category_id: null,
               brand_id: null,
               per_page: 10,
               parent_id: null,
          };
     };

     useEffect(() => {
          if (allProducts?.length) {
               const filtered = allProducts.filter(product =>
                    // @ts-ignore
                    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    // @ts-ignore
                    product?.meta_description?.toLowerCase().includes(searchQuery.toLowerCase())
               );
               setFilteredProducts(filtered);
          }
     }, [searchQuery, allProducts]);

     const handleProductClick = (product: Product, e: React.MouseEvent) => {
          e.preventDefault();
          e.stopPropagation();
          // @ts-ignore
          setSelectedItem(product);
          setQuantity(1);
     };

     const { ref, inView } = useInView({
          threshold: 0,
     });

     useEffect(() => {
          dispatch(singleShop({
               shop_id: id.toString(),
               lat: locationState?.lat,
               lng: locationState?.lng
          }));
     }, [id, locationState]);

     useEffect(() => {
          dispatch(fetchProducts(getQueryParams()));
     }, [locationState?.country]);

     useEffect(() => {
          if (inView && hasMore && !productsLoading) {
               loadMore();
          }
     }, [inView]);

     useEffect(() => {
          // @ts-ignore
          if (products?.data) {
               if (page === 1) {
                    // @ts-ignore
                    setAllProducts(products.data);
               } else {
                    // @ts-ignore
                    setAllProducts(prev => [...prev, ...products.data]);
               }
               // @ts-ignore
               setHasMore(page < products?.last_page);
          }
     }, [products]);


     const loadMore = useCallback(() => {
          const nextPage = page + 1;
          setPage(nextPage);
          dispatch(fetchProducts(getQueryParams()));
     }, [page, shop?.shop_id, locationState?.country]);

     const ProductsSkeleton = () => (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="bg-gray-100 h-64 rounded-lg"></div>
               ))}
          </div>
     );

     const ShopHeaderSkeleton = () => (
          <>
               <div className="flex flex-col md:flex-row justify-between items-start md:items-center mx-4 md:mx-8">
                    <div className="w-full md:w-2/3">
                         <div className="h-4 bg-gray-100 rounded w-48 mb-4"></div>
                         <div className="h-8 bg-gray-100 rounded w-64"></div>
                    </div>
                    <div className="w-full md:w-1/3 mt-4 md:mt-0">
                         <div className="w-full h-[200px] md:h-[300px] bg-gray-100 rounded"></div>
                    </div>
               </div>

               <div className="mx-4 md:mx-8 mt-6">
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                         {[1, 2, 3, 4, 5].map((item) => (
                              <div key={item} className="border-r-2 pr-4">
                                   <div className="h-4 bg-gray-100 rounded w-20 mb-2"></div>
                                   <div className="h-6 bg-gray-100 rounded w-24"></div>
                              </div>
                         ))}
                    </div>
                    <div className="mt-4">
                         <div className="h-10 bg-gray-100 rounded w-64 mx-auto"></div>
                    </div>
               </div>

               <div className="mx-4 md:mx-8 mt-6">
                    <div className="h-24 bg-gray-100 rounded-xl"></div>
               </div>
          </>
     );



     return (
          <>
               {selectedItem && (
                    <ProductModal
                         selectedItem={selectedItem}
                         quantity={quantity}
                         setQuantity={setQuantity}
                         setSelectedItem={setSelectedItem as React.Dispatch<React.SetStateAction<any>>}
                    />
               )}
               <ShopMeta shop={shop} />
               <div className="bg-white">
                    {loading ? (
                         <ShopHeaderSkeleton />
                    ) : (
                         <>
                              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mx-4 md:mx-8">
                                   <div className="w-full">
                                        <h1 className="text-sm md:text-base text-gray-600 pt-2">
                                             Home Page &gt; Shop &gt; <span className="text-gray-400">Shop Product</span>
                                        </h1>
                                        <h4 className="text-2xl md:text-4xl py-4 font-bold">{shop?.site_name}</h4>
                                   </div>
                              </div>

                              <div className="mx-4 my-4 md:mx-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 md:gap-6">
                                   <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 w-full lg:w-auto">
                                        <div className="border-r-2 pr-3">
                                                  <h5 className="text-[18px] font-medium">Delivery time</h5>
                                             <h4 className="font-bold text-base">{shop?.estimate_time}</h4>
                                        </div>
                                        <div className="border-r-2 pr-3">
                                                  <h5 className="text-[18px] font-medium">Rating</h5>
                                             <h4 className="font-bold text-base">{shop?.rating}</h4>
                                        </div>
                                        <div className="border-r-2 pr-3">
                                                  <h5 className="text-[18px] font-medium">Price range</h5>
                                             <h4 className="font-bold text-base">{shop?.symbol}</h4>
                                        </div>
                                        <div className="border-r-2 pr-3">
                                                  <h5 className="text-[18px] font-medium">Working hours</h5>
                                             <h4 className="font-bold text-sm">
                                                  <span className="text-green-600">Open</span> Until {formatTime(shop?.end_time)}
                                             </h4>
                                        </div>

                                        <div
                                             className="flex items-center justify-center cursor-pointer bg-gray-100 gap-2 py-1 px-2 rounded-2xl"
                                             onClick={() => setShowDescription(!showDescription)}
                                        >
                                                  <h5 className="text-[18px] font-medium">Show {showDescription ? "Less" : "More"}</h5>
                                             {showDescription ? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
                                        </div>
                                   </div>

                                   <div className="relative w-full sm:w-80 mt-4 lg:mt-0">
                                        <input
                                             type="text"
                                             value={searchQuery}
                                             onChange={(e) => setSearchQuery(e.target.value)}
                                             placeholder="Search in Shop Name"
                                             className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-3xl focus:outline-none focus:ring-2 focus:ring-gray-300 border border-gray-200"
                                        />
                                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                   </div>
                              </div>

                              {showDescription && (
                                   <div className="text-black bg-gray-50 p-4 my-5 mx-4 md:mx-8 rounded-xl border border-gray-200">
                                             <p className="text-sm text-[18px] font-medium">
                                             Discover the rich flavors of Lebanon at Jabal Lebnan, where every dish tells a story.
                                             This exceptional Jabal Lebanon restaurant offers a delightful menu filled with authentic
                                             Lebanese cuisine, from savory appetizers to mouthwatering main courses. With outstanding
                                             Jabal Lebnan restaurant reviews, you can trust that your dining experience will be unforgettable.
                                             Whether you&apos;re craving a hearty meal or a light snack, Jabal Lebnan has something for everyone.
                                        </p>
                                   </div>
                              )}
                         </>
                    )}

                    <div className="mx-4  md:mx-8 my-10 flex flex-wrap gap-2 md:gap-3 overflow-x-auto pb-2 scrollbar-hide">
                         <button onClick={() => setSearchQuery('')} className={`px-3 cursor-pointer ${searchQuery === '' && "bg-black text-white"}   rounded-2xl py-1 md:py-2  text-sm md:text-base`}>ALL</button>
                         {/* <button onClick={() => setSearchQuery('chicken')} className={`px-3 cursor-pointer ${searchQuery === 'chicken' && "bg-black text-white"}   rounded-2xl py-1 md:py-2  text-sm md:text-base`}>Chicken</button>
                         <button onClick={() => setSearchQuery('Grilled')} className={`px-3 cursor-pointer ${searchQuery === 'Grilled' && "bg-black text-white"}   rounded-2xl py-1 md:py-2  text-sm md:text-base`}>Grilled</button>
                         <button onClick={() => setSearchQuery('sea food')} className={`px-3 cursor-pointer ${searchQuery === 'sea food' && "bg-black text-white"}   rounded-2xl py-1 md:py-2  text-sm md:text-base`}>sea food</button>
                         <button onClick={() => setSearchQuery('Sandwich')} className={`px-3 cursor-pointer ${searchQuery === 'Sandwich' && "bg-black text-white"}   rounded-2xl py-1 md:py-2  text-sm md:text-base`}>Sandwich</button>
                         <button onClick={() => setSearchQuery('Burger')} className={`px-3 cursor-pointer ${searchQuery === 'Burger' && "bg-black text-white"}   rounded-2xl py-1 md:py-2  text-sm md:text-base`}>Burger</button> */}

                         
                    </div>

                    <div className="mx-4 md:mx-8 my-3">
                         {/* <h4 className="font-bold text-gray-900 text-xl md:text-2xl">
                              {searchQuery === '' ? "All" : searchQuery}
                         </h4> */}

                         {/* Skeleton loading */}
                         {productsLoading ? (
                              <ProductsSkeleton />
                         ) : (
                              <>
                                   {(searchQuery ? filteredProducts : allProducts).length > 0 ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
                                             {(searchQuery ? filteredProducts : allProducts).map((item, index) => (
                                                  <div
                                                       key={index}
                                                       onClick={(e) => handleProductClick(item, e)}
                                                       className="cursor-pointer"
                                                  >
                                                       <CardShop item={item} />
                                                  </div>
                                             ))}

                                             {/* Infinite scroll loader */}
                                             <div ref={ref} className="col-span-full flex justify-center py-4">
                                                  {productsLoading && (
                                                       <div className="rounded-full h-8 w-8 border-b-2 border-gray-300 animate-spin"></div>
                                                  )}
                                             </div>
                                        </div>
                                   ) : (
                                        <p className="text-gray-500 mt-4">No products found.</p>
                                   )}
                              </>
                         )}
                    </div>

               </div>
          </>
     );
};

export default SingleShop;