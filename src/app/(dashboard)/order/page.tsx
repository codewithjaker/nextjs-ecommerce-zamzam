/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCustomerOrder, storeReview } from "@/store/slices/authSlice";
import ProductImage from "@/components/common/ProductImage";
import { FaStar } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { Orders } from "@/types/auth";
import { AppDispatch } from "@/store/store";
import { useAuth } from "@/context/AuthContext";
import { order_status } from "@/data/HomeData";
import toast from "react-hot-toast";
import { FiShoppingBag, FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";

// Constants
const ORDER_STEPS = [
     'Order Pending',
     'Preparing',
     'Arrive at Shop',
     'Pickup',
     'Out for Delivery',
     'Arrive At Customer',
     'Completed',
     'Cancelled',
];

const STATUS_TO_STEP: Record<string, number> = {
     'order-pending': 0,
     'order-processing': 1,
     'order-preparing': 1,
     'arrive-at-shop': 2,
     'order-ready-for-pickup': 2,
     'order-pickup': 3,
     'order-out-for-delivery': 4,
     'arrive-at-customer': 5,
     'order-completed': 6,
     'order-cancelled': 7,
     'order-refunded': 6,
     'order-failed': 7,
     'order-not-preparing': 1,
     'order-at-local-facility': 4,
};

const STATUS_COLORS: Record<string, string> = {
     'completed': 'bg-green-100 text-green-800 border-green-200',
     'pending': 'bg-yellow-100 text-yellow-800 border-yellow-200',
     'cancelled': 'bg-red-100 text-red-800 border-red-200',
     'processing': 'bg-blue-100 text-blue-800 border-blue-200',
     'shipped': 'bg-purple-100 text-purple-800 border-purple-200',
     'default': 'bg-gray-100 text-gray-800 border-gray-200'
};

// Order Status Component
function OrderStatus({ status }: { status: string }) {
     const statusKey = status.toLowerCase().replace('order-', '');
     const colorClass = STATUS_COLORS[statusKey] || STATUS_COLORS.default;

     return (
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${colorClass}`}>
               {status.replace(/-/g, ' ')}
          </span>
     );
}

// Order Progress Component
function OrderProgress({ order }: { order: Orders }) {
     const currentStep = STATUS_TO_STEP[order.order_status.toLowerCase()] ?? 0;
     const isCancelled = ['order-cancelled', 'order-refunded', 'order-failed'].includes(order.order_status.toLowerCase());
     const isCompleted = ['order-completed'].includes(order.order_status.toLowerCase());

     const filteredSteps = ORDER_STEPS.filter(step => {
          if (isCancelled && step === 'Completed') return false;
          if (isCompleted && step === 'Cancelled') return false;
          return true;
     });

     // FIX 1: Use proper Tailwind classes instead of template literals
     const getProgressColor = (index: number) => {
          if (isCancelled) {
               return index <= currentStep ? 'bg-red-600' : 'bg-red-200';
          }
          return index <= currentStep ? 'bg-green-600' : 'bg-green-200';
     };

     const getBgColor = () => {
          if (isCompleted) return 'bg-green-50';
          if (isCancelled) return 'bg-red-50';
          return 'bg-purple-50';
     };

     const getTextColor = () => {
          return isCancelled ? 'text-red-600' : 'text-gray-600';
     };

     // FIX 2: Add null check for order_products
     const productImage = order.order_products?.[0]?.product?.product_images?.[0]?.path || '';
     const productName = order.order_products?.[0]?.product?.name || `Order #${order.tracking_id}`;

     return (
          <div className="space-y-2">
               {/* Desktop Version */}
               <div className={`hidden md:block rounded-xl p-4 mb-4 ${getBgColor()}`}>
                    <div className="flex items-center gap-3 mb-3">
                         {productImage && (
                              <ProductImage
                                   product={productImage}
                                   width={48}
                                   height={48}
                                   className="rounded-lg flex-shrink-0"
                              />
                         )}
                         <div className="min-w-0">
                              <h3 className="font-bold text-lg truncate">Tran_Id : {order?.tracking_id}</h3>
                              <p className={`text-sm ${getTextColor()}`}>
                                   {order.order_status.replace(/-/g, ' ')}
                              </p>
                         </div>
                    </div>

                    <div className="flex items-center space-x-2">
                         {filteredSteps.map((step, index) => (
                              <div key={step} className="flex-1 min-w-[60px]">
                                   <div className={`h-2 rounded-full ${getProgressColor(index)}`} />
                                   <p className="text-[10px] sm:text-xs text-center mt-1 truncate">
                                        {step}
                                   </p>
                              </div>
                         ))}
                    </div>
               </div>

               {/* Mobile Version */}
               <div className={`md:hidden rounded-lg p-3 ${getBgColor()}`}>
                    <div className="flex items-center gap-3 mb-2">
                         {productImage && (
                              <ProductImage
                                   product={productImage}
                                   width={40}
                                   height={40}
                                   className="rounded-lg flex-shrink-0"
                              />
                         )}
                         <div className="min-w-0">
                              <h3 className="font-bold text-base truncate">
                                   {productName}
                              </h3>
                              <p className="text-xs text-gray-600 truncate">
                                   {order.order_status.replace(/-/g, ' ')}
                              </p>
                         </div>
                    </div>

                    <div className="flex space-x-1">
                         {filteredSteps.map((step, index) => (
                              <div
                                   key={step}
                                   className={`flex-1 h-1 rounded-full ${getProgressColor(index)}`}
                              />
                         ))}
                    </div>
               </div>
          </div>
     );
}

// Review Modal Component
function ReviewModal({
     showModal,
     selectedOrder,
     rating,
     hover,
     reviewComment,
     onClose,
     onRatingChange,
     onHoverChange,
     onCommentChange,
     onSubmit
}: {
     showModal: boolean;
     selectedOrder: any;
     rating: number;
     hover: number;
     reviewComment: string;
     onClose: () => void;
     onRatingChange: (rating: number) => void;
     onHoverChange: (hover: number) => void;
     onCommentChange: (comment: string) => void;
     onSubmit: () => void;
}) {
     if (!showModal) return null;

     return (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
               <div className="bg-white rounded-xl shadow-xl w-full max-w-md transform transition-all">
                    <div className="p-6">
                         <div className="flex justify-between items-center mb-4">
                              <h2 className="text-xl font-bold text-gray-800">Write a Review</h2>
                              <button
                                   onClick={onClose}
                                   className="text-gray-500 hover:text-gray-700 focus:outline-none"
                              >
                                   <FiX className="h-6 w-6" />
                              </button>
                         </div>

                         <div className="mb-6">
                              <p className="text-gray-600 mb-1">Order #{selectedOrder?.txn_id}</p>
                              <p className="text-sm text-gray-500">
                                   {selectedOrder?.order_products?.[0]?.product?.name}
                              </p>
                         </div>

                         <div className="mb-6">
                              <label className="block text-gray-700 mb-2">Your Rating</label>
                              <div className="flex items-center space-x-2">
                                   {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                             key={star}
                                             type="button"
                                             onClick={() => onRatingChange(star)}
                                             onMouseEnter={() => onHoverChange(star)}
                                             onMouseLeave={() => onHoverChange(0)}
                                             className="focus:outline-none"
                                        >
                                             <FaStar
                                                  className={`h-8 w-8 ${star <= (hover || rating)
                                                       ? 'text-yellow-400'
                                                       : 'text-gray-300'
                                                       }`}
                                             />
                                        </button>
                                   ))}
                              </div>
                         </div>

                         <div className="mb-6">
                              <label htmlFor="review" className="block text-gray-700 mb-2">
                                   Your Review
                              </label>
                              <textarea
                                   id="review"
                                   rows={4}
                                   value={reviewComment}
                                   onChange={(e) => onCommentChange(e.target.value)}
                                   placeholder="Share your experience with this product..."
                                   className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                              />
                         </div>

                         <div className="flex justify-end gap-3">
                              <button
                                   onClick={onClose}
                                   className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-300"
                              >
                                   Cancel
                              </button>
                              <button
                                   onClick={onSubmit}
                                   disabled={!rating || !reviewComment}
                                   className={`px-4 py-2 rounded-lg text-white transition-colors duration-300 ${!rating || !reviewComment
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-yellow-600 hover:bg-yellow-700'
                                        }`}
                              >
                                   Submit Review
                              </button>
                         </div>
                    </div>
               </div>
          </div>
     );
}

// Empty State Component
function EmptyOrders({
     hasFilters,
     onResetFilters,
     onNavigateToShop
}: {
     hasFilters: boolean;
     onResetFilters: () => void;
     onNavigateToShop: () => void;
}) {
     return (
          <div className="flex flex-col items-center justify-center py-12 text-center">
               <div className="w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                    <FiShoppingBag className="h-12 w-12 text-pink-500" />
               </div>
               <h3 className="text-lg font-medium text-gray-700 mb-1">
                    {hasFilters ? "No matching orders found" : "No orders yet"}
               </h3>
               <p className="text-gray-500 max-w-md">
                    {hasFilters
                         ? "Try adjusting your search filters"
                         : "You haven't placed any orders yet"}
               </p>
               <div className="mt-4 flex gap-3">
                    {hasFilters ? (
                         <button
                              onClick={onResetFilters}
                              className="px-6 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors duration-300"
                         >
                              Reset Filters
                         </button>
                    ) : (
                         <button
                              onClick={onNavigateToShop}
                              className="px-6 py-2 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600 transition-colors duration-300"
                         >
                              Start Shopping
                         </button>
                    )}
               </div>
          </div>
     );
}

// Pagination Component
function Pagination({
     currentPage,
     totalPages,
     onPageChange
}: {
     currentPage: number;
     totalPages: number;
     onPageChange: (page: number) => void;
}) {
     if (totalPages <= 1) return null;

     const getPageNumbers = () => {
          if (totalPages <= 5) {
               return Array.from({ length: totalPages }, (_, i) => i + 1);
          }

          if (currentPage <= 3) {
               return [1, 2, 3, 4, '...', totalPages];
          }

          if (currentPage >= totalPages - 2) {
               return [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
          }

          return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
     };

     return (
          <div className="flex justify-center mt-8">
               <nav className="inline-flex rounded-md shadow-sm">
                    <button
                         className={`px-3 py-1 md:px-4 md:py-2 rounded-l-lg border border-gray-200 text-sm font-medium ${currentPage === 1
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : 'bg-white text-gray-700 hover:bg-gray-50'
                              }`}
                         disabled={currentPage === 1}
                         onClick={() => onPageChange(currentPage - 1)}
                    >
                         <FiChevronLeft className="inline mr-1" />
                         Previous
                    </button>

                    {getPageNumbers().map((page, index) => (
                         typeof page === 'number' ? (
                              <button
                                   key={page}
                                   className={`px-3 py-1 md:px-4 md:py-2 border-t border-b border-gray-200 text-sm font-medium ${currentPage === page
                                        ? 'bg-yellow-500 text-white border-yellow-500'
                                        : 'bg-white text-gray-700 hover:bg-gray-50'
                                        }`}
                                   onClick={() => onPageChange(page)}
                              >
                                   {page}
                              </button>
                         ) : (
                              <span
                                   key={`ellipsis-${index}`}
                                   className="px-3 py-1 md:px-4 md:py-2 border-t border-b border-gray-200 bg-white text-gray-700"
                              >
                                   ...
                              </span>
                         )
                    ))}

                    <button
                         className={`px-3 py-1 md:px-4 md:py-2 rounded-r-lg border border-gray-200 text-sm font-medium ${currentPage === totalPages
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : 'bg-white text-gray-700 hover:bg-gray-50'
                              }`}
                         disabled={currentPage === totalPages}
                         onClick={() => onPageChange(currentPage + 1)}
                    >
                         Next
                         <FiChevronRight className="inline ml-1" />
                    </button>
               </nav>
          </div>
     );
}

// Main Component
export default function MyOrders() {
     const dispatch = useDispatch<AppDispatch>();
     const router = useRouter();
     const { user } = useAuth();
     const { order_list, loading } = useSelector((state: any) => state.auth);

     // State
     const [selectedPage, setSelectedPage] = useState(1);
     const [showModal, setShowModal] = useState(false);
     const [selectedOrder, setSelectedOrder] = useState<any>(null);
     const [selectedStatus, setSelectedStatus] = useState("");
     const [selectedDaysFilter, setSelectedDaysFilter] = useState("");
     const [selectedDate, setSelectedDate] = useState('');
     const [reviewComment, setReviewComment] = useState('');
     const [rating, setRating] = useState(0);
     const [hover, setHover] = useState(0);

     // Handlers
     const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          setSelectedDate(e.target.value);
     };

     const handleReviewClick = (order: any) => {
          setSelectedOrder(order);
          setShowModal(true);
     };

     const closeModal = () => {
          setShowModal(false);
          setSelectedOrder(null);
          setRating(0);
          setReviewComment('');
     };

     const fetchOrders = () => {
          // FIX 3: Add safety check for user
          if (!user?.id) return;

          const params = {
               user_id: user.id,
               status: selectedStatus || null,
               days_filter: selectedDaysFilter || null,
               date: selectedDate || null,
               page: selectedPage.toString(),
               per_page: "4"
          };
          dispatch(fetchCustomerOrder(params) as any);
     };

     const handleViewDetails = (order: Orders) => {
          // FIX 4: Use try-catch for localStorage
          try {
               localStorage.setItem('selectedOrderData', JSON.stringify(order));
               router.push('/invoice');
          } catch (error) {
               console.error('Error saving to localStorage:', error);
               toast.error('Failed to save order details');
          }
     };

     const handleSubmitReview = async () => {
          if (!rating || !reviewComment) {
               toast.error('Please provide both rating and review comment');
               return;
          }

          try {
               const reviewData = {
                    order_id: selectedOrder?.txn_id,
                    user_id: user?.id,
                    product_id: selectedOrder?.order_products?.[0]?.product_id,
                    rating: rating,
                    comment: reviewComment
               };

               await dispatch(storeReview(reviewData) as any);
               closeModal();
               fetchOrders();
               toast.success('Review submitted successfully!');
          } catch (error) {
               console.error('Error submitting review:', error);
               toast.error('Failed to submit review. Please try again.');
          }
     };

     const resetFilters = () => {
          setSelectedStatus("");
          setSelectedDaysFilter("");
          setSelectedDate("");
          setSelectedPage(1);
     };

     // Effects
     useEffect(() => {
          // FIX 5: Add try-catch and check for window
          if (typeof window !== 'undefined') {
               try {
                    localStorage.removeItem('selectedOrderData');
               } catch (error) {
                    console.error('Error accessing localStorage:', error);
               }
          }
          fetchOrders();
     }, [selectedPage, selectedStatus, selectedDaysFilter, selectedDate]);

     // Derived values
     const hasFilters = Boolean(selectedStatus || selectedDaysFilter || selectedDate);
     const isEmpty = !loading && (!order_list?.data || order_list.data.length === 0);

     return (
          <div className="p-4 md:p-6 lg:p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen w-full">
               {/* Header */}
               <div className="mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">My Orders</h1>
                    <p className="text-gray-600">View and manage your order history</p>
               </div>

               {/* Main Content */}
               <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    {/* Filters */}
                    <div className="p-4 md:p-6 bg-gray-50 border-b">
                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                              <select
                                   value={selectedStatus}
                                   onChange={(e) => setSelectedStatus(e.target.value)}
                                   className="border border-gray-200 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                              >
                                   <option value="">All Status</option>
                                   {order_status?.map((status, index) => (
                                        <option key={index} value={status.value}>{status.title}</option>
                                   ))}
                              </select>

                              <select
                                   value={selectedDaysFilter}
                                   onChange={(e) => setSelectedDaysFilter(e.target.value)}
                                   className="border border-gray-200 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                              >
                                   <option value="">All Time</option>
                                   <option value="today">Today</option>
                                   <option value="yesterday">Yesterday</option>
                                   <option value="week">Last 7 days</option>
                                   <option value="month">Last 30 days</option>
                                   <option value="year">Last Year</option>
                              </select>

                              <input
                                   type="date"
                                   value={selectedDate}
                                   onChange={handleDateChange}
                                   min="2020-01-01"
                                   max="2030-12-31"
                                   className="border border-gray-200 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                              />

                              <button
                                   onClick={fetchOrders}
                                   className="text-white px-4 py-2 rounded-lg transition-all duration-300 w-full bg-yellow-600 hover:bg-yellow-700 shadow-md hover:shadow-lg"
                              >
                                   Apply Filters
                              </button>
                         </div>
                    </div>

                    {/* Orders List */}
                    <div className="p-4 md:p-6">
                         {loading ? (
                              <div className="flex flex-col items-center justify-center py-12">
                                   <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500 mb-4"></div>
                                   <p className="text-gray-600">Loading your orders...</p>
                              </div>
                         ) : isEmpty ? (
                              <EmptyOrders
                                   hasFilters={hasFilters}
                                   onResetFilters={resetFilters}
                                   onNavigateToShop={() => router.push('/')}
                              />
                         ) : (
                              <div className="space-y-4">
                                   {/* FIX 6: Add safety checks for order_list.data */}
                                   {order_list?.data?.map((order: any, index: number) => (
                                        <div
                                             key={order?.id || index}
                                             className="border border-gray-100 rounded-xl p-4 hover:shadow-md transition-all duration-300 bg-white"
                                        >
                                             {/* Order Header */}
                                             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 pb-4 border-b border-gray-100">
                                                  <div>
                                                       <p className="text-gray-500 text-sm">
                                                            {order?.date ? new Date(order.date).toLocaleDateString('en-US', {
                                                                 year: 'numeric',
                                                                 month: 'short',
                                                                 day: 'numeric',
                                                                 hour: '2-digit',
                                                                 minute: '2-digit'
                                                            }) : 'N/A'}
                                                       </p>
                                                  </div>
                                                  <div className="flex items-center gap-3">
                                                       <OrderStatus status={order?.order_status || 'pending'} />
                                                       <span className="font-bold text-gray-800">
                                                            {order?.total_amount || '0'} AED
                                                       </span>
                                                  </div>
                                             </div>

                                             <OrderProgress order={order} />

                                             {/* Products */}
                                             <div className="space-y-3 mb-4 mt-4">
                                                  {order?.order_products?.map((product: any, idx: number) => (
                                                       <div
                                                            key={product?.id || idx}
                                                            className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors"
                                                       >
                                                            <ProductImage
                                                                 product={product?.product?.product_images?.[0]?.path || ''}
                                                                 width={80}
                                                                 height={80}
                                                                 className="rounded-lg border w-16 h-16 md:w-20 md:h-20 object-cover flex-shrink-0"
                                                            />
                                                            <div className="flex-1">
                                                                 <h4 className="font-medium text-gray-800 line-clamp-1">
                                                                      {product?.product?.name || 'Product'}
                                                                 </h4>
                                                                 <p className="text-gray-500 text-sm">Qty: {product?.order_quantity || 0}</p>
                                                                 <p className="text-gray-500 text-sm">Price: {product?.sub_total || 0} AED</p>
                                                            </div>
                                                       </div>
                                                  ))}

                                                  <button
                                                       onClick={() => handleViewDetails(order)}
                                                       className="px-4 py-2 cursor-pointer text-sm rounded-lg text-white bg-yellow-600 hover:bg-yellow-700 transition-all duration-300 shadow-sm"
                                                  >
                                                       View Details
                                                  </button>
                                             </div>

                                             {/* Actions */}
                                             <div className="flex flex-col sm:flex-row sm:justify-end gap-2 mt-4 pt-4 border-t border-gray-100">
                                                  {order?.order_status?.toLowerCase() === 'order-completed' && (
                                                       <button
                                                            onClick={() => handleReviewClick(order)}
                                                            className="px-4 py-2 text-sm rounded-lg border border-pink-500 text-pink-600 hover:bg-pink-50 transition-all duration-300"
                                                       >
                                                            Write Review
                                                       </button>
                                                  )}
                                             </div>
                                        </div>
                                   ))}
                              </div>
                         )}

                         {/* Pagination */}
                         {order_list?.last_page > 1 && (
                              <Pagination
                                   currentPage={selectedPage}
                                   totalPages={order_list.last_page}
                                   onPageChange={setSelectedPage}
                              />
                         )}
                    </div>
               </div>

               {/* Review Modal */}
               <ReviewModal
                    showModal={showModal}
                    selectedOrder={selectedOrder}
                    rating={rating}
                    hover={hover}
                    reviewComment={reviewComment}
                    onClose={closeModal}
                    onRatingChange={setRating}
                    onHoverChange={setHover}
                    onCommentChange={setReviewComment}
                    onSubmit={handleSubmitReview}
               />
          </div>
     );
}