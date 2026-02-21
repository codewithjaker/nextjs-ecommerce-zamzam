/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { FaSearch, FaTimes, FaFire, FaClock } from "react-icons/fa";
import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { searchList } from "@/store/slices/searchSlice";
import Link from "next/link";
import Cart from "../sideBar/CartSideBar";

// Debounce hook for performance
function useDebounce(value: string, delay: number) {
     const [debouncedValue, setDebouncedValue] = useState(value);

     useEffect(() => {
          const handler = setTimeout(() => {
               setDebouncedValue(value);
          }, delay);

          return () => {
               clearTimeout(handler);
          };
     }, [value, delay]);

     return debouncedValue;
}

// Local storage for search history
const useSearchHistory = () => {
     const [history, setHistory] = useState<string[]>([]);

     useEffect(() => {
          const saved = localStorage.getItem('search-history');
          if (saved) {
               setHistory(JSON.parse(saved).slice(0, 5));
          }
     }, []);

     const addToHistory = useCallback((query: string) => {
          if (!query.trim()) return;
          const updated = [query, ...history.filter(item => item !== query)].slice(0, 5);
          setHistory(updated);
          localStorage.setItem('search-history', JSON.stringify(updated));
     }, [history]);

     const clearHistory = useCallback(() => {
          setHistory([]);
          localStorage.removeItem('search-history');
     }, []);

     return { history, addToHistory, clearHistory };
};

export default function MobileSearchBar() {
     const [searchValue, setSearchValue] = useState("");
     const [isFocused, setIsFocused] = useState(false);
     const searchRef = useRef<HTMLDivElement>(null);
     const inputRef = useRef<HTMLInputElement>(null);
     const dispatch = useDispatch<AppDispatch>();
     const router = useRouter();
     const { search_list, loading } = useSelector((state: RootState) => state.search);

     const debouncedSearchValue = useDebounce(searchValue, 300);
     const { history, addToHistory, clearHistory } = useSearchHistory();

     const trendingSearches = [
          "Smartphones", "Laptops", "Headphones", "Cameras", "Gaming"
     ];

     // Load suggestions with debouncing
     const handleLoadSearch = useCallback(() => {
          if (debouncedSearchValue.trim().length > 0) {
               dispatch(searchList({ text: debouncedSearchValue, country: null }));
          } else {
             
          }
     }, [debouncedSearchValue, dispatch]);

     // Navigate to search page
     const handleSearch = (query?: string) => {
          const finalQuery = query || searchValue;
          if (!finalQuery.trim()) return;

          addToHistory(finalQuery);
          setIsFocused(false);
          if (inputRef.current) inputRef.current.blur();
          router.push(`/search?q=${encodeURIComponent(finalQuery)}`);
     };

     // Clear search
     const handleClear = () => {
          setSearchValue("");
       
          if (inputRef.current) inputRef.current.focus();
     };

     // Quick search from history or trending
     const handleQuickSearch = (query: string) => {
          setSearchValue(query);
          handleSearch(query);
     };

     const showSearchResults = isFocused && searchValue.length > 0 && search_list && search_list.length > 0;
     const showNoResults = isFocused && searchValue.length > 0 && search_list && search_list.length === 0 && !loading;
     const showSearchHistory = isFocused && searchValue.length === 0 && history.length > 0;
     const showTrendingSearches = isFocused && searchValue.length === 0;

     // Close search results if clicked outside
     useEffect(() => {
          const handleClickOutside = (e: MouseEvent) => {
               if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
                    setIsFocused(false);
               }
          };
          document.addEventListener("mousedown", handleClickOutside);
          return () => document.removeEventListener("mousedown", handleClickOutside);
     }, []);

     useEffect(() => {
          handleLoadSearch();
     }, [handleLoadSearch]);

     return (
          <div
               ref={searchRef}
               className="sticky top-0 z-[9999] bg-white p-1.5 md:hidden  border-gray-200"
          >
               <div className="relative flex items-center gap-2">
                    <div className="flex-1 relative">
                         <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-yellow-600">
                              <FaSearch className="w-4 h-4" />
                         </div>

                         <input
                              ref={inputRef}
                              type="text"
                              value={searchValue}
                              onChange={(e) => setSearchValue(e.target.value)}
                              onFocus={() => setIsFocused(true)}
                              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                              placeholder="Find your favorite products..."
                              className="w-full pl-12 pr-12 py-2 rounded-xl border border-gray-300 focus:outline-none focus:border-yellow-600 bg-white text-gray-900 placeholder-gray-500"
                         />

                         {searchValue && (
                              <button
                                   onClick={handleClear}
                                   className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-red-500"
                              >
                                   <FaTimes className="w-4 h-4" />
                              </button>
                         )}
                    </div>

                    <div className="relative">
                         <Cart />
                    </div>
               </div>

               {/* Search Dropdown */}
               {isFocused && (
                    <div className="absolute left-0 right-0 mt-2 mx-3 bg-white rounded-xl border border-gray-200 max-h-[70vh] overflow-hidden z-[9999]">
                         {/* Loading State */}
                         {loading && (
                              <div className="p-4 text-center">
                                   <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-yellow-600"></div>
                                   <p className="text-gray-500 mt-2">Searching...</p>
                              </div>
                         )}

                         {/* Search Results */}
                         {showSearchResults && (
                              <div className="max-h-96 overflow-y-auto">
                                   {search_list.map((item: any) => (
                                        <Link
                                             key={item.id}
                                             href={`/details?title=${item.name.toLowerCase()
                                                  .replace(/[^a-z0-9]+/g, '-')
                                                  .replace(/^-+|-+$/g, '')
                                                  .replace(/-+/g, '-')
                                                  .replace(/ & |, |\s+/g, '-')}&pId=${item.id}&slug=${item.slug}`}
                                             onClick={() => setIsFocused(false)}
                                             className="flex items-center justify-between p-4 hover:bg-yellow-50 border-b border-gray-100 last:border-b-0 block"
                                        >
                                             <div className="flex-1">
                                                  <p className="font-medium text-gray-800">
                                                       {item.name}
                                                  </p>
                                                  <p className="text-sm text-gray-500 mt-1">
                                                       {item.category_name}
                                                  </p>
                                             </div>
                                             <span className="text-xs bg-yellow-100 text-yellow-800 px-3 py-1.5 rounded-full">
                                                  {item.brand_name || "Popular"}
                                             </span>
                                        </Link>
                                   ))}
                              </div>
                         )}

                         {/* No Results */}
                         {showNoResults && (
                              <div className="p-6 text-center">
                                   <div className="text-gray-400 text-4xl mb-3">🔍</div>
                                   <p className="text-gray-600 font-medium">No products found</p>
                                   <p className="text-gray-500 text-sm mt-1">Try different keywords</p>
                              </div>
                         )}

                         {/* Search History */}
                         {showSearchHistory && (
                              <div className="p-4">
                                   <div className="flex items-center justify-between mb-3">
                                        <h3 className="font-medium text-gray-700 flex items-center gap-2">
                                             <FaClock className="text-yellow-600" />
                                             Recent Searches
                                        </h3>
                                        <button
                                             onClick={clearHistory}
                                             className="text-xs text-gray-500 hover:text-red-500"
                                        >
                                             Clear all
                                        </button>
                                   </div>
                                   {history.map((item, index) => (
                                        <button
                                             key={index}
                                             onClick={() => handleQuickSearch(item)}
                                             className="w-full text-left p-3 hover:bg-yellow-50 rounded-lg flex items-center gap-3"
                                        >
                                             <FaClock className="text-gray-400" />
                                             <span className="text-gray-700">{item}</span>
                                        </button>
                                   ))}
                              </div>
                         )}

                         {/* Trending Searches */}
                         {showTrendingSearches && (
                              <div className="p-4">
                                   <h3 className="font-medium text-gray-700 flex items-center gap-2 mb-3">
                                        <FaFire className="text-yellow-600" />
                                        Trending Now
                                   </h3>
                                   <div className="flex flex-wrap gap-2">
                                        {trendingSearches.map((item, index) => (
                                             <button
                                                  key={index}
                                                  onClick={() => handleQuickSearch(item)}
                                                  className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium hover:bg-yellow-200 border border-yellow-200"
                                             >
                                                  {item}
                                             </button>
                                        ))}
                                   </div>
                              </div>
                         )}
                    </div>
               )}

               {/* Quick Actions - Always visible when not focused */}

               <style jsx>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
          </div>
     );
}