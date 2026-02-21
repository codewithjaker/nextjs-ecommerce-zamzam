'use client';

import Link from 'next/link';
import ProductImage from '@/components/common/ProductImage';
import { Group } from '@/types/home';

interface MobileCategoryListProps {
     categories: Group[];
}

export default function MobileCategoryList({ categories }: MobileCategoryListProps) {
     const categoryList = Array.isArray(categories) ? categories : [];

     return (
          <div className="block md:hidden max-w-[98%] mx-auto py-2">
               {/* Category Grid */}
               <div className="grid grid-cols-5 gap-1 py-1">
                    {categoryList.slice(0, 5).map((category, index) => (
                         <div
                              key={index}
                              className="p-2 text-center transition-transform hover:scale-105"
                         >
                              <Link
                                   href={`/groupProduct?group=${category?.name?.toLowerCase()
                                        .replace(/[^a-z0-9]+/g, '-')
                                        .replace(/^-+|-+$/g, '')
                                        .replace(/-+/g, '-')
                                        .replace(/ & |, |\s+/g, '-')}&gId=${category?.id}`}
                                   className="block"
                              >
                                   <div className="flex items-center justify-center mx-auto w-[60px] h-[60px] overflow-hidden">
                                        <ProductImage
                                             product={category?.image || 'https://i.ibb.co.com/wrL5bDQD/traditional-gulas-dish-arrangement-with-smartphone-1.jpg'}
                                             width={100}
                                             height={100}
                                             className="w-full h-full object-contain border-gray-200 bg-gray-50 rounded-xl p-1 border"
                                        />
                                   </div>
                                   <div className="mt-2 text-[9px] text-black font-medium truncate">
                                        {category.name?.slice(0, 10) || 'Category'}
                                   </div>
                              </Link>
                         </div>
                    ))}
               </div>

              
              
          </div>
     );
}
