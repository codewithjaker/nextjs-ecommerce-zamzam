/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
"use client"

import { fetchOrderReview } from "@/store/slices/authSlice";
import { AppDispatch, RootState } from "@/store/store";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductImage from "@/components/common/ProductImage";
import { useAuth } from "@/context/AuthContext";

export default function MyReviews() {
     const dispatch = useDispatch<AppDispatch>();
     const { user } = useAuth();
     const [selectedPage, setSelectedPage] = useState(1);
     const { reviews, loading } = useSelector((state: RootState) => state.auth);

     useEffect(() => {
          const params = {
               user_id: user?.id || null,
               page: selectedPage.toString(),
               per_page: "4",
          };
          dispatch(fetchOrderReview(params));
     }, [dispatch, user?.id, selectedPage]);

     return (
          <div className="p-6 bg-gradient-to-br from-gray-100 to-gray-200 min-h-screen">
               <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8">
                         My Reviews
                    </h1>

                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transition-all duration-300">
                         {loading ? (
                              <div className="p-10 text-center animate-pulse text-gray-500">
                                   Loading reviews...
                              </div>
                         ) : reviews?.data?.length > 0 ? (
                              <>
                                   {reviews.data.map((review: any, index: number) => (
                                        <div
                                             key={index}
                                             className={`flex flex-col md:flex-row items-start gap-4 p-6 ${index !== reviews.data.length - 1 ? "border-b border-gray-200" : ""
                                                  }`}
                                        >
                                             <div className="w-24 h-24 md:w-28 md:h-28">
                                                  <ProductImage
                                                       product={review.product?.product_images[0]?.path || ""}
                                                       width={112}
                                                       height={112}
                                                       className="rounded-xl object-cover w-full h-full"
                                                  />
                                             </div>

                                             <div className="flex-1">
                                                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-2">
                                                       <h2 className="text-xl font-semibold text-gray-900">
                                                            {review.product?.name}
                                                       </h2>
                                                       <span className="text-sm text-gray-500">
                                                            {new Date(review.created_at).toLocaleDateString()}
                                                       </span>
                                                  </div>

                                                  <div className="flex items-center gap-1 text-yellow-400 mb-2">
                                                       {[...Array(5)].map((_, i) => (
                                                            <span key={i} className="text-xl">
                                                                 {i < review.rating ? "★" : "☆"}
                                                            </span>
                                                       ))}
                                                  </div>

                                                  <p className="text-gray-700 text-sm leading-relaxed">
                                                       {review.comment}
                                                  </p>
                                             </div>
                                        </div>
                                   ))}

                                   {/* Pagination */}
                                   <div className="flex flex-wrap justify-center items-center p-6 gap-2">
                                        <button
                                             className="px-4 py-2 rounded-lg border text-sm bg-white hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                             disabled={selectedPage === 1}
                                             onClick={() => setSelectedPage((prev) => prev - 1)}
                                        >
                                             ⬅ Prev
                                        </button>

                                        {Array.from({ length: reviews?.last_page || 1 }).map((_, index) => {
                                             const pageNumber = index + 1;
                                             const isActive = selectedPage === pageNumber;

                                             if (
                                                  pageNumber <= 3 ||
                                                  pageNumber === reviews?.last_page ||
                                                  Math.abs(pageNumber - selectedPage) <= 1
                                             ) {
                                                  return (
                                                       <button
                                                            key={pageNumber}
                                                            className={`px-4 py-2 rounded-lg text-sm border ${isActive
                                                                 ? "bg-[#00b795] text-white"
                                                                      : "bg-white hover:bg-gray-100"
                                                                 }`}
                                                            onClick={() => setSelectedPage(pageNumber)}
                                                       >
                                                            {pageNumber}
                                                       </button>
                                                  );
                                             }

                                             if (pageNumber === 4 && selectedPage > 5) {
                                                  return (
                                                       <span key={`ellipsis-${pageNumber}`} className="px-2 text-gray-500">
                                                            ...
                                                       </span>
                                                  );
                                             }

                                             return null;
                                        })}

                                        <button
                                             className="px-4 py-2 rounded-lg border text-sm bg-white hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                             disabled={selectedPage === reviews?.last_page}
                                             onClick={() => setSelectedPage((prev) => prev + 1)}
                                        >
                                             Next ➡
                                        </button>
                                   </div>
                              </>
                         ) : (
                              <div className="p-10 text-center text-gray-500">You haven’t left any reviews yet.</div>
                         )}
                    </div>
               </div>
          </div>
     );
}
