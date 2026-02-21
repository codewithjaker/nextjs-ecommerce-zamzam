/* eslint-disable @typescript-eslint/ban-ts-comment */
"use client";

import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { RootState } from "@/store/store";
import Card from "./Card";

export default function RecentlyViewed() {
     const viewedItems = useSelector((state: RootState) => state.view_zam_zam?.items_zam_zam);
     const [loading, setLoading] = useState(true);

     useEffect(() => {
          const timer = setTimeout(() => setLoading(false), 800);
          return () => clearTimeout(timer);
     }, [viewedItems]);  


     const validItems = Array.isArray(viewedItems)
          ? viewedItems.filter((item) => item && item.id)
          : [];

     return (
          <section className={`max-w-[98%] mx-auto px-4 py-6 ${validItems.length === 0 && "hidden"}`}>
               <h2 className="text-2xl font-semibold mb-4 text-gray-800">
                    Recently Viewed Products
               </h2>

               {loading ? (
                    // 🔹 Skeleton Loader
                    <div className="flex gap-4 overflow-x-auto pb-4">
                         {[1, 2, 3, 4].map((n) => (
                              <div
                                   key={n}
                                   className="min-w-[180px] sm:min-w-[220px] md:min-w-[240px] bg-white shadow-md rounded-xl border border-gray-100 animate-pulse"
                              >
                                   <div className="w-full h-40 bg-gray-200 rounded-t-xl"></div>
                                   <div className="p-3 space-y-2">
                                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                                        <div className="h-4 bg-gray-200 rounded w-1/3 mt-3"></div>
                                   </div>
                              </div>
                         ))}
                    </div>
               ) : validItems.length > 0 ? (
                    // 🔹 Product Cards
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-6  pb-4">
                         {validItems.slice(0,5).map((product, idx) => (
                              //@ts-ignore
                              <Card item={product} key={product?.id || idx} />
                         ))}
                    </div>
               ) : (
                    // 🔹 No Data Message
                    <p className="text-center text-gray-500">
                         No recently viewed products.
                    </p>
               )}
          </section>
     );
}
