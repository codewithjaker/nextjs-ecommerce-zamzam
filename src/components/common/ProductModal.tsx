"use client"
import { Product } from "@/types/home";
import { ModalProduct } from "@/types/modalProduct";
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { useState } from 'react';
import { addToCart } from '@/store/slices/cartSlice';
import { FaMinus, FaPlus, FaTimes, FaInfoCircle } from "react-icons/fa";
import ProductImage from "./ProductImage";

const ProductModal = ({
     selectedItem,
     quantity,
     setQuantity,
     setSelectedItem
}: {
     selectedItem: Product,
     quantity: number,
     setQuantity: React.Dispatch<React.SetStateAction<number>>,
     setSelectedItem: React.Dispatch<React.SetStateAction<ModalProduct | null>>
}) => {
     const dispatch = useDispatch();
     const [specialRequest, setSpecialRequest] = useState('');
     const { items } = useSelector((state: RootState) => state.cart);

     const handleAddToCart = () => {
          const existingItem = items.find(item => item.id === selectedItem.id);
          const newQuantity = existingItem ? existingItem.quantity + quantity : quantity;

          const cartItem = {
               ...selectedItem,
               quantity: newQuantity,
               special_request: specialRequest,
               total_price: (selectedItem?.sale_price || 0) * newQuantity
          };

          dispatch(addToCart(cartItem));
          setSelectedItem(null);
     };

     const handleCloseModal = () => {
          setSelectedItem(null);
     };

     return (
          <div
               onClick={handleCloseModal}
               className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-[9999] transition-opacity duration-300"
          >
               <div
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white w-[90%] md:w-full md:max-w-2xl rounded-xl shadow-2xl overflow-hidden relative"
               >
                    {/* Close Button */}
                    <button
                         className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-gray-100 rounded-full p-2 shadow-md transition-all"
                         onClick={handleCloseModal}
                    >
                         <FaTimes className="text-gray-600" />
                    </button>

                    {/* Product Image */}
                    <div className="relative h-48 md:h-56 w-full overflow-hidden">
                         <ProductImage
                              product={selectedItem?.product_images?.[0]?.path || ""}
                              width={600}
                              height={600}
                              className="w-full h-full object-fit-cover"
                         />
                         {selectedItem?.discount && (
                              <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                                   {selectedItem.discount}% OFF
                              </div>
                         )}
                    </div>

                    {/* Product Content */}
                    <div className="p-5 md:p-6">
                         {/* Title & Description */}
                         <div className="mb-4">
                              <h2 className="text-xl md:text-2xl font-bold text-gray-900">{selectedItem?.name}</h2>
                              <p className="text-gray-600 mt-1">{selectedItem?.meta_description}</p>
                         </div>

                         {/* Special Request */}
                         <div className="mb-6">
                              <div className="flex items-center justify-between mb-1">
                                   <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                                        Special Instructions
                                        <FaInfoCircle className="text-gray-400 text-xs" />
                                   </label>
                                   <span className="text-xs text-gray-400">{specialRequest.length}/200</span>
                              </div>
                              <textarea
                                   className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                                   placeholder="E.g. No onions, extra spicy, etc."
                                   rows={3}
                                   maxLength={200}
                                   value={specialRequest}
                                   onChange={(e) => setSpecialRequest(e.target.value)}
                              />
                         </div>

                         {/* Quantity & Add to Cart */}
                         <div className="flex items-center justify-between gap-4">
                              {/* Quantity Selector */}
                              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                                   <button
                                        className="px-3 py-2 bg-gray-100 hover:bg-gray-200 transition-colors text-gray-600"
                                        onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                                   >
                                        <FaMinus size={14} />
                                   </button>
                                   <span className="px-4 text-lg font-medium text-gray-900">{quantity}</span>
                                   <button
                                        className="px-3 py-2 bg-gray-100 hover:bg-gray-200 transition-colors text-gray-600"
                                        onClick={() => setQuantity((prev) => prev + 1)}
                                   >
                                        <FaPlus size={14} />
                                   </button>
                              </div>

                              {/* Add to Cart Button */}
                              <button
                                   onClick={handleAddToCart}
                                   className="flex-1 bg-gradient-to-r from-green-600 to-green-900 cursor-pointer text-white py-3 px-4 rounded-lg font-bold flex items-center justify-between transition-all shadow-md hover:shadow-lg"
                              >
                                   <span>Add to Cart</span>
                                   <span className="ml-2">
                                        {((selectedItem?.sale_price || 0) * quantity).toFixed(2)} {selectedItem.product_detail?.currency_code}
                                   </span>
                              </button>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default ProductModal;