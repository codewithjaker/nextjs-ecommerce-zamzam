/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { IoStarOutline, IoStarHalf, IoStar, IoFilter } from "react-icons/io5";
import { Suspense, useEffect, useState, useRef, useCallback } from "react";
import { AppDispatch, RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "next/navigation";
import { fetchProducts, singleGroup } from "@/store/slices/homeSlice";
import ProductImage from "@/components/common/ProductImage";

import { Product } from "@/types/home";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import * as Slider from "@radix-ui/react-slider";
import Card from "@/components/common/Card";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useRouter } from "next/navigation";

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

const ProductGridSkeleton = () => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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
);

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

// Filter Sidebar Component
const FilterSidebar = ({
  single_group,
  categoryId,
  subCategoryId,
  brandId,
  attributeValueId,
  priceRange,
  maxPrice,
  expandedCategories,
  handleCategoryClick,
  handleSubCategoryClick,
  handleBrandClick,
  setAttributeValueId,
  handlePriceRangeChange,
  handleMinPriceChange,
  handleMaxPriceChange,
  toggleCategory,
}: any) => {
  return (
    <div className="space-y-6">
      {/* Price Range Filter */}
      <div className="bg-white p-4 rounded-lg border">
        <h2 className="text-lg font-semibold mb-4">Price Range</h2>
        <div className="space-y-4">
          <Slider.Root
            className="relative flex items-center select-none touch-none w-full h-5"
            value={priceRange}
            min={1}
            max={maxPrice}
            step={100}
            onValueChange={handlePriceRangeChange}
          >
            <Slider.Track className="bg-gray-200 relative grow rounded h-2">
              <Slider.Range className="absolute bg-orange-500 rounded h-2" />
            </Slider.Track>
            <Slider.Thumb className="block w-5 h-5 bg-pink-600 rounded-full shadow hover:bg-pink-700 transition-colors" />
            <Slider.Thumb className="block w-5 h-5 bg-pink-600 rounded-full shadow hover:bg-pink-700 transition-colors" />
          </Slider.Root>
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1">
              <label className="text-xs text-gray-500">Min</label>
              <Input
                type="number"
                value={priceRange[0]}
                onChange={handleMinPriceChange}
                className="w-full"
                min={1}
                max={priceRange[1]}
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-500">Max</label>
              <Input
                type="number"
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
      <div className="bg-white p-4 rounded-lg border">
        <h2 className="text-lg font-semibold mb-4">Categories</h2>
        <div className="space-y-2 max-h-60 overflow-y-auto">
          <button
            onClick={() => handleCategoryClick(null)}
            className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${!categoryId ? "text-blue-600 font-medium" : "text-gray-700"
              }`}
          >
            All Categories
          </button>
          {single_group?.categories
            ?.filter((category: any) => !category.parent_id)
            ?.sort((a: any, b: any) => a.name.localeCompare(b.name)) // Alphabetical sort
            ?.map((category: any, index: number) => (
              <div key={index} className="space-y-1">
                <button
                  onClick={() => {
                    handleCategoryClick(category?.id);
                    if (category?.parent_category?.length > 0) {
                      toggleCategory(category.id);
                    }
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors flex justify-between items-center ${categoryId === category?.id
                      ? "text-blue-600 font-medium"
                      : "text-gray-700"
                    }`}
                >
                  <span className="flex items-center gap-2">
                    {category.name}
                  </span>
                  {category?.parent_category?.length > 0 && (
                    <span className="text-xs">
                      {expandedCategories.includes(category.id) ? "▼" : "▶"}
                    </span>
                  )}
                </button>

                {/* Subcategories */}
                {expandedCategories.includes(category.id) &&
                  category?.parent_category?.length > 0 && (
                    <div className="ml-4 space-y-1 border-l-2 border-gray-100">
                      {category.parent_category
                        .sort((a: any, b: any) => a.name.localeCompare(b.name)) // Subcategory alphabetical sort
                        .map((subCategory: any, subIndex: number) => (
                          <button
                            key={subIndex}
                            onClick={() =>
                              handleSubCategoryClick(subCategory?.id)
                            }
                            className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${subCategoryId === subCategory?.id
                                ? "text-blue-600 font-medium"
                                : "text-gray-600"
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

      {/* Brands and Attributes */}
      <div className="space-y-4">
        {/* Brands */}
        <div className="bg-white p-4 rounded-lg border">
          <h2 className="text-lg font-semibold mb-4">Brands</h2>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            <button
              onClick={() => handleBrandClick(null)}
              className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${!brandId ? "text-blue-600 font-medium" : "text-gray-700"
                }`}
            >
              All Brands
            </button>
            {single_group?.products
              ?.reduce((brands: any[], product: any) => {
                if (
                  product.brand &&
                  !brands.some((b) => b.id === product.brand.id)
                ) {
                  brands.push(product.brand);
                }
                return brands;
              }, [])
              .sort((a: any, b: any) => a.name.localeCompare(b.name)) // Brand alphabetical sort
              .map((brand: any, index: number) => (
                <button
                  key={index}
                  onClick={() => handleBrandClick(brand.id)}
                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 transition-colors ${brandId === brand.id
                      ? "text-blue-600 font-medium"
                      : "text-gray-700"
                    }`}
                >
                  {brand.name}
                </button>
              ))}
          </div>
        </div>

       
       
        {/* Attributes */}
        
      </div>

      <div>
        {single_group?.products?.[0]?.variants?.[0]?.attribute_values?.[0]
          ?.attributes && (
            <div className="bg-white p-4 rounded-lg border">
              <div className="space-y-4  overflow-y-auto">
                {Object.entries(
                  single_group.products
                    .flatMap((product: any) =>
                      product.variants.flatMap((variant: any) =>
                        variant.attribute_values.map((av: any) => ({
                          attributeName: av.attributes.name,
                          attributeId: av.attributes.id,
                          value: av.value,
                          valueId: av.id,
                        })),
                      ),
                    )
                    .reduce((acc: any, curr: any) => {
                      if (!acc[curr.attributeName]) {
                        acc[curr.attributeName] = {
                          id: curr.attributeId,
                          values: new Set(),
                        };
                      }
                      acc[curr.attributeName].values.add(
                        JSON.stringify({
                          id: curr.valueId,
                          value: curr.value,
                        }),
                      );
                      return acc;
                    }, {}),
                )
                  .sort(([aName]: [string, any], [bName]: [string, any]) =>
                    aName.localeCompare(bName))
                  .map(([attributeName, data]: [string, any], index: number) => {
                    const attributeLower = attributeName.toLowerCase();

                    // Define which attributes should be grid
                    const gridAttributes = [
                      'color', 'colour', 'couleur', 'farbe',
                      'country', 'country of origin', 'origin',
                      'generation', 'gen',
                      'network', '5g', '4g', 'connectivity',
                      'storage', 'capacity', 'memory', 'ram', 'rom',
                      'size', 'dimension', 'screen size'
                    ];

                    const isGridAttribute = gridAttributes.some(attr =>
                      attributeLower.includes(attr)
                    );

                    const valuesArray = [...data.values]
                      .map((valueStr: string) => JSON.parse(valueStr))
                      .sort((a: any, b: any) => a.value.localeCompare(b.value));

                    return (
                      <div key={index} className="space-y-2">
                        <h3 className="font-medium text-gray-900 text-sm">
                          {attributeName}
                        </h3>

                        {isGridAttribute ? (
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-60 overflow-y-auto scroll-smooth">
                            {valuesArray.map((value: any, valueIndex: number) => (
                              <button
                                key={valueIndex}
                                onClick={() => setAttributeValueId(value.id)}
                                className={`
                        flex flex-col items-center justify-center p-2 rounded-lg
                        border transition-all duration-200 text-xs font-medium
                        ${attributeValueId === value.id
                                    ? "bg-blue-50 border-blue-500 text-blue-600 shadow-sm"
                                    : "border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300"
                                  }
                      `}
                              >
                                {/* Color Indicator */}
                                {attributeLower.includes('color') && (
                                  <div className="flex items-center justify-center w-full mb-1">
                                    <div
                                      className="w-6 h-6 rounded-full border-2"
                                      style={{
                                        backgroundColor: value.value.toLowerCase(),
                                        borderColor:
                                          value.value.toLowerCase() === 'white' ||
                                            value.value.toLowerCase() === '#ffffff' ||
                                            value.value.toLowerCase() === 'ffffff' ||
                                            value.value.toLowerCase() === 'silver' ||
                                            value.value.toLowerCase() === 'gray'
                                            ? '#d1d5db'
                                            : 'transparent',
                                      }}
                                    />
                                  </div>
                                )}

                                {/* Text Content */}
                                <span className="text-center truncate w-full">
                                  {value.value}
                                </span>

                                {/* For color without circle (text only) */}
                                {attributeLower.includes('color') && valuesArray.length > 8 && (
                                  <div className="mt-1">
                                    <span className="text-[10px] opacity-75">
                                      {value.value}
                                    </span>
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="space-y-1">
                            {valuesArray.map((value: any, valueIndex: number) => (
                              <button
                                key={valueIndex}
                                onClick={() => setAttributeValueId(value.id)}
                                className={`w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm ${attributeValueId === value.id
                                  ? "text-blue-600 font-medium bg-blue-50 border border-blue-200"
                                  : "text-gray-600 border border-transparent"
                                  }`}
                              >
                                {value.value}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
      </div>
    </div>
  );
};

const GroupProductContent = () => {
  const dispatch = useDispatch<AppDispatch>();
  const route = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [pagination, setPagination] = useState<PaginationData | null>(null);
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [subCategoryId, setSubCategoryId] = useState<number | null>(null);
  const [brandId, setBrandId] = useState<number | null>(null);
  const [perPage] = useState(12);
  const [priceRange, setPriceRange] = useState([1, 10000]);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [isFetching, setIsFetching] = useState(false); // ✅ single loading flag
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const locationState = useSelector((state: RootState) => state.location);
  const searchParams = useSearchParams();
  const grouptId = searchParams?.get("gId") || null;
  const group = searchParams?.get("group") || null;
  const { single_group, loading, loadingStates, error } = useSelector(
    (state: RootState) => state.data,
  );
  const [attributeValueId, setAttributeValueId] = useState<number | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<number[]>([]);
  const [page, setPage] = useState(1);

  // ✅ Ref to track whether the group data has been loaded already
  const groupLoadedRef = useRef<string | null>(null);
  // ✅ Ref to hold the latest filter values so the effect doesn't
  //    need them as dependencies (avoids duplicate fetches)
  const filtersRef = useRef({
    page,
    categoryId,
    subCategoryId,
    brandId,
    attributeValueId,
    priceRange,
  });

  // Keep filtersRef in sync on every render (no effect needed)
  filtersRef.current = {
    page,
    categoryId,
    subCategoryId,
    brandId,
    attributeValueId,
    priceRange,
  };

  useEffect(() => {
    setIsClient(true);
  }, []);

  // ✅ Sync page from URL only on mount / URL change (no extra dep)
  useEffect(() => {
    const pageParam = searchParams?.get("page");
    if (pageParam) {
      const parsedPage = parseInt(pageParam);
      if (!isNaN(parsedPage) && parsedPage >= 1) {
        setPage(parsedPage);
      }
    } else {
      setPage(1);
    }
  }, [searchParams]);

  // ✅ Reset everything when group/gId changes
  useEffect(() => {
    setPage(1);
    setCategoryId(null);
    setSubCategoryId(null);
    setBrandId(null);
    setAttributeValueId(null);
    setPriceRange([1, 10000]);
    setExpandedCategories([]);
    setPagination(null);
    groupLoadedRef.current = null; // force re-fetch of group
  }, [grouptId, group]);

  // ✅ Fetch group data ONCE per grouptId (ref prevents duplicates)
  useEffect(() => {
    if (!grouptId || groupLoadedRef.current === grouptId) return;

    const fetchGroupData = async () => {
      try {
        groupLoadedRef.current = grouptId;
        await dispatch(singleGroup({ id: grouptId }));
      } catch (err) {
        console.error("Error fetching group data:", err);
        groupLoadedRef.current = null; // allow retry
      }
    };

    fetchGroupData();
  }, [grouptId, dispatch]);

  // ✅ Fetch products — depends only on the values that actually trigger a new fetch
  const fetchProductsData = useCallback(async () => {
    if (!grouptId || !group || !single_group?.id) return;

    setIsFetching(true);

    try {
      const {
        page: p,
        categoryId: cId,
        subCategoryId: scId,
        brandId: bId,
        attributeValueId: avId,
        priceRange: pr,
      } = filtersRef.current;

      const params: any = {
        page: p,
        per_page: perPage,
        group_id: single_group.id,
        min_price: pr[0],
        max_price: pr[1],
        group,
      };

      if (cId) params.category_id = cId;
      if (scId) params.sub_category_id = scId;
      if (bId) params.brand_id = bId;
      if (avId) params.attribute_value_id = avId;

      const productsResponse = await dispatch(fetchProducts(params));
      if (productsResponse?.payload) {
        setPagination(productsResponse.payload);
      }
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setIsFetching(false);
    }
  }, [grouptId, group, single_group?.id, perPage]);

  // ✅ This effect fires whenever a filter or page changes → triggers ONE fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProductsData();
    }, 150); // slight debounce to batch rapid state updates

    return () => clearTimeout(timer);
  }, [
    fetchProductsData,
    page,
    categoryId,
    subCategoryId,
    brandId,
    attributeValueId,
    priceRange,
  ]);

  // ─── Handlers ────────────────────────────────────────────────

  const handlePageChange = (newPage: number) => {
    if (page === newPage) return;
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });

    const params = new URLSearchParams();
    if (group) params.set("group", group);
    if (grouptId) params.set("gId", grouptId);
    params.set("page", newPage.toString());
    route.replace(`?${params.toString()}`);
  };

  const updateURLWithFiltersAndPage = (newPage: number = 1) => {
    const params = new URLSearchParams();
    if (group) params.set("group", group);
    if (grouptId) params.set("gId", grouptId);
    params.set("page", newPage.toString());
    route.replace(`?${params.toString()}`);
  };

  const handleCategoryClick = (category_id: number | null) => {
    setCategoryId((prev) => (prev === category_id ? null : category_id));
    setSubCategoryId(null);
    setAttributeValueId(null);
    setPage(1);
    updateURLWithFiltersAndPage(1);
    setIsDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubCategoryClick = (sub_category_id: number | null) => {
    setSubCategoryId((prev) =>
      prev === sub_category_id ? null : sub_category_id,
    );
    setAttributeValueId(null);
    setPage(1);
    updateURLWithFiltersAndPage(1);
    setIsDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBrandClick = (brand_id: number | null) => {
    setBrandId((prev) => (prev === brand_id ? null : brand_id));
    setPage(1);
    updateURLWithFiltersAndPage(1);
    setIsDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAttributeClick = (valueId: number | null) => {
    setAttributeValueId((prev) => (prev === valueId ? null : valueId));
    setPage(1);
    updateURLWithFiltersAndPage(1);
    setIsDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleCategory = (categoryId: number) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId],
    );
  };

  const handlePriceRangeChange = (value: number[]) => {
    setPriceRange(value);
    setPage(1);
    updateURLWithFiltersAndPage(1);
  };

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), priceRange[1]);
    setPriceRange([value, priceRange[1]]);
    setPage(1);
    updateURLWithFiltersAndPage(1);
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), priceRange[0]);
    setPriceRange([priceRange[0], value]);
    setPage(1);
    updateURLWithFiltersAndPage(1);
  };

  const resetAllFilters = () => {
    setCategoryId(null);
    setSubCategoryId(null);
    setBrandId(null);
    setAttributeValueId(null);
    setPriceRange([1, 10000]);
    setPage(1);
    updateURLWithFiltersAndPage(1);
    setIsDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ─── Pagination ──────────────────────────────────────────────

  const renderPagination = () => {
    if (!pagination || pagination.last_page <= 1) return null;

    const lastPage = pagination.last_page;

    const generatePages = () => {
      const pages: (number | string)[] = [];
      const delta = 1;

      for (let i = 1; i <= lastPage; i++) {
        if (
          i === 1 ||
          i === lastPage ||
          (i >= page - delta && i <= page + delta)
        ) {
          pages.push(i);
        } else if (i === page - delta - 1 || i === page + delta + 1) {
          pages.push("...");
        }
      }

      return pages;
    };

    return (
      <div className="flex justify-center items-center gap-2 my-8 flex-wrap">
        <Button
          variant="outline"
          className="rounded-full w-9 h-9 sm:w-10 sm:h-10 disabled:opacity-40"
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
        >
          ←
        </Button>

        <div className="flex items-center gap-1 sm:gap-2">
          {generatePages().map((p, index) =>
            p === "..." ? (
              <span key={`dots-${index}`} className="px-2 text-gray-500">
                ...
              </span>
            ) : (
              <Button
                key={p}
                variant="outline"
                onClick={() => handlePageChange(p as number)}
                className={`rounded-full w-9 h-9 sm:w-10 sm:h-10 text-sm
                ${
                  p === page
                    ? "bg-yellow-600 text-white border-yellow-600 shadow-md scale-105"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {p}
              </Button>
            ),
          )}
        </div>

        <Button
          variant="outline"
          className="rounded-full w-9 h-9 sm:w-10 sm:h-10 disabled:opacity-40"
          onClick={() => handlePageChange(page + 1)}
          disabled={page === pagination.last_page}
        >
          →
        </Button>
      </div>
    );
  };

  // ─── Product Grid ────────────────────────────────────────────

  const renderProductGrid = () => {
    // Show skeleton only while actively fetching (not after data arrived)
    if (isFetching || !pagination) {
      return <ProductGridSkeleton />;
    }

    if (!pagination.data?.length) {
      return (
        <div className="text-center py-20">
          <h2 className="text-4xl font-bold text-gray-700 mb-3">
            Nothing has been found
          </h2>
          <p className="text-gray-500 mb-6">Try searching for something else</p>
          <Button
            onClick={resetAllFilters}
            className="bg-yellow-600 hover:bg-yellow-700 text-white"
          >
            Reset All Filters
          </Button>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {pagination.data.map((product: Product, index: number) => (
          <Card item={product} key={index} />
        ))}
      </div>
    );
  };

  // ─── Group Header ────────────────────────────────────────────

  const renderGroupHeader = () => {
    if (!isClient || !single_group) return null;
    return (
      <div className="container mx-auto px-4 pb-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-shrink-0 w-40 h-40 relative">
              <ProductImage
                product={single_group?.image || ""}
                width={500}
                height={500}
                className="rounded-lg"
              />
            </div>
            <div className="flex-grow">
              <h1 className="text-2xl font-semibold mb-2">
                {single_group?.name || ""}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex text-yellow-400">
                    {[...Array(Math.floor(single_group?.rating || 0))].map(
                      (_, i) => (
                        <IoStar key={i} />
                      ),
                    )}
                    {(single_group?.rating || 0) % 1 >= 0.5 && <IoStarHalf />}
                    {[...Array(5 - Math.ceil(single_group?.rating || 0))].map(
                      (_, i) => (
                        <IoStarOutline key={i} />
                      ),
                    )}
                  </div>
                  <span>({single_group?.rating || 0} Reviews)</span>
                </div>
                <span>•</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ─── Main Content ────────────────────────────────────────────

  const renderMainContent = () => {
    if (!isClient) return null;
    return (
      <div className="max-w-[98%] mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Desktop Sidebar */}
          <div className="hidden md:block md:w-1/4 lg:w-1/5">
            {(categoryId ||
              subCategoryId ||
              brandId ||
              attributeValueId ||
              priceRange[0] > 1 ||
              priceRange[1] < 10000) && (
              <div className="mb-4">
                <Button
                  onClick={resetAllFilters}
                  variant="outline"
                  className="w-full text-red-600 border-red-200 hover:bg-red-50"
                >
                  Reset All Filters
                </Button>
              </div>
            )}
            <FilterSidebar
              single_group={single_group}
              categoryId={categoryId}
              subCategoryId={subCategoryId}
              brandId={brandId}
              attributeValueId={attributeValueId}
              priceRange={priceRange}
              maxPrice={maxPrice}
              expandedCategories={expandedCategories}
              handleCategoryClick={handleCategoryClick}
              handleSubCategoryClick={handleSubCategoryClick}
              handleBrandClick={handleBrandClick}
              setAttributeValueId={handleAttributeClick}
              handlePriceRangeChange={handlePriceRangeChange}
              handleMinPriceChange={handleMinPriceChange}
              handleMaxPriceChange={handleMaxPriceChange}
              toggleCategory={toggleCategory}
            />
          </div>

          {/* Mobile Filter Button */}
          <div className="md:hidden mb-4 flex gap-2">
            <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
              <SheetTrigger asChild>
                <Button className="flex-1 flex items-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white">
                  <IoFilter className="w-4 h-4" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-[85vw] max-w-md overflow-y-auto"
              >
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  {(categoryId ||
                    subCategoryId ||
                    brandId ||
                    attributeValueId ||
                    priceRange[0] > 1 ||
                    priceRange[1] < 10000) && (
                    <div className="mb-4">
                      <Button
                        onClick={resetAllFilters}
                        variant="outline"
                        className="w-full text-red-600 border-red-200 hover:bg-red-50"
                      >
                        Reset All Filters
                      </Button>
                    </div>
                  )}
                  <FilterSidebar
                    single_group={single_group}
                    categoryId={categoryId}
                    subCategoryId={subCategoryId}
                    brandId={brandId}
                    attributeValueId={attributeValueId}
                    priceRange={priceRange}
                    maxPrice={maxPrice}
                    expandedCategories={expandedCategories}
                    handleCategoryClick={handleCategoryClick}
                    handleSubCategoryClick={handleSubCategoryClick}
                    handleBrandClick={handleBrandClick}
                    setAttributeValueId={handleAttributeClick}
                    handlePriceRangeChange={handlePriceRangeChange}
                    handleMinPriceChange={handleMinPriceChange}
                    handleMaxPriceChange={handleMaxPriceChange}
                    toggleCategory={toggleCategory}
                  />
                </div>
              </SheetContent>
            </Sheet>

            {(categoryId ||
              subCategoryId ||
              brandId ||
              attributeValueId ||
              priceRange[0] > 1 ||
              priceRange[1] < 10000) && (
              <Button
                onClick={resetAllFilters}
                variant="outline"
                className="text-red-600 border-red-200 hover:bg-red-50"
              >
                Reset
              </Button>
            )}
          </div>

          {/* Product Grid */}
          <div className="w-full md:w-3/4 lg:w-4/5">
            {/* Active filter badges */}
            {(categoryId || subCategoryId || brandId || attributeValueId) && (
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <h3 className="text-sm font-medium text-gray-700 mb-2">
                  Active Filters:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categoryId && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      Category:{" "}
                      {
                        single_group?.categories?.find(
                          (c: any) => c.id === categoryId,
                        )?.name
                      }
                      <button
                        onClick={() => handleCategoryClick(null)}
                        className="ml-1 text-blue-600 hover:text-blue-800"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {subCategoryId && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Subcategory:{" "}
                      {
                        single_group?.categories
                          ?.flatMap((c: any) => c.parent_category || [])
                          .find((sc: any) => sc.id === subCategoryId)?.name
                      }
                      <button
                        onClick={() => handleSubCategoryClick(null)}
                        className="ml-1 text-green-600 hover:text-green-800"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {brandId && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      Brand:{" "}
                      {
                        single_group?.products?.find(
                          (p: any) => p.brand?.id === brandId,
                        )?.brand?.name
                      }
                      <button
                        onClick={() => handleBrandClick(null)}
                        className="ml-1 text-purple-600 hover:text-purple-800"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {attributeValueId && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                      Attribute
                      <button
                        onClick={() => handleAttributeClick(null)}
                        className="ml-1 text-orange-600 hover:text-orange-800"
                      >
                        ×
                      </button>
                    </span>
                  )}
                </div>
              </div>
            )}

            {renderProductGrid()}
            {renderPagination()}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {renderGroupHeader()}
      {renderMainContent()}
    </div>
  );
};

const GroupProduct = () => {
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <GroupProductContent />
    </Suspense>
  );
};

export default GroupProduct;
