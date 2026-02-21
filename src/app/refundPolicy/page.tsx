/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"
import React, { useEffect, useState } from "react";
import Head from "next/head";
import { apiService } from "@/services/api.service";

interface TermData {
     id: number;
     title: string;
     slug: string;
     image: string | null;
     description: string;
     status: number;
     created_at: string;
     updated_at: string;
}

const ReturnRefundPolicy = () => {

     const [refund, setRefundPolicy] = useState<TermData | null>(null);
     const [loading, setLoading] = useState<boolean>(true);
     const [error, setError] = useState<string | null>(null);

     useEffect(() => {
          const get_refund_policy = async () => {
               try {
                    setLoading(true);
                    const response: TermData = await apiService.refund_policy();
                    console.log(response, "refund policy")

                    if (response) {
                         setRefundPolicy(response);
                    } else {
                         setError("Failed to fetch terms and conditions");
                    }
               } catch (err) {
                    setError("An error occurred while fetching data");
                    console.error("Error fetching terms:", err);
               } finally {
                    setLoading(false);
               }
          };

          get_refund_policy();
     }, []);

     if (loading) {
          return (
               <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
                    <div className="text-center">
                         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                         <p className="mt-4 text-gray-600">Loading refund policy...</p>
                    </div>
               </div>
          );
     }

     if (error) {
          return (
               <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
                    <div className="text-center text-red-600">
                         <p className="text-lg font-medium">{error}</p>
                         <p className="mt-2 text-sm">Please try again later or contact support.</p>
                    </div>
               </div>
          );
     }

     if (!refund) {
          return (
               <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
                    <div className="text-center text-gray-600">
                         <p className="text-lg font-medium">No refund policy found</p>
                    </div>
               </div>
          );
     }

     // Format the date from the API response
     const lastUpdated = new Date(refund.updated_at).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
     });

     return (
          <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
               <Head>
                    <title>{refund.title} | MUSTAQBAL ZAMZAM</title>
                    <meta name="description" content="MUSTAQBAL ZAMZAM return and refund policy" />
                    <meta name="viewport" content="width=device-width, initial-scale=1" />
               </Head>

               <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
                    <div className="p-6 sm:p-8">
                         <div className="text-center mb-8">
                              <h1 className="text-3xl font-bold text-gray-900">MUSTAQBAL ZAMZAM</h1>
                              <h2 className="text-2xl font-semibold text-gray-800 mt-4">{refund.title}</h2>
                              <p className="mt-2 text-gray-600">Last updated: {lastUpdated}</p>
                         </div>

                         <div className="prose prose-sm sm:prose max-w-none text-gray-700">
                              {/* Display the description from API - sanitized HTML */}
                              <div
                                   className="return-refund-content"
                                   dangerouslySetInnerHTML={{ __html: refund.description }}
                              />
                         </div>

                         {/* Contact Information Section - Keep this as it's useful */}
                         {/* <div className="mt-8 pt-8 border-t border-gray-200">
                              <h4 className="text-lg font-semibold text-gray-900 mb-4">Need Help?</h4>
                              <p className="text-gray-700 mb-3">If you have any questions about our Return & Refund Policy, please contact us:</p>
                              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                                   <li>Email: <span className="font-medium">complain@mustaqbalzamzam.com</span></li>
                                   <li>Phone: <span className="font-medium">+880 1840241895</span></li>
                              </ul>
                              <p className="text-gray-600 mt-4 text-sm">
                                   <span className="font-semibold">Note:</span> This policy may be updated periodically. Please check back for the most current version.
                              </p>
                         </div> */}
                    </div>
               </div>
          </div>
     );
};

export default ReturnRefundPolicy;