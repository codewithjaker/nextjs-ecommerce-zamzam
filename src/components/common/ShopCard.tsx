import Link from "next/link";
import Image from "next/image";
import { Shop } from "@/types/home";
import { FaClock, FaTags, FaStore, FaBox } from "react-icons/fa";
import { MdOutlineLocalShipping } from "react-icons/md";
import { AiOutlineCheckCircle, AiOutlineCloseCircle } from "react-icons/ai";

interface ShopCardProps {
     shop: Shop;
     showVisitButton?: boolean;
}

const ShopCard = ({ shop, showVisitButton = true }: ShopCardProps) => {
     return (
          <div className="w-full bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-all flex flex-col h-full">
               {/* Logo & Badge */}
               <div className="h-36 flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50 relative">
                    <Image
                         src={`${process.env.NEXT_PUBLIC_IMAGE_PATH}${shop.light_logo}`}
                         alt={shop.site_name || "Shop logo"}
                         width={120}
                         height={120}
                         className="object-contain max-h-24 drop-shadow-sm"
                    />

                    {shop.filter_type && (
                         <span className="absolute top-3 right-3 flex items-center gap-1 bg-yellow-600 text-white text-xs px-3 py-1 rounded-full font-medium shadow-md">
                              <MdOutlineLocalShipping className="text-sm" />
                              {shop.filter_type}
                         </span>
                    )}
               </div>

               <div className="p-5 flex-grow flex flex-col">
                    {/* Shop Name & Status */}
                    <div className="flex justify-between items-center mb-3">
                         <h3 className="text-lg font-bold text-gray-900 line-clamp-1 flex items-center gap-1">
                              <FaStore className="text-yellow-600" />
                              {shop.site_name}
                         </h3>

                         {shop.isClosed ? (
                              <span className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-red-100 text-red-600">
                                   <AiOutlineCloseCircle className="text-sm" />
                                   Closed
                              </span>
                         ) : (
                              <span className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-green-100 text-green-600">
                                   <AiOutlineCheckCircle className="text-sm" />
                                   Open
                              </span>
                         )}
                    </div>

                    {/* Categories */}
                    {shop.categories && shop.categories.length > 0 && (
                         <p className="text-sm text-gray-500 mb-3 line-clamp-1">
                              {shop.categories.map((c) => c.name).join(" • ")}
                         </p>
                    )}

                    {/* Info Badges */}
                    <div className="grid grid-cols-2 gap-3 text-sm text-gray-700 mb-4">
                         {/* Estimate Time */}
                         <div className="flex items-center gap-2">
                              <FaClock className="text-yellow-600" />
                              <span>{shop.estimate_time || "N/A"}</span>
                         </div>

                         {/* Total Brands */}
                         {shop.brands && shop.brands.length > 0 && (
                              <div className="flex items-center gap-2">
                                   <FaTags className="text-yellow-600" />
                                   <span>{shop.brands.length} Brands</span>
                              </div>
                         )}

                         {/* Items */}
                         {shop.items && shop.items.length > 0 && (
                              <div className="flex items-center gap-2">
                                   <FaBox className="text-yellow-600" />
                                   <span>{shop.items.length} Categories</span>
                              </div>
                         )}
                    </div>

                    {/* Visit Button */}
                    {showVisitButton && (
                         <Link
                              href={`/shop_product?title=${shop?.site_name
                                   ?.toLowerCase()
                                   .replace(/ & |, |\s+/g, "-")}&shopId=${shop?.shop_id}&spId=${shop?.id
                                   }`}
                              className="mt-auto inline-flex items-center justify-center w-full py-2.5 px-4 bg-gradient-to-r from-yellow-600 to-yellow-500 text-white font-medium rounded-lg transition-all shadow hover:shadow-md hover:scale-[1.02] duration-200"
                         >
                              Visit Shop
                         </Link>
                    )}
               </div>
          </div>
     );
};

export default ShopCard;
