 /* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import Link from "next/link";
import { FaAngleRight, FaGift, FaSearch, FaWhatsapp, FaTimes, FaClock, FaFire } from "react-icons/fa";
import Cart from "../sideBar/CartSideBar";
import Image from "next/image";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CgProfile } from "react-icons/cg";
import { GoSignOut } from "react-icons/go";
import { PiBrowsersBold } from "react-icons/pi";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useRef, useState, useCallback } from "react";
import LoginModal from "../auth/LogInwithEmail";
import { useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { useDispatch } from "react-redux";
import { searchList } from "@/store/slices/searchSlice";
import { usePathname, useRouter } from "next/navigation";
import { useWebsiteSetting } from "@/context/WebsiteSettingContext";
import { fetchWebsiteSetting } from "@/store/slices/websiteSlice";
import { FaCodeCompare } from "react-icons/fa6";
import { ChevronDown, ChevronRight } from "lucide-react";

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

export default function Navbar() {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [showSearchResults, setShowSearchResults] = useState(false);
    const { isAuthenticated, logout } = useAuth();
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [searchValue, setSearchValue] = useState<string>('');
    const [isSearchFocused, setIsSearchFocused] = useState(false);





    const { settings } = useWebsiteSetting()

    console.log(settings, "setting")

    const dispatch = useDispatch<AppDispatch>();
    const { search_list, loading } = useSelector((state: RootState) => state.search);
    const website_data = useSelector((state: RootState) => state.website_setting_zam_zam.website_data_zam_zam);
    const router = useRouter();
    const pathname = usePathname()

    const searchRef = useRef<HTMLDivElement>(null);
    const profileDropdownRef = useRef<HTMLButtonElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const [showFloatingCart, setShowFloatingCart] = useState(false);
    const { cartOpen } = useAuth();

    const debouncedSearchValue = useDebounce(searchValue, 300);
    const { history, addToHistory, clearHistory } = useSearchHistory();

    const trendingSearches = [
        "Smartphones", "Laptops", "Headphones", "Cameras", "Gaming"
    ];

    useEffect(() => {
        const handleScroll = () => {
            setShowFloatingCart(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLoadSearch = useCallback(() => {
        if (debouncedSearchValue?.trim().length > 0) {
            dispatch(searchList({ text: debouncedSearchValue, country: null }));
        }
    }, [debouncedSearchValue, dispatch]);

    const handleSearch = (query?: string) => {
        const finalQuery = query || searchValue;
        if (!finalQuery.trim()) return;

        addToHistory(finalQuery);
        setShowSearchResults(false);
        setIsSearchFocused(false);

        if (inputRef.current) {
            inputRef.current.blur();
        }
        router.push(`/search?q=${encodeURIComponent(finalQuery)}`);
    };

    const handleClearSearch = () => {
        setSearchValue("");
        setShowSearchResults(false);
        if (inputRef.current) inputRef.current.focus();
    };

    const handleQuickSearch = (query: string) => {
        setSearchValue(query);
        handleSearch(query);
    };

    const handleNavigation = (path: string) => {
        router.push(path);
        if (profileDropdownRef.current) {
            profileDropdownRef.current.click();
        }
    };
    useEffect(() => {
        if (!website_data) {
            dispatch(fetchWebsiteSetting());
        }

    }, [dispatch, website_data]);



    const handleLogout = () => {
        logout();
        if (profileDropdownRef.current) {
            profileDropdownRef.current.click();
        }
    };

    useEffect(() => {
        if (pathname !== "/search") {
            setSearchValue("")
        }
    }, [pathname])

    // Close search results when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowSearchResults(false);
                setIsSearchFocused(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        handleLoadSearch();
    }, [handleLoadSearch]);

    useEffect(() => {
        setShowSearchResults(searchValue ? true : false);
    }, [searchValue]);

    const handleSearchItemClick = () => {
        setShowSearchResults(false);
        setIsSearchFocused(false);
        if (inputRef.current) {
            inputRef.current.blur();
        }
    };

    const showSearchResultsList = isSearchFocused && searchValue.length > 0 && search_list && search_list.length > 0;
    const showNoResults = isSearchFocused && searchValue.length > 0 && search_list && search_list.length === 0 && !loading;
    const showSearchHistory = isSearchFocused && searchValue.length === 0 && history.length > 0;
    const showTrendingSearches = isSearchFocused && searchValue.length === 0;


    const logoUrl = website_data?.logo
        ? `${process.env.NEXT_PUBLIC_IMAGE_PATH}/${website_data.logo}`
        : '/';

    return (
        <>
            <nav className="w-full  md:border-b  md:py-1   bg-gradient-to-r from-yellow-900 to-black/85 relative z-40">
                <div className="flex flex-col md:flex-row items-center justify-between">
                    {/* Logo and Contact */}
                    <div className="flex items-center md:gap-6 gap-4 w-full md:w-auto justify-center md:justify-start ">
                        <Link href={"/"} className="flex items-center lg:flex-row  md:mb-2   font-bold text-gray-800">



                            <Image
                                alt="Zam_Zam"
                                height={60}
                                width={70}
                                src={logoUrl}
                                className="hidden md:block"
                            />
                            <Image
                                alt="Zam_Zam"
                                height={50}
                                width={50}
                                src={logoUrl}
                                className="md:hidden"

                            />
                            <div className="md:hidden lg:block mt-1 mr-3">
                                <h1 className="text-[13px] md:text-[15px]  uppercase text-white font-extrabold">{settings?.title || "MustaqBal"}</h1>
                                <h1 className="text-[15px] md:text-[19px] uppercase text-white font-bold text-start">Zam zam</h1>
                                {/* <h1 className="text-xs uppercase text-black font-bold text-start md:text-start">general trading llc</h1> */}
                            </div>
                        </Link>
                    </div>

                    {/* Search Bar */}
                    <div className="relative md:mx-0 w-full max-w-sm hidden md:block" ref={searchRef}>
                        <div className="relative flex items-center  mt-5 md:mt-0 rounded-4xl transition-shadow duration-300 border border-yellow-600 focus-within:border-yellow-600">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaSearch className="h-5 w-5 text-yellow-600" />
                            </div>
                            <input
                                ref={inputRef}
                                value={searchValue}
                                onChange={(e) => setSearchValue(e.target.value)}
                                onFocus={() => setIsSearchFocused(true)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        handleSearch();
                                    }
                                }}
                                type="text"
                                placeholder="Find your product..."
                                className="block w-full pl-10 pr-10 py-3 rounded-xl border-none text-white placeholder-white focus:outline-none focus:ring-0"
                            />

                            {searchValue && (
                                <button
                                    onClick={handleClearSearch}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-red-500"
                                >
                                    <FaTimes className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        {/* Search Dropdown */}
                        {isSearchFocused && (
                            <div className="absolute mt-2 w-full bg-white rounded-xl border border-gray-200 max-h-[400px] overflow-y-auto z-[1000] shadow-lg">
                                {/* Loading State */}
                                {loading && (
                                    <div className="p-4 text-center">
                                        <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-yellow-600"></div>
                                        <p className="text-gray-500 mt-2">Searching...</p>
                                    </div>
                                )}

                                {/* Search Results */}
                                {showSearchResultsList && (
                                    <div className="divide-y divide-gray-100">
                                        {search_list.map((item: any, index: number) => (
                                            <Link
                                                href={`/details?title=${item.name.toLowerCase()
                                                    .replace(/[^a-z0-9]+/g, '-')
                                                    .replace(/^-+|-+$/g, '')
                                                    .replace(/-+/g, '-')
                                                    .replace(/ & |, |\s+/g, '-')}&pId=${item.id}&slug=${item.slug}`}
                                                key={index}
                                                className="flex items-center gap-4 p-4 hover:bg-yellow-50 transition-all duration-200 group"
                                                onClick={handleSearchItemClick}
                                            >
                                                <div className="flex-grow">
                                                    <div className="flex justify-between items-start">
                                                        <h4 className="text-base font-medium text-gray-900 group-hover:text-yellow-700 transition-colors">
                                                            {item.name}
                                                        </h4>
                                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                                            {item.category_name}
                                                        </span>
                                                    </div>
                                                    {item.brand_name && (
                                                        <p className="text-sm text-gray-500 mt-1">{item.brand_name}</p>
                                                    )}
                                                </div>
                                                <div className="text-gray-400 group-hover:text-yellow-600 transition-colors">
                                                    <FaAngleRight size={20} />
                                                </div>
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
                                                    className="px-3 py-2 bg-yellow-100 text-yellow-800 rounded-lg text-sm font-medium hover:bg-yellow-200 border border-yellow-200"
                                                >
                                                    {item}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className={`fixed z-40 right-10 hidden md:block bottom-20 ${showFloatingCart ? ' duration-500' : '-mr-52 '}`}>
                        <div className={`${cartOpen && 'hidden'} bg-green-200 flex justify-center items-center w-[50px] ml-10 mb-5 rounded-full`}>
                            <a
                                href="https://wa.me/+971523189175"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm hidden font-semibold text-green-700 hover:text-green-800"
                            >
                                <FaWhatsapp className="text-green-600 text-5xl" />
                            </a>
                        </div>
                        <div>
                            <Cart format={true}  />
                        </div>
                    </div>

                    {/* Icons */}
                    <div className="hidden md:flex items-center space-x-6 mt-2 pl-3 md:mt-0">
                        <div className="relative cursor-pointer">
                            <Cart sticky={true} />
                        </div>

                        <div>
                            <Link href={'/all-offers'} className="border-yellow-600 rounded-[10px] px-4 py-1.5 flex items-center gap-2 border text-white cursor-pointer">
                                <FaGift className="text-yellow-600" />  <h6>Offers</h6>
                            </Link>
                        </div>
                        <div>
                            <Link href={'/compare'} className="border-yellow-600 rounded-[10px] px-4 py-1.5 flex items-center gap-2 border text-white cursor-pointer">
                                <FaCodeCompare className="text-yellow-600" /> <h6>Compare</h6>
                            </Link>
                        </div>

                        <div className="flex items-center space-x-6 mt-2 pr-2 md:mt-0">
                            {isAuthenticated ? (
                                <DropdownMenu>
                                    <DropdownMenuTrigger
                                        ref={profileDropdownRef}
                                        className="group flex items-center gap-2 focus:outline-none cursor-pointer transition-all duration-300 hover:scale-105"
                                    >
                                        <div className="relative ">
                                            {/* Animated profile icon with pulsing effect */}
                                            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                                            <CgProfile className="relative text-2xl text-white group-hover:text-orange-600 transition-colors duration-300" />
                                        </div>
                                        <span className="font-medium text-white group-hover:text-orange-600 transition-colors duration-300">
                                            Account
                                        </span>
                                        <ChevronDown className="h-4 w-4 text-gray-500 group-hover:text-orange-500 transition-all duration-300 group-data-[state=open]:rotate-180" />
                                    </DropdownMenuTrigger>

                                    <DropdownMenuContent
                                        align="end"
                                        sideOffset={8}
                                        className="z-[9999] border-0 shadow-2xl bg-white/95 backdrop-blur-sm animate-in slide-in-from-top-2 fade-in duration-200"
                                    >
                                        {/* Gradient top border */}
                                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-t-lg"></div>

                                        <DropdownMenuLabel className="font-bold text-gray-900 px-4 pt-3 pb-2">
                                            <div className="flex items-center gap-2">
                                                <div className="h-2 w-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full animate-pulse"></div>
                                                My Account
                                            </div>
                                        </DropdownMenuLabel>

                                        <DropdownMenuSeparator className="bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

                                        <DropdownMenuItem
                                            onClick={() => handleNavigation('/profile')}
                                            className="group/item px-4 py-3 cursor-pointer transition-all duration-200 hover:bg-gradient-to-r hover:from-yellow-50 hover:to-orange-50 hover:pl-6"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg bg-gradient-to-br from-yellow-100 to-orange-100 group-hover/item:from-yellow-200 group-hover/item:to-orange-200 transition-all duration-300">
                                                    <CgProfile className="text-lg text-orange-600" />
                                                </div>
                                                <div>
                                                    <div className="font-medium text-gray-900">Profile</div>
                                                    <div className="text-xs text-gray-500">View & edit your profile</div>
                                                </div>
                                                <ChevronRight className="ml-auto h-4 w-4 text-gray-400 group-hover/item:text-orange-500 transition-colors duration-300" />
                                            </div>
                                        </DropdownMenuItem>

                                        <DropdownMenuItem
                                            onClick={() => handleNavigation('/order')}
                                            className="group/item px-4 py-3 cursor-pointer transition-all duration-200 hover:bg-gradient-to-r hover:from-yellow-50 hover:to-orange-50 hover:pl-6"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg bg-gradient-to-br from-blue-100 to-indigo-100 group-hover/item:from-blue-200 group-hover/item:to-indigo-200 transition-all duration-300">
                                                    <PiBrowsersBold className="text-lg text-indigo-600" />
                                                </div>
                                                <div>
                                                    <div className="font-medium text-gray-900">My Orders</div>
                                                    <div className="text-xs text-gray-500">Track your purchases</div>
                                                </div>
                                                <ChevronRight className="ml-auto h-4 w-4 text-gray-400 group-hover/item:text-indigo-500 transition-colors duration-300" />
                                            </div>
                                        </DropdownMenuItem>

                                        <DropdownMenuSeparator className="bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

                                        <DropdownMenuItem
                                            className="group/item px-4 py-3 cursor-pointer transition-all duration-200 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 hover:pl-6"
                                            onClick={handleLogout}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg bg-gradient-to-br from-red-100 to-pink-100 group-hover/item:from-red-200 group-hover/item:to-pink-200 transition-all duration-300">
                                                    <GoSignOut className="text-lg text-red-600" />
                                                </div>
                                                <div>
                                                    <div className="font-medium text-gray-900">Logout</div>
                                                    <div className="text-xs text-gray-500">Sign out of your account</div>
                                                </div>
                                                <ChevronRight className="ml-auto h-4 w-4 text-gray-400 group-hover/item:text-red-500 transition-colors duration-300" />
                                            </div>
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            ) : (
                                <div
                                    onClick={() => setShowLoginModal(true)}
                                    className="relative group"
                                >
                                    {/* Subtle background glow effect */}
                                  

                                    <button className="relative border border-yellow-500 rounded-xl px-6 py-[6px] text-gray-900 font-semibold cursor-pointer transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg hover:shadow-xl active:shadow-md group-hover:border-orange-500">
                                        <div className="flex items-center gap-2">
                                            {/* <CgProfile className="text-lg text-yellow-600 group-hover:scale-110 transition-transform duration-300" /> */}
                                            <span className="text-white">
                                                Login
                                            </span>
                                        </div>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {showLoginModal && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black/50 bg-opacity-50 p-4 z-[9999]">
                        <div className="relative w-full max-w-md mx-auto">
                            <LoginModal onClose={() => setShowLoginModal(false)} />
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
}