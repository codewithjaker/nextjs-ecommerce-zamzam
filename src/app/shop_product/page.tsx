/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { IoStarOutline, IoStarHalf, IoStar } from "react-icons/io5";
import { Suspense, useEffect, useState, useCallback } from "react";
import { AppDispatch, RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "next/navigation";
import { fetchProducts } from "@/store/slices/homeSlice";
import { singleShop } from "@/store/slices/shopSlice";
import ProductImage from "@/components/common/ProductImage";
import { Product } from "@/types/home";
import { Button } from "@/components/ui/button";
import * as Slider from "@radix-ui/react-slider";
import { Input } from "@/components/ui/input";
import Card from "@/components/common/Card";

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginationData {
    current_page: number;
    last_page: number;
    links: PaginationLink[];
    total: number;
    data: any[];
}

const LoadingSkeleton = () => (
    <div className="min-h-screen bg-white animate-pulse">
        <div className="container mx-auto px-4 py-6">
            <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <div className="flex-shrink-0 w-40 h-40 bg-gray-200 rounded-lg"></div>
                    <div className="flex-grow">
                        <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
                        <div className="flex flex-wrap gap-4">
                            <div className="h-4 bg-gray-200 rounded w-24"></div>
                            <div className="h-4 bg-gray-200 rounded w-48"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/4 lg:w-1/5">
                    <div className="bg-white p-4 rounded-lg border mb-4">
                        <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                        <div className="space-y-2">
                            {[1, 2, 3, 4].map((item) => (
                                <div key={item} className="h-8 bg-gray-200 rounded"></div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border">
                        <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                        <div className="space-y-2">
                            {[1, 2, 3, 4].map((item) => (
                                <div key={item} className="h-8 bg-gray-200 rounded"></div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="md:w-3/4 lg:w-4/5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {[1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12].map((item) => (
                            <div key={item} className="bg-white rounded-lg shadow">
                                <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                                <div className="p-4">
                                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const ShopProductContent = () => {
    const dispatch = useDispatch<AppDispatch>();
    const [isClient, setIsClient] = useState(false);
    const [pagination, setPagination] = useState<PaginationData | null>(null);
    const [page, setPage] = useState(1);
    const [categoryId, setCategoryId] = useState<number | null>(null);
    const [brandId, setBrandId] = useState<number | null>(null);
    const [perPage] = useState(15);
    const [priceRange, setPriceRange] = useState([0, 10000]);
    const [maxPrice, setMaxPrice] = useState(10000);
    const [expandedCategories, setExpandedCategories] = useState<number[]>([]);
    const [priceRangeTimeout, setPriceRangeTimeout] = useState<NodeJS.Timeout | null>(null);

    const locationState = useSelector((state: RootState) => state.location);
    const searchParams = useSearchParams();
    const shopId = searchParams?.get('spId') || null;
    const { shop, loading } = useSelector((state: RootState) => state.shop);
    const { loadingStates } = useSelector((state: RootState) => state.data);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const getQueryParams = useCallback(() => {
        const params: any = {
            country: null,
            page: page,
            per_page: perPage,
            min_price: priceRange[0],
            max_price: priceRange[1]
        };

        if (shop?.shop_id && !loading) {
            params.shop_id = shop?.shop_id;
        }

        if (categoryId) {
            params.category_id = categoryId;
        }

        if (brandId) {
            params.brand_id = brandId;
        }

        return params;
    }, [locationState?.country, page, perPage, priceRange, shop?.shop_id, loading, categoryId, brandId]);

    const fetchProductsWithParams = useCallback(() => {
        dispatch(fetchProducts(getQueryParams())).then((response: any) => {
            if (response?.payload) {
                setPagination(response.payload);
            }
        });
    }, [dispatch, getQueryParams]);

    useEffect(() => {
        if (shopId) {
            dispatch(singleShop({
                id: shopId,
                lat: locationState?.lat,
                lng: locationState?.lng,
                is_raw: true,
            })).then((response: any) => {
                if (response?.payload?.shop_id) {
                    fetchProductsWithParams();
                }
            });
        }
    }, [shopId]);

    useEffect(() => {
        if (shop?.id == shopId) {
            fetchProductsWithParams();
        }
    }, [page, perPage, categoryId, brandId, locationState?.country]);

    useEffect(() => {
        if (shop?.id == shopId) {
            if (priceRangeTimeout) {
                clearTimeout(priceRangeTimeout);
            }

            const timeout = setTimeout(() => {
                fetchProductsWithParams();
            }, 500);

            setPriceRangeTimeout(timeout);

            return () => {
                if (priceRangeTimeout) {
                    clearTimeout(priceRangeTimeout);
                }
            };
        }
    }, [priceRange]);

    const handleCategoryClick = (category_id: number | null) => {
        setCategoryId(category_id);
        setPage(1);
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const handleBrandClick = (brand_id: number | null) => {
        setBrandId(brand_id);
        setPage(1);
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const toggleCategory = (categoryId: number) => {
        setExpandedCategories(prev =>
            prev.includes(categoryId)
                ? prev.filter(id => id !== categoryId)
                : [...prev, categoryId]
        );
    };

    const handleSliderChange = (value: number[]) => {
        setPriceRange(value);
        setPage(1);
    };

    const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Math.max(0, Math.min(Number(e.target.value), priceRange[1]));
        setPriceRange([value, priceRange[1]]);
        setPage(1);
    };

    const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Math.max(Number(e.target.value), priceRange[0]);
        setPriceRange([priceRange[0], value]);
        setPage(1);
    };

    const renderPagination = () => {
        if (!pagination || pagination.last_page <= 1) return null;

        return (
            <div className="flex justify-center items-center my-8 space-x-4">
                <Button
                    variant="outline"
                    className="rounded-lg px-4 py-2 disabled:opacity-50"
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                >
                    ← Previous
                </Button>

                <div className="flex gap-2 items-center">
                    {pagination.links.map((link: any, index: number) => {
                        if (link.label.includes('Previous') || link.label.includes('Next')) return null;
                        return (
                            <Button
                                key={index}
                                variant="outline"
                                className={`px-4 py-2 ${Number(link.label) === page
                                    ? "bg-gradient-to-r from-green-500 to-green-700 text-white"
                                    : "bg-gray-100"
                                    }`}
                                onClick={() => setPage(Number(link.label))}
                            >
                                {link.label}
                            </Button>
                        );
                    })}
                </div>

                <Button
                    variant="outline"
                    className="rounded-lg px-4 py-2 disabled:opacity-50"
                    onClick={() => setPage(page + 1)}
                    disabled={page === pagination.last_page}
                >
                    Next →
                </Button>
            </div>
        );
    };

    const renderShopHeader = () => {
        if (!isClient) return null;
        return (
            <div className="container mx-auto px-4 py-6">
                <div className="bg-white rounded-lg shadow-sm border p-6">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                        <div className="flex-shrink-0 w-40 h-40 relative">
                            <ProductImage
                                product={shop?.light_logo || ''}
                                width={500}
                                height={500}
                                className="rounded-lg"
                            />
                        </div>
                        <div className="flex-grow">
                            <h1 className="text-2xl font-semibold mb-2">{shop?.site_name || ''}</h1>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                                <div className="flex items-center gap-2">
                                    <div className="flex text-yellow-400">
                                        {[...Array(Math.floor(shop?.rating || 0))].map((_, i) => (
                                            <IoStar key={i} />
                                        ))}
                                        {shop?.rating || 0 % 1 >= 0.5 && <IoStarHalf />}
                                        {[...Array(5 - Math.ceil(shop?.rating || 0))].map((_, i) => (
                                            <IoStarOutline key={i} />
                                        ))}
                                    </div>
                                    <span>({shop?.total_review || 0} Reviews)</span>
                                </div>
                                <span>•</span>
                                <span>{shop?.address || 'Location not available'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const renderMainContent = () => {
        if (!isClient) return null;
        return (
            <div className="max-w-[98%] mx-auto px-4 py-6">
                <div className="flex flex-col md:flex-row gap-6">
                    {/* Sidebar */}
                    <div className="md:w-1/4 lg:w-1/5">
                        {/* Price Range Filter */}
                        <div className="bg-white p-4 rounded-lg border mb-4">
                            <h2 className="text-lg font-semibold mb-4">Price Range</h2>
                            <div className="space-y-4">
                                <Slider.Root
                                    className="relative flex items-center select-none touch-none w-full h-5"
                                    value={priceRange}
                                    min={0}
                                    max={maxPrice}
                                    step={100}
                                    onValueChange={handleSliderChange}
                                >
                                    <Slider.Track className="bg-gray-200 relative grow rounded h-2">
                                        <Slider.Range className="absolute bg-green-500 rounded h-2" />
                                    </Slider.Track>
                                    <Slider.Thumb className="block w-5 h-5 bg-green-600 rounded-full shadow" />
                                    <Slider.Thumb className="block w-5 h-5 bg-green-600 rounded-full shadow" />
                                </Slider.Root>
                                <div className="flex items-center justify-between gap-2">
                                    <div className="flex-1">
                                        <label className="text-xs text-gray-500">Min</label>
                                        <Input
                                            type="text"
                                            value={priceRange[0]}
                                            onChange={handleMinPriceChange}
                                            className="w-full"
                                            min={0}
                                            max={priceRange[1]}
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <label className="text-xs text-gray-500">Max</label>
                                        <Input
                                            type="text"
                                            value={priceRange[1]}
                                            onChange={handleMaxPriceChange}
                                            className="w-full"
                                            min={priceRange[0]}
                                            max={maxPrice}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Categories */}
                        <div className="bg-white p-4 rounded-lg border mb-4">
                            <h2 className="text-lg font-semibold mb-4">Categories</h2>
                            <div className="space-y-2">
                                <button
                                    onClick={() => handleCategoryClick(null)}
                                    className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${!categoryId ? 'text-blue-600 font-medium' : 'text-gray-700'
                                        }`}
                                >
                                    All Categories
                                </button>
                                {shop?.categories?.filter(category => !category.parent_id)?.map((category: any, index: number) => (
                                    <div key={index} className="space-y-1">
                                        <button
                                            onClick={() => {
                                                handleCategoryClick(category?.categoriesId);
                                                if (category?.parent_category?.length > 0) {
                                                    toggleCategory(category.categoriesId);
                                                }
                                            }}
                                            className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors flex justify-between items-center ${categoryId === category?.categoriesId ? 'text-blue-600 font-medium' : 'text-gray-700'
                                                }`}
                                        >
                                            <span className="flex items-center gap-2">
                                                {category.name}
                                            </span>
                                            {category?.parent_category?.length > 0 && (
                                                <span className="text-xs">
                                                    {expandedCategories.includes(category.categoriesId) ? '▼' : '▶'}
                                                </span>
                                            )}
                                        </button>

                                        {/* Subcategories */}
                                        {expandedCategories.includes(category.categoriesId) && category?.parent_category?.length > 0 && (
                                            <div className="ml-4 space-y-1 border-l-2 border-gray-100">
                                                {category.parent_category.map((subCategory: any, subIndex: number) => (
                                                    <button
                                                        key={subIndex}
                                                        onClick={() => handleCategoryClick(subCategory?.parentsId)}
                                                        className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${categoryId === subCategory?.parentsId ? 'text-blue-600 font-medium' : 'text-gray-600'
                                                            }`}
                                                    >
                                                        {subCategory.name}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Brands */}
                        <div className="bg-white p-4 rounded-lg border">
                            <h2 className="text-lg font-semibold mb-4">Brands</h2>
                            <div className="space-y-2">
                                <button
                                    onClick={() => handleBrandClick(null)}
                                    className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${!brandId ? 'text-blue-600 font-medium' : 'text-gray-700'
                                        }`}
                                >
                                    All Brands
                                </button>
                                {shop?.brands?.map((brand: any, index: number) => (
                                    <button
                                        key={index}
                                        onClick={() => handleBrandClick(brand?.brandsId)}
                                        className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${brandId === brand?.brandsId ? 'text-blue-600 font-medium' : 'text-gray-700'
                                            }`}
                                    >
                                        {brand?.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="md:w-3/4 lg:w-4/5">
                        {loadingStates?.products ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((item) => (
                                    <div key={item} className="bg-white rounded-lg shadow animate-pulse">
                                        <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                                        <div className="p-4">
                                            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : pagination?.data?.length === 0 ? (
                            <div className="text-center py-20">
                                <h2 className="text-4xl font-bold text-gray-700 mb-3">Nothing has been found</h2>
                                <p className="text-gray-500 mb-6">Try searching for something else</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                                {pagination?.data?.map((product: Product, index: number) => (
                                    <Card item={product} key={index} />
                                ))}
                            </div>
                        )}
                        {/* Pagination */}
                        {renderPagination()}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Shop Header */}
            {renderShopHeader()}
            {/* Main Content */}
            {renderMainContent()}
        </div>
    );
};

const ShopProduct = () => {
    return (
        <Suspense fallback={<LoadingSkeleton />}>
            <ShopProductContent />
        </Suspense>
    );
};

export default ShopProduct;