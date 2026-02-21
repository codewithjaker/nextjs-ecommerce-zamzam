/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { FaTimes } from 'react-icons/fa';
import { Category } from "@/types/home";
import ProductImage from "../common/ProductImage";
export function GrocerySection({ categories, onCategorySelect, selectedCategory }: {
     categories: Category[],
     onCategorySelect: (category: string | null) => void,
     selectedCategory: string | null
}) {
     // const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
     if (!categories) return null;
     const handleCategoryClick = (categoryName: string) => {
          onCategorySelect(categoryName);
          if (selectedCategory === categoryName) {
               // setSelectedCategory(null);
               onCategorySelect(null);
          } else {
               // setSelectedCategory(categoryName);
               onCategorySelect(categoryName);
          }
     };

    
     return (
          <div className="relative  rounded-lg py-4 col-12">
               <Carousel
                    opts={{
                         align: "start",
                         loop: true,
                    }}
                    className="px-4"
               >
                    <CarouselContent className="-ml-2 md:-ml-3">
                         {categories?.map((cat, index) => (
                              <CarouselItem
                                   key={index}
                                   className="pl-2 md:pl-3 basis-1/2 md:basis-1/4 lg:basis-[10%] lg:w-[calc(100%/10)]"
                              >
                                   <div
                                        className={`group cursor-pointer relative ${selectedCategory === cat.name ? 'rounded-full' : ''}`}
                                        // @ts-ignore
                                        onClick={() => handleCategoryClick(cat?.name)}
                                   >
                                        <div className="relative duration-300">
                                             <div className="relative h-24 w-24 mx-auto rounded-full overflow-hidden">
                                                  <ProductImage
                                                       product={cat?.image || ''}
                                                       width={200}
                                                       height={200}
                                                       className="object-cover transform group-hover:scale-105 transition-transform duration-300"
                                                  />
                                                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                             </div>
                                             {selectedCategory === cat.name && (
                                                  <div className="absolute top-0 right-1 bg-red-500 rounded-full p-1 cursor-pointer">
                                                       <FaTimes className="w-3 h-3 text-white" />
                                                  </div>
                                             )}
                                             <div className="p-2 text-center">
                                                  <h3 className="font-medium text-sm text-gray-800 truncate">
                                                       {cat.name}
                                                  </h3>
                                             </div>
                                        </div>
                                   </div>
                              </CarouselItem>
                         ))}
                    </CarouselContent>

                    <CarouselPrevious className="absolute -left-3 top-1/2 -translate-y-1/2 bg-white shadow-md w-10 h-10 hover:bg-gray-50">
                         <FaArrowLeft className="w-3 h-3 text-gray-600" />
                    </CarouselPrevious>
                    <CarouselNext className="absolute -right-3 top-1/2 -translate-y-1/2 bg-white shadow-md w-10 h-10 hover:bg-gray-50">
                         <FaArrowRight className="w-3 h-3 text-gray-600" />
                    </CarouselNext>
               </Carousel>
          </div>
     );
}
