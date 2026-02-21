"use client"
import ShopCard from '@/components/common/ShopCard';
import { fetchShops } from '@/store/slices/homeSlice';
import { AppDispatch, RootState } from '@/store/store';
import { useEffect, useState } from 'react';
import { CiSearch } from 'react-icons/ci';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';

const AllShops = () => {
     const [searchQuery, setSearchQuery] = useState<string>(''); 
     const [currentPage, setCurrentPage] = useState(1);
     const [itemsPerPage] = useState(12);
     const { shops, loadingStates } = useSelector((state: RootState) => state.data);
     const locationState = useSelector((state: RootState) => state.location);
     const dispatch = useDispatch<AppDispatch>();

     useEffect(() => {
          dispatch(fetchShops({
               page: currentPage,
               per_page: itemsPerPage,
               // lat: locationState.lat,
               // lng: locationState.lng,
          }));
     }, [dispatch, currentPage, itemsPerPage, locationState.lat, locationState.lng]);

     const filteredVendors = shops.filter(shop => {
          const matchesSearch =
               shop.site_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
               shop.id.toString().includes(searchQuery);
          return matchesSearch;
     });

     // Calculate total pages
     const totalPages = Math.ceil(filteredVendors.length / itemsPerPage);

     // Get current items
     const indexOfLastItem = currentPage * itemsPerPage;
     const indexOfFirstItem = indexOfLastItem - itemsPerPage;
     const currentItems = filteredVendors.slice(indexOfFirstItem, indexOfLastItem);
  
     const paginate = (pageNumber: number) => setCurrentPage(pageNumber);
     // done : loading working properly shawon bai
     if (loadingStates.shops  ) {
          return (
               <div className="container mx-auto px-4 py-8">
                    <div className="mb-8">
                         <h1 className="text-3xl font-bold text-gray-900 mb-6">Shop List</h1>
                         <div className="flex flex-col md:flex-row gap-4 mb-6">
                              <div className="relative flex-grow">
                                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <CiSearch className="h-5 w-5 text-gray-400" />
                                   </div>
                                   <input
                                        type="text"
                                        className="block w-1/2 pl-10 pr-3 py-2.5 border border-yellow-300 rounded-lg bg-white shadow-sm focus:outline-none"
                                        placeholder="Search vendors..."
                                        value="" 
                                        disabled
                                   />
                              </div>
                         </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6">
                         {[...Array(itemsPerPage)].map((_, index) => (
                              <div key={index} className="bg-white rounded-lg shadow-md p-4 animate-pulse">
                                   <div className="h-40 bg-gray-200 rounded-md mb-4"></div>
                                   <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
                                   <div className="h-4 bg-gray-200 rounded mb-2 w-1/2"></div>
                              </div>
                         ))}
                    </div>
               </div>
          );
     }


     console.log(shops,"all shop is here")
   

     return (
          <div className="container mx-auto px-4 py-8">
               <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-6">Shop List</h1>
                    <div className="flex flex-col md:flex-row gap-4 mb-6">
                         <div className="relative flex-grow">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                   <CiSearch className="h-5 w-5 text-gray-400" />
                              </div>
                              <input
                                   type="text"
                                   className="block w-1/2 pl-10 pr-3 py-2.5 border border-yellow-300 rounded-lg bg-white shadow-sm focus:outline-none"
                                   placeholder="Search vendors (by name or ID)..."
                                   value={searchQuery || ''} 
                                   onChange={(e) => setSearchQuery(e.target.value)}
                              />
                         </div>
                    </div>
               </div>

               {currentItems.length > 0 ? (
                    <>
                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6">
                              {currentItems.map((vendor) => (
                                   <ShopCard key={vendor.id} shop={vendor} />
                              ))}
                         </div>
                         <div className="flex justify-center mt-10">
                              <nav className="flex items-center gap-1">
                                   <button
                                        onClick={() => paginate(currentPage > 1 ? currentPage - 1 : 1)}
                                        disabled={currentPage === 1}
                                        className="px-3 py-1 rounded-md border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                   >
                                        &laquo; Prev
                                   </button>
                                   {[...Array(totalPages)].map((_, index) => (
                                        <button
                                             key={index}
                                             onClick={() => paginate(index + 1)}
                                             className={`px-3 py-1 rounded-md border ${currentPage === index + 1 ? 'bg-yellow-600 text-white ' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                                        >
                                             {index + 1}
                                        </button>
                                   ))}
                                   <button
                                        onClick={() => paginate(currentPage < totalPages ? currentPage + 1 : totalPages)}
                                        disabled={currentPage === totalPages}
                                        className="px-3 py-1 rounded-md border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                   >
                                        Next &raquo;
                                   </button>
                              </nav>
                         </div>
                    </>
               ) : (
                    <div className="text-center py-12">
                         <div className="text-gray-400 mb-4">
                              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                         </div>
                         <h3 className="text-lg font-medium text-gray-900">No shops found</h3>
                         <p className="mt-1 text-sm text-gray-500">
                              Try adjusting your search or filter to find what you&apos;re looking for.
                         </p>
                    </div>
               )}
          </div>
     );
};

export default AllShops;