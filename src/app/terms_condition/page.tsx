"use client"
import React, { useEffect, useState } from "react";
import Head from "next/head";
import { apiService } from "@/services/api.service";

// Define TypeScript interfaces for the API response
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


const TermService = () => {
     const [term, setTerm] = useState<TermData | null>(null);
     const [loading, setLoading] = useState<boolean>(true);
     const [error, setError] = useState<string | null>(null);

     useEffect(() => {
          const getTerm = async () => {
               try {
                    setLoading(true);
                    const response: TermData = await apiService.terms_service();

                    if (response) {
                         setTerm(response);
                    } else {
                         setError("Failed to fetch terms and service");
                    }
               } catch (err) {
                    setError("An error occurred while fetching data");
                    console.error("Error fetching terms:", err);
               } finally {
                    setLoading(false);
               }
          };

          getTerm();
     }, []);

     // Format date from API or use current date as fallback
     const getLastUpdatedDate = (): string => {
          if (term?.updated_at) {
               return new Date(term.updated_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
               });
          }

          return new Date().toLocaleDateString('en-US', {
               year: 'numeric',
               month: 'long',
               day: 'numeric'
          });
     };

     const lastUpdated = getLastUpdatedDate();
     const pageTitle = term?.title || "Terms and Conditions";

     if (loading) {
          return (
               <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                    <div className="text-center">
                         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                         <p className="mt-4 text-gray-600">Loading terms and conditions...</p>
                    </div>
               </div>
          );
     }

     if (error) {
          return (
               <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                    <div className="text-center">
                         <div className="text-red-600 mb-4 text-4xl">⚠️</div>
                         <h3 className="text-lg font-semibold text-gray-900 mb-2">Unable to Load Content</h3>
                         <p className="text-gray-600 mb-4">{error}</p>
                         <button
                              onClick={() => window.location.reload()}
                              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                         >
                              Retry
                         </button>
                    </div>
               </div>
          );
     }

     return (
          <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
               <Head>
                    <title>{pageTitle} | MUSTAQBAL ZAMZAM</title>
                    <meta name="description" content={`MUSTAQBAL ZAMZAM ${pageTitle.toLowerCase()}`} />
                    <meta name="viewport" content="width=device-width, initial-scale=1" />
               </Head>

               <div className="container mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
                    <div className="p-6 sm:p-8">
                         <div className="text-center mb-8">
                              <h1 className="text-3xl font-bold text-gray-900">MUSTAQBAL ZAMZAM</h1>
                              <h2 className="text-2xl font-semibold text-gray-800 mt-4">{pageTitle}</h2>
                              <p className="mt-2 text-gray-600">Last updated: {lastUpdated}</p>
                         </div>

                         {/* Render the HTML content from API */}
                         {term?.description && (
                              <div className="prose prose-sm sm:prose max-w-none text-gray-700">
                                   <div
                                        className="term-content"
                                        dangerouslySetInnerHTML={{ __html: term.description }}
                                   />
                              </div>
                         )}

                         {/* Fallback if no description is available */}
                         {!term?.description && (
                              <div className="text-center py-8">
                                   <p className="text-gray-500">No content available at the moment.</p>
                              </div>
                         )}
                    </div>
               </div>
          </div>
     );
};

export default TermService;