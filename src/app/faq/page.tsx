"use client"

import React, { useEffect, useState } from "react";
import Head from "next/head";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { getFaq } from "@/store/slices/homeSlice";

const FAQPage = () => {
     const [activeIndex, setActiveIndex] = useState<number | null>(null);
     const dispatch = useDispatch<AppDispatch>();
     const { loadingStates, faq_list } = useSelector((state: RootState) => state.data);

     useEffect(() => {
          dispatch(getFaq())
     }, [dispatch]);

     const toggleFAQ = (index: number | null) => {
          setActiveIndex(activeIndex === index ? null : index);
     };

     // Safely handle undefined faq_list
     const activeFaqs = (faq_list || [])
          .filter(faq => faq?.status === 1)
          .sort((a, b) => (a?.order || 0) - (b?.order || 0));

     console.log(activeFaqs, "FAQs Data");

     // If you need to show loading state - adjust based on your loadingStates structure
     const isLoading = loadingStates?.faq || loadingStates?.getFaq || false;

     return (
          <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
               <Head>
                    <title>FAQs | MUSTAQBAL ZAMZAM</title>
                    <meta name="description" content="Frequently asked questions about MUSTAQBAL ZAMZAM" />
               </Head>

               <div className="bg-white overflow-hidden">
                    <div className="p-6 sm:p-8">
                         <div className="text-center mb-8">
                              <h1 className="text-3xl font-bold text-black">MUSTAQBAL ZAMZAM</h1>
                              <h2 className="text-2xl font-semibold text-black mt-4">Frequently Asked Questions</h2>
                              <p className="mt-2 text-black">Find answers to common questions about our services</p>
                         </div>

                         {/* Loading State */}
                         {isLoading && (
                              <div className="text-center py-8">
                                   <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                                   <p className="mt-2 text-black">Loading FAQs...</p>
                              </div>
                         )}

                         {/* Empty State */}
                         {!isLoading && activeFaqs.length === 0 && (
                              <div className="text-center py-8">
                                   <p className="text-black">No FAQs available at the moment.</p>
                              </div>
                         )}

                         {/* FAQ List */}
                         <div className="space-y-4">
                              {activeFaqs.map((faq, index) => (
                                   <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                                        <button
                                             className={`w-full px-4 py-3 text-left font-medium text-black flex justify-between items-center ${activeIndex === index ? 'bg-gray-100' : 'bg-white'}`}
                                             onClick={() => toggleFAQ(index)}
                                        >
                                             <span>{faq?.question || "Question"}</span>
                                             <svg
                                                  className={`w-5 h-5 transition-transform ${activeIndex === index ? 'transform rotate-180' : ''}`}
                                                  fill="none"
                                                  stroke="currentColor"
                                                  viewBox="0 0 24 24"
                                                  xmlns="http://www.w3.org/2000/svg"
                                             >
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                             </svg>
                                        </button>
                                        {activeIndex === index && faq?.answer && (
                                             <div 
                                                  className="px-4 py-3 bg-gray-50 text-black prose prose-sm max-w-none"
                                                  dangerouslySetInnerHTML={{ __html: faq.answer }}
                                             />
                                        )}
                                   </div>
                              ))}
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default FAQPage;