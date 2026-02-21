import { Shop } from '@/types/home';
import Link from 'next/link';
import ProductImage from '../common/ProductImage';
import { StarIcon } from 'lucide-react';





const VendorsList = ({ shops }: { shops: Shop[] }) => {

     console.log(shops,"this is a shops")
 

     return (
          <div className=" max-w-[98%] mx-auto  py-8">
              

               <div className='flex justify-between my-5 '>
                    <h1 className='text-3xl font-extrabold py-3'>Shops</h1>
                    <Link
                         href={`/allShop`}
                         className="mt-auto inline-flex items-center justify-center  py-2.5 px-4 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-emerald-700 hover:to-teal-600 text-white font-medium rounded-lg transition-all shadow-sm hover:shadow-md"
                    >
                         All Shop
                         <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                         </svg>
                    </Link>
               </div>
               {/* Vendors Grid */}
               {shops.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-4">
                         {shops.slice(0, 4).map((item, idx) => (
                              <Link
                                   key={idx}
                                   href={`/shop/${item?.site_name?.toLowerCase().replace(/ & |, |\s+/g, '-')}/${item.shop_id}`}
                                   className="block h-full border rounded-2xl"
                              >
                                   <div className="bg-white rounded-2xl border border-gray-100 hover:border-gray-200 transition-all duration-200 overflow-hidden group flex flex-col h-full">
                                        {/* Image Section - Fixed aspect ratio */}
                                        <div className="relative aspect-[4/3] overflow-hidden flex-shrink-0">
                                             <ProductImage
                                                  product={item?.banner || ''}
                                                  width={400}
                                                  height={300}
                                                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                             />
                                             <div className="absolute bottom-3 right-3 bg-white text-gray-900 text-xs font-medium px-3 py-1.5 rounded-full shadow-sm backdrop-blur-sm bg-opacity-80">
                                                  ⏱️ {item?.estimate_time}
                                             </div>
                                        </div>

                                        {/* Content Section - Flexible height */}
                                        <div className="p-4 space-y-3 flex-grow flex flex-col">
                                             <div className="flex items-center gap-3">
                                                  <div className="flex-shrink-0">
                                                       <ProductImage
                                                            product={item?.light_logo || ''}
                                                            width={24}
                                                            height={24}
                                                            className="w-6 h-6 object-contain rounded-full border border-gray-100"
                                                       />
                                                  </div>
                                                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                                                       {item?.site_name}
                                                  </h3>
                                             </div>

                                             <div className="flex items-center justify-between mt-auto">
                                                  <div className="flex items-center gap-1.5">
                                                       <div className="flex items-center">
                                                            {[...Array(5)].map((_, i) => (
                                                                 <StarIcon
                                                                      key={i}
                                                                      className={`w-4 h-4 ${i < Math.floor(item?.rating || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                                                                 />
                                                            ))}
                                                       </div>
                                                       <span className="text-sm font-medium text-gray-500">
                                                            {item?.rating?.toFixed(1)}
                                                       </span>
                                                  </div>

                                                  <span className="text-sm font-semibold text-gray-900">
                                                       {item?.price}
                                                  </span>
                                             </div>

                                             {item?.categories?.length > 0 && (
                                                  <div className="flex flex-wrap gap-1.5 pt-2">
                                                       {item.categories.slice(0, 2).map((cat, i) => (
                                                            <span
                                                                 key={i}
                                                                 className="text-xs font-medium px-2 py-1 bg-gray-50 text-gray-600 rounded-full"
                                                            >
                                                                 {cat.name}
                                                            </span>
                                                       ))}
                                                  </div>
                                             )}
                                        </div>
                                   </div>
                              </Link>
                         ))}
                    </div>
               ) : (
                    <div className="text-center py-12">
                         <div className="text-gray-400 mb-4">
                              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                         </div>
                         <h3 className="text-lg font-medium text-black">No shops found</h3>
                         <p className="mt-1 text-sm text-black">
                              Try adjusting your search or filter to find what you&apos;re looking for.
                         </p>
                    </div>
               )}
          </div>
     );
};

export default VendorsList;