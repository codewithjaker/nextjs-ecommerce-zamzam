"use client";
import { Skeleton } from "@/components/ui/skeleton";

const SkeletonLoader = () => {
     return (
          <div className="space-y-1 border border-[#a9ddc6] rounded-xl h-[450px] overflow-y-auto">
               {Array.from({ length: 5 }).map((_, index) => (
                    <div key={index} className="category-font">
                         <div className="flex items-center justify-between w-full text-left py-1.5 px-5 rounded-lg transition-all duration-200">
                              <div className="flex items-center space-x-3">
                                   <Skeleton className="w-20 h-18 md:w-18 bg-gray-200 p-2 rounded-3xl md:rounded-2xl" />
                                   <Skeleton className="h-4 w-32 bg-gray-200" />
                              </div>
                              <Skeleton className="h-4 w-4 bg-gray-200 rounded-full" />
                         </div>

                         {/* Subcategory Skeleton - only show for some items to mimic real behavior */}
                         {index % 2 === 0 && (
                              <div className="pl-24 pr-5 py-2">
                                   {Array.from({ length: 3 }).map((_, subIndex) => (
                                        <div key={subIndex} className="flex items-center space-x-3 mb-2">
                                             <Skeleton className="w-16 h-16 bg-gray-200 rounded-full" />
                                             <Skeleton className="h-3 w-24 bg-gray-200" />
                                        </div>
                                   ))}
                              </div>
                         )}
                    </div>
               ))}
          </div>
     );
};

export default SkeletonLoader;