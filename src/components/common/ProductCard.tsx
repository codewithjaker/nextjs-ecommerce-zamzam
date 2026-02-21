// "use client"
// import Link from 'next/link';
// import ProductImage from './ProductImage';
// import { Product } from '@/types/home';
// import { useDispatch, useSelector } from 'react-redux';
// import { addToCart } from '@/store/slices/cartSlice';
// import { useState, useEffect } from 'react';
// import { RootState } from '@/store/store';

// interface ProductCardProps {
//      product: Product;
//      is_view: boolean | null;
// }

// export default function ProductCard({ product, is_view = true }: ProductCardProps) {
//      const dispatch = useDispatch();
//      const cartItems = useSelector((state: RootState) => state.cart.items);
//      const cartItem = cartItems.find(item => item.id === product.id);
//      const [isInCart, setIsInCart] = useState(!!cartItem);
//      const [quantity, setQuantity] = useState(cartItem?.quantity || 1);

//      const handleAddToCart = (e: React.MouseEvent) => {
//           e.preventDefault();
//           dispatch(addToCart({ ...product, quantity: 1 }));
//           setIsInCart(true);
//      };

//      const handleUpdateQuantity = (amount: number, e: React.MouseEvent) => {
//           e.preventDefault();
//           const newQuantity = quantity + amount;
//           if (newQuantity >= 1) {
//                setQuantity(newQuantity);
//                dispatch(addToCart({ ...product, quantity: newQuantity }));
//           }
//      };

//      useEffect(() => {
//           if (cartItem) {
//                setIsInCart(true);
//                setQuantity(cartItem.quantity);
//           } else {
//                setIsInCart(false);
//                setQuantity(1);
//           }
//      }, [cartItem]);

//      const productSlug = product.name
//           .toLowerCase()
//           .replace(/[^a-z0-9]+/g, '-')
//           .replace(/^-+|-+$/g, '')
//           .replace(/-+/g, '-')
//           .replace(/ & |, |\s+/g, '-');

//      return (
//           <div className="bg-white border rounded-2xl p-3 h-full w-full flex flex-col justify-between">
//                {/* Top Section: Image + Info */}
//                <div className="flex flex-col flex-grow">
//                     {is_view ? (
//                          <Link
//                               href={`/details?title=${productSlug}&pId=${product.id}&slug=${product?.product_detail?.slug}`}
//                               className="flex flex-col gap-2"
//                          >
//                               <div className="relative w-full">
//                                    <ProductImage
//                                         product={product.product_images?.[0]?.path || ''}
//                                         width={280}
//                                         height={150}
//                                         className="rounded-xl w-full h-[150px] object-cover"
//                                    />
//                                    <div className="absolute top-2 right-2 flex flex-col gap-1">
//                                         {product?.discount && (
//                                              <span className="px-2 py-1 text-xs font-semibold bg-red-600 text-white rounded-xl">
//                                                   {product.discount}% OFF
//                                              </span>
//                                         )}
//                                         {product?.is_new && (
//                                              <span className="px-2 py-1 text-xs font-semibold bg-green-500 text-white rounded-xl">
//                                                   NEW
//                                              </span>
//                                         )}
//                                    </div>
//                               </div>
//                               <div className="pt-3">
//                                    <h5 className="flex items-center gap-2">
//                                         <span className="text-red-600 font-bold text-xl">
//                                              {product?.product_detail?.sale_price} {product?.product_detail?.currency_code}
//                                         </span>
//                                         {product?.product_detail?.discount_price && (
//                                              <span className="text-xs line-through text-gray-400">
//                                                   {product?.product_detail?.regular_price} {product?.product_detail?.currency_code}
//                                              </span>
//                                         )}
//                                    </h5>
//                                    <h6 className="text-black overflow-hidden font-medium mt-1">
//                                         {product.name.slice(0, 50)}
//                                    </h6>
//                               </div>
//                          </Link>
//                     ) : (
//                          <div>
//                               {/* Same UI without Link if is_view is false */}
//                          </div>
//                     )}
//                </div>

//                {/* Bottom Section: Button or Quantity Control */}
//                <div className="mt-3">
//                     {!isInCart ? (
//                          <button
//                               onClick={handleAddToCart}
//                               className="px-3 py-2 rounded-xl bg-gray-200 w-full hover:bg-gray-300 transition-colors"
//                          >
//                               Add to Cart
//                          </button>
//                     ) : (
//                          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-gray-100">
//                               <button
//                                    onClick={(e) => handleUpdateQuantity(-1, e)}
//                                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-white hover:bg-gray-200 transition-colors"
//                               >
//                                    −
//                               </button>
//                               <span className="font-medium">{quantity}</span>
//                               <button
//                                    onClick={(e) => handleUpdateQuantity(1, e)}
//                                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-white hover:bg-gray-200 transition-colors"
//                               >
//                                    +
//                               </button>
//                          </div>
//                     )}
//                </div>
//           </div>
//      );
// }
