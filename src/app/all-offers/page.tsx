/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/rules-of-hooks */
"use client"
import ProductImage from "@/components/common/ProductImage";
import { fetchOffers } from "@/store/slices/homeSlice";
import { AppDispatch, RootState } from "@/store/store";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";

const Page = () => {
     const dispatch = useDispatch<AppDispatch>()
     const { offers, loading, error } = useSelector((state: RootState) => ({
          offers: state.data.offers,
          loading: state.data.loading,
          error: state.data.error
     }))

     const [isInitialLoad, setIsInitialLoad] = useState(true)

     useEffect(() => {
          const loadOffers = async () => {
               await dispatch(fetchOffers())
               setIsInitialLoad(false)
          }
          loadOffers()
     }, [dispatch])


     const formatDate = (dateString: string) => {
          return new Date(dateString).toLocaleDateString('en-US', {
               month: 'short',
               day: 'numeric',
               year: 'numeric'
          })
     }


     const isOfferActive = (offer: any) => {
          const now = new Date()
          const start = new Date(offer.start_datetime)
          const end = new Date(offer.end_datetime)
          return now >= start && now <= end
     }


     const getOfferType = (type: string) => {
          const types: { [key: string]: string } = {
               '1': 'Flash Sale',
               '2': 'Combo Deal',
               '3': 'Seasonal',
               '4': 'Special Offer'
          }
          return types[type] || 'Special Offer'
     }

     // Timer component for active offers
     const OfferTimer = ({ endDateTime }: { endDateTime: string }) => {
          const [timeLeft, setTimeLeft] = useState({
               days: 0,
               hours: 0,
               minutes: 0,
               seconds: 0,
               expired: false
          })

          useEffect(() => {
               const calculateTimeLeft = () => {
                    const end = new Date(endDateTime)
                    const now = new Date()
                    const difference = end.getTime() - now.getTime()

                    if (difference <= 0) {
                         return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true }
                    }

                    return {
                         days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                         hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                         minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                         seconds: Math.floor((difference % (1000 * 60)) / 1000),
                         expired: false
                    }
               }

               // Calculate immediately
               setTimeLeft(calculateTimeLeft())

               // Update every second
               const timer = setInterval(() => {
                    setTimeLeft(calculateTimeLeft())
               }, 1000)

               return () => clearInterval(timer)
          }, [endDateTime])

          if (timeLeft.expired) {
               return (
                    <div className="text-xs text-red-500 font-medium">
                         Offer Expired
                    </div>
               )
          }

          return (
               <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 rounded-lg p-2 mt-2">
                    <div className="text-center">
                         <div className="text-xs font-bold text-gray-900 dark:text-white bg-white dark:bg-gray-600 rounded px-1 py-0.5 min-w-[20px]">
                              {timeLeft.days}
                         </div>
                         <div className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">Days</div>
                    </div>
                    <div className="text-gray-400 mx-0.5">:</div>
                    <div className="text-center">
                         <div className="text-xs font-bold text-gray-900 dark:text-white bg-white dark:bg-gray-600 rounded px-1 py-0.5 min-w-[20px]">
                              {timeLeft.hours.toString().padStart(2, '0')}
                         </div>
                         <div className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">Hours</div>
                    </div>
                    <div className="text-gray-400 mx-0.5">:</div>
                    <div className="text-center">
                         <div className="text-xs font-bold text-gray-900 dark:text-white bg-white dark:bg-gray-600 rounded px-1 py-0.5 min-w-[20px]">
                              {timeLeft.minutes.toString().padStart(2, '0')}
                         </div>
                         <div className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">Min</div>
                    </div>
                    <div className="text-gray-400 mx-0.5">:</div>
                    <div className="text-center">
                         <div className="text-xs font-bold text-gray-900 dark:text-white bg-white dark:bg-gray-600 rounded px-1 py-0.5 min-w-[20px]">
                              {timeLeft.seconds.toString().padStart(2, '0')}
                         </div>
                         <div className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">Sec</div>
                    </div>
               </div>
          )
     }

     const OfferSkeleton = () => (
          <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 animate-pulse">
               <div className="h-48 md:h-60 bg-gray-200 dark:bg-gray-700"></div>
               <div className="p-4 space-y-3">
                    <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    <div className="h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    <div className="flex justify-between items-center pt-2">
                         <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
                         <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
               </div>
          </div>
     )

     // Show loading skeleton during initial load
     if (isInitialLoad || loading) {
          return (
               <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
                    <div className="container mx-auto px-4 py-8">
                         {/* Header Skeleton */}
                         <div className="text-center mb-8">
                              <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-48 mx-auto mb-3"></div>
                              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-64 mx-auto"></div>
                         </div>

                         {/* Loading Grid */}
                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                              {Array.from({ length: 8 }).map((_, index) => (
                                   <OfferSkeleton key={index} />
                              ))}
                         </div>
                    </div>
               </div>
          )
     }

     // Error state
     if (error) {
          return (
               <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50 dark:bg-gray-900">
                    <div className="text-center max-w-md">
                         <div className="w-24 h-24 mx-auto mb-4 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                              <span className="text-2xl">⚠️</span>
                         </div>
                         <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                              Failed to load offers
                         </h2>
                         <p className="text-gray-600 dark:text-gray-400 mb-6">
                              {error || "Something went wrong while loading the offers."}
                         </p>
                         <button
                              onClick={() => {
                                   setIsInitialLoad(true)
                                   dispatch(fetchOffers())
                              }}
                              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium"
                         >
                              Try Again
                         </button>
                    </div>
               </div>
          )
     }

     return (
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
               <div className="container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                         <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
                              Special Offers
                         </h1>
                         <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                              Discover amazing deals and limited-time offers
                         </p>
                    </div>

                    {/* Offers Grid */}
                    {offers.length > 0 ? (
                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                              {offers.map((offer) => (
                                   <Link
                                        key={offer.id}
                                        href={`/offer?title=${offer?.title?.toLowerCase()
                                             .replace(/[^a-z0-9]+/g, '-')
                                             .replace(/^-+|-+$/g, '')
                                             .replace(/-+/g, '-')
                                             .replace(/ & |, |\s+/g, '-')}&ofId=${offer?.id}`}
                                        className="group block transition-transform duration-300 hover:scale-[1.02]"
                                   >
                                        <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700 h-full flex flex-col">
                                             {/* Offer Badge */}
                                             <div className="relative">
                                                  <ProductImage
                                                       className="h-48 md:h-60 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                       product={offer.banner || "/"}
                                                       width={400}
                                                       height={300}
                                                  />
                                                  <div className="absolute top-3 left-3">
                                                       <span className={`px-2 py-1 rounded-full text-xs font-medium ${isOfferActive(offer)
                                                            ? 'bg-green-500 text-white'
                                                            : 'bg-gray-500 text-white'
                                                            }`}>
                                                            {isOfferActive(offer) ? 'Active' : 'Expired'}
                                                       </span>
                                                  </div>
                                                  <div className="absolute top-3 right-3">
                                                       <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-500 text-white">
                                                            {getOfferType(offer.offer_type as unknown as string)}
                                                       </span>
                                                  </div>
                                             </div>

                                             {/* Offer Info */}
                                             <div className="p-4 flex-1 flex flex-col">
                                                  <div className="mb-2">
                                                       <span className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded">
                                                            {offer.offer_code}
                                                       </span>
                                                  </div>

                                                  <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 mb-2">
                                                       {offer.title}
                                                  </h3>

                                                  {offer.description && (
                                                       <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4 flex-1">
                                                            {offer.description}
                                                       </p>
                                                  )}

                                                  {/* Countdown Timer for Active Offers */}
                                                  {isOfferActive(offer) && (
                                                       <OfferTimer endDateTime={offer.end_datetime} />
                                                  )}

                                                  {/* Offer Dates */}
                                                  <div className="space-y-1 pt-2 border-t border-gray-100 dark:border-gray-700">
                                                       <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                                                            <span>Starts:</span>
                                                            <span>{formatDate(offer.start_datetime)}</span>
                                                       </div>
                                                       <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                                                            <span>Ends:</span>
                                                            <span>{formatDate(offer.end_datetime)}</span>
                                                       </div>
                                                  </div>
                                             </div>
                                        </div>
                                   </Link>
                              ))}
                         </div>
                    ) : (
                         // Empty State
                         <div className="text-center py-12">
                              <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                                   <span className="text-2xl">🎁</span>
                              </div>
                              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                   No offers available
                              </h3>
                              <p className="text-gray-600 dark:text-gray-400">
                                   Check back later for new offers and promotions.
                              </p>
                         </div>
                    )}
               </div>
          </div>
     )
}

export default Page