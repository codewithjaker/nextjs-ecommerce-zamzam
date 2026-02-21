import { Product } from "@/types/home";
import { GrCart } from "react-icons/gr";
import ProductImage from "./ProductImage";
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice';
import { useState, useEffect } from 'react';
import { RootState } from '@/store/store';

const CardShop = ({ item }: { item: Product }) => {
     const dispatch = useDispatch();
     const cartItems = useSelector((state: RootState) => state.cart.items);
     const cartItem = cartItems.find(i => i.id === item.id);
     const [isInCart, setIsInCart] = useState(!!cartItem);
     const [quantity, setQuantity] = useState(cartItem?.quantity || 1);

     const handleAddToCart = (e: React.MouseEvent) => {
          e.preventDefault();
          e.stopPropagation();
          dispatch(addToCart({ ...item, quantity: 1 }));
          setIsInCart(true);
     };

     const handleUpdateQuantity = (amount: number, e: React.MouseEvent) => {
          e.preventDefault();
          e.stopPropagation();
          const newQuantity = quantity + amount;
          if (newQuantity >= 1) {
               setQuantity(newQuantity);
               dispatch(addToCart({ ...item, quantity: newQuantity }));
          }
     };

     useEffect(() => {
          if (cartItem) {
               setIsInCart(true);
               setQuantity(cartItem.quantity);
          } else {
               setIsInCart(false);
               setQuantity(1);
          }
     }, [cartItem]);

   

     return (
          <div
             
               className="block w-full rounded-xl border  p-4 h-full relative bg-white  transition-all"
          >
               {/* Discount Badge */}
               {item?.product_detail?.discount_price && (
                    <span className="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs px-2.5 py-1 rounded-md z-10 font-medium">
                         {item?.product_detail?.discount_price} {item?.product_detail?.currency_code} off
                    </span>
               )}

               {/* Product Image */}
               <div className="flex justify-center items-center my-3 h-40">
                    <ProductImage
                         product={item.product_images?.[0]?.path || ''}
                         width={160}
                         height={160}
                         className="rounded-xl object-fit-cover max-h-full w-full "
                    />
               </div>

               {/* Brand */}
               <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{item?.brand?.name}</p>

               {/* Product Name */}
               <h3 className="text-base font-semibold text-gray-900 leading-tight mt-1 line-clamp-2 h-12">
                    {item?.name.slice(0, 40)}
               </h3>

               {/* Ratings */}
               <div className="flex items-center gap-1 mt-2">
                    <div className="flex text-amber-400">
                         {[...Array(5)].map((_, i) => (
                              <svg key={i} className={`w-3.5 h-3.5 ${i < (item?.rating || 0) ? 'fill-current' : 'stroke-current fill-transparent'}`} viewBox="0 0 24 24">
                                   <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                              </svg>
                         ))}
                    </div>
                    <span className="text-gray-400 text-xs">({item?.rating || 0})</span>
               </div>

               {/* Seller */}
               <p className="text-xs mt-2 text-gray-500">
                    Sold by <span className="text-emerald-600 font-medium">{item?.shop?.site_name || "unknown"}</span>
               </p>

               {/* Price and Add to Cart */}
               <div className="flex md:flex-row flex-col items-center justify-between mt-4 pt-3 border-t border-gray-100">
                    <div>
                         <h5 className="flex items-center gap-2">
                              <span className="text-gray-900 font-bold text-base">
                                   {item?.product_detail?.sale_price} {item?.product_detail?.currency_code}
                              </span>
                              {item?.product_detail?.discount_price && (
                                   <span className="text-xs line-through text-gray-400">
                                        {item?.product_detail?.regular_price} {item?.product_detail?.currency_code}
                                   </span>
                              )}
                         </h5>
                    </div>

                    {!isInCart ? (
                         <button
                              onClick={handleAddToCart}
                              className="flex justify-center items-center gap-1 w-24 bg-yellow-600 hover:bg-emerald-700 text-white font-medium py-2 px-3 rounded-lg transition text-sm"
                         >
                              <GrCart size={14} className="stroke-white" /> Add
                         </button>
                    ) : (
                         <div className="flex items-center gap-2">
                              <button
                                   onClick={(e) => handleUpdateQuantity(-1, e)}
                                   className="w-7 h-7 flex items-center justify-center rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition"
                              >
                                   −
                              </button>
                              <span className="font-medium text-sm w-5 text-center">{quantity}</span>
                              <button
                                   onClick={(e) => handleUpdateQuantity(1, e)}
                                   className="w-7 h-7 flex items-center justify-center rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition"
                              >
                                   +
                              </button>
                         </div>
                    )}
               </div>
          </div>
     );
};

export default CardShop;