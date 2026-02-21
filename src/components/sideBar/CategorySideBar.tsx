/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef, useState } from "react";
import {
  BsArrowRight,
  BsChevronDown,
  BsChevronUp,
  BsChevronRight,
} from "react-icons/bs";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "../ui/sheet";
import Link from "next/link";
import { FaSearch, FaTimes, FaAngleDoubleRight } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { fetchGroups } from "@/store/slices/homeSlice";
import ProductImage from "../common/ProductImage";
import { HiOutlineViewGrid, HiChevronDoubleRight } from "react-icons/hi";
import {
  MdOutlineCategory,
  MdOutlineExpandMore,
  MdOutlineExpandLess,
} from "react-icons/md";
import { FiGrid, FiChevronDown, FiMoreHorizontal } from "react-icons/fi";

export function Category() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [openSubcategories, setOpenSubcategories] = useState<{
    [key: string]: boolean;
  }>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<any | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hoveredNested, setHoveredNested] = useState<string | null>(null);

  const dispatch = useDispatch<AppDispatch>();
  const groups = useSelector((state: RootState) => state.data.groups);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    dispatch(fetchGroups());
  }, [dispatch]);

  useEffect(() => {
    if (groups.length > 0 && !activeCategory) {
      setActiveCategory(groups[0]);
    }
  }, [groups]);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Check if click is outside both dropdown and trigger button
      if (
        dropdownOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  const toggleCategory = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  const toggleSubcategory = (categoryId: string) => {
    setOpenSubcategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const handleCategoryHover = (category: any) => {
    setActiveCategory(category);
  };

  const closeSheet = () => {
    // Function to close sheet if needed
  };

  const filteredCategories = groups.filter((category) =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const countTotalSubcategories = (categories: any[]): number => {
    if (!categories) return 0;
    let count = 0;
    categories.forEach((cat) => {
      count++;
      if (cat.parent_category?.length > 0) {
        count += countTotalSubcategories(cat.parent_category);
      }
    });
    return count;
  };

  // Beautiful nested mobile categories with better visual hierarchy
  const renderBeautifulMobileNested = (categories: any[], level = 0) => {
    return categories.map((cat: any) => (
      <div
        key={cat.id}
        className={`relative ${level > 0 ? "ml-4 pl-3 border-l-2 border-yellow-100" : ""}`}
      >
        {/* Connector line for visual hierarchy */}
        {level > 0 && (
          <div className="absolute left-[-2px] top-4 w-[2px] h-[calc(100%-2rem)] bg-gradient-to-b from-yellow-200 to-transparent"></div>
        )}

        <div
          className={`flex items-center justify-between py-2 px-2 hover:bg-gradient-to-r hover:from-yellow-50 hover:to-white rounded-lg transition-all duration-200 group ${level % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}
        >
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div className="relative">
              {cat.image && (
                <ProductImage
                  product={cat.image}
                  height={32}
                  width={32}
                  className="w-8 h-8 object-contain rounded-lg border border-gray-200 group-hover:border-yellow-300 transition-colors"
                />
              )}
              {/* Level indicator badge */}
              {level > 0 && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-[8px] text-white font-bold">
                    L{level}
                  </span>
                </div>
              )}
            </div>
            <Link
              href={`/items?title=${cat.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}&cId=${cat.id}`}
              className="flex-1 min-w-0"
              onClick={closeSheet}
            >
              <span
                className={`font-medium hover:text-yellow-600 truncate block ${level === 0 ? "text-gray-800" : level === 1 ? "text-gray-700" : "text-gray-600"}`}
              >
                {cat.name}
              </span>
              {cat.parent_category?.length > 0 && (
                <p className="text-[10px] text-gray-400 mt-0.5">
                  Contains {cat.parent_category.length} subcategories
                </p>
              )}
            </Link>
          </div>

          {cat.parent_category?.length > 0 && (
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleSubcategory(cat.id);
              }}
              className="p-1.5 hover:bg-blue-100 hover:text-yellow-600 rounded-full transition-colors relative group/btn"
            >
              <div className="flex items-center gap-1">
                <span className="text-xs font-semibold text-white bg-gradient-to-r from-yellow-500 to-yellow-600 px-2 py-0.5 rounded-full">
                  {cat.parent_category.length}
                </span>
                {openSubcategories[cat.id] ? (
                  <MdOutlineExpandLess className="text-yellow-600" size={16} />
                ) : (
                  <MdOutlineExpandMore
                    className="text-gray-400 group-hover/btn:text-yellow-600"
                    size={16}
                  />
                )}
              </div>
            </button>
          )}
        </div>

        {/* Beautiful nested expansion */}
        {cat.parent_category?.length > 0 && openSubcategories[cat.id] && (
          <div className="mt-1.5 ml-1 relative">
            <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-yellow-300 to-yellow-100"></div>
            <div className="pl-4">
              {renderBeautifulMobileNested(cat.parent_category, level + 1)}
            </div>
          </div>
        )}
      </div>
    ));
  };

  // Beautiful desktop nested categories with hover effects
  const renderBeautifulDesktopNested = (
    categories: any[],
    level = 0,
    parentId?: string | undefined,
  ) => {
    return categories.map((sub: any) => (
      <div
        key={sub.id}
        className={`relative group/nested ${level > 0 ? "ml-3 pl-3 border-l border-yellow-200 hover:border-yellow-400" : ""}`}
        onMouseEnter={() => setHoveredNested(sub.id)}
        onMouseLeave={() => setHoveredNested(null)}
      >
        {/* Visual connector line */}
        {level > 0 && (
          <div className="absolute left-[-1px] top-5 w-[2px] h-[calc(100%-1.5rem)] bg-gradient-to-b from-yellow-300 via-blue-200 to-transparent group-hover/nested:from-yellow-400"></div>
        )}

        <div
          className={`flex items-center justify-between p-2.5 rounded-lg transition-all duration-200 hover:shadow-sm ${
            level === 0
              ? "bg-white border border-gray-200 hover:border-yellow-300 hover:bg-blue-50/50"
              : level === 1
                ? "bg-gray-50/80 hover:bg-blue-50/80"
                : "bg-gray-50/60 hover:bg-blue-50/60"
          }`}
        >
          <Link
            href={`/items?title=${sub?.name?.toLowerCase().replace(/[^a-z0-9]+/g, "-")}&cId=${sub.id}`}
            className="flex items-center gap-3 flex-1 min-w-0 group/link"
            onClick={() => setDropdownOpen(false)}
          >
            <div className="relative">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
                  level === 0
                    ? "bg-white border border-gray-200 group-hover/link:border-blue-300"
                    : level === 1
                      ? "bg-blue-50 border border-blue-100"
                      : "bg-blue-100/50 border border-blue-100/50"
                }`}
              >
                {sub.image ? (
                  <ProductImage
                    product={sub.image}
                    height={32}
                    width={32}
                    className="w-8 h-8 object-contain"
                  />
                ) : (
                  <MdOutlineCategory
                    className={`${
                      level === 0
                        ? "text-gray-400"
                        : level === 1
                          ? "text-yellow-400"
                          : "text-yellow-300"
                    }`}
                  />
                )}
              </div>
              {/* Level indicator */}
              {/* {level > 0 && (
                <div
                  className={`absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center shadow-sm ${
                    level === 1
                      ? "bg-yellow-500"
                      : level === 2
                        ? "bg-yellow-400"
                        : "bg-yellow-300"
                  }`}
                >
                  <span className="text-[9px] text-white font-bold">
                    {level}
                  </span>
                </div>
              )} */}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className={`font-medium truncate ${
                    level === 0
                      ? "text-gray-800 text-sm"
                      : level === 1
                        ? "text-gray-700 text-sm"
                        : "text-gray-600 text-xs"
                  } group-hover/link:text-yellow-600`}
                >
                  {sub.name}
                </span>
                {level > 0 && (
                  <HiChevronDoubleRight
                    className="text-gray-300 group-hover/link:text-yellow-400 flex-shrink-0"
                    size={12}
                  />
                )}
              </div>

              {sub.parent_category?.length > 0 && (
                <div className="flex items-center gap-1.5 mt-1">
                  <div className="flex items-center gap-1">
                    <div className="flex -space-x-1">
                      {[...Array(Math.min(3, sub.parent_category.length))].map(
                        (_, i) => (
                          <div
                            key={i}
                            className="w-4 h-4 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full border border-white"
                          ></div>
                        ),
                      )}
                    </div>
                    <span className="text-[10px] text-gray-500 font-medium">
                      {sub.parent_category.length} nested
                    </span>
                  </div>
                </div>
              )}
            </div>
          </Link>

          {sub.parent_category?.length > 0 && (
            <div className="flex items-center gap-1 ml-2">
              <button
                onClick={() => toggleSubcategory(sub.id)}
                className={`p-1.5 rounded-lg transition-all duration-200 flex items-center gap-1 ${
                  openSubcategories[sub.id]
                    ? "bg-blue-100 text-yellow-600"
                    : "hover:bg-blue-100 hover:text-yellow-600 text-gray-400"
                }`}
              >
                {/* <span className="text-xs font-semibold bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-2 py-0.5 rounded-full">
                                    {sub.parent_category.length}
                                </span> */}
                {openSubcategories[sub.id] ? (
                  <BsChevronUp size={12} className="text-yellow-600" />
                ) : (
                  <BsChevronDown size={12} />
                )}
              </button>

              {/* Quick view button on hover */}
              {hoveredNested === sub.id && (
                <button className="p-1.5 text-gray-400 hover:text-yellow-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <FiMoreHorizontal size={14} />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Beautiful expanded nested section */}
        {sub.parent_category?.length > 0 && openSubcategories[sub.id] && (
          <div className="mt-2 ml-2 relative">
            {/* Decorative background for nested section */}
            <div className="absolute left-0 right-0 top-0 bottom-0 bg-gradient-to-r from-blue-50/30 to-transparent rounded-lg -z-10"></div>

            {/* Nested header */}
            <div className="flex items-center gap-2 mb-2 pl-1">
              <div className="w-6 h-6 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center">
                <FaAngleDoubleRight className="text-white text-xs" />
              </div>
              <span className="text-xs font-semibold text-gray-700">
                More in {sub.name}
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-blue-200 to-transparent ml-2"></div>
            </div>

            {/* Nested items */}
            <div className="space-y-1.5 pl-1">
              {renderBeautifulDesktopNested(
                sub.parent_category,
                level + 1,
                sub.id,
              )}
            </div>
          </div>
        )}
      </div>
    ));
  };

  // Get top-level categories
  const getTopLevelCategories = (categories: any[]) => {
    return categories?.filter((cat) => cat.parent_id === null) || [];
  };

  return (
    <>
      {/* Mobile Version */}
      <div className="block md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <button className="p-2 bg-gradient-to-r from-yellow-600 to-yellow-700 text-white rounded-lg shadow-sm hover:shadow transition-all duration-200">
              <HiOutlineViewGrid className="text-xl" />
            </button>
          </SheetTrigger>

          <SheetContent side="left" className="w-[300px] p-0 overflow-hidden">
            {/* Header with gradient */}
            <div className="sticky top-0 z-10 bg-gradient-to-r from-yellow-600 to-yellow-700 text-white p-4">
              <div className="flex justify-between items-center">
                <SheetHeader className="m-0">
                  <SheetTitle className="text-white text-lg font-bold flex items-center gap-2">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <FiGrid className="text-white" />
                    </div>
                    Browse Categories
                  </SheetTitle>
                </SheetHeader>
                <SheetClose asChild>
                  <button className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10">
                    <FaTimes size={18} />
                  </button>
                </SheetClose>
              </div>

              {/* Search */}
              <div className="mt-4">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search categories..."
                    className="w-full px-4 py-2.5 pl-11 text-sm bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                  />
                  <FaSearch className="absolute left-3.5 top-3 text-white/60" />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-2.5 text-white/60 hover:text-white"
                    >
                      <FaTimes size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Category List with beautiful nested */}
            <div className="p-3 overflow-y-auto max-h-[calc(100vh-140px)]">
              {filteredCategories.map((group, index) => (
                <div key={group?.id} className="mb-3 last:mb-0">
                  <div className="bg-white border border-gray-200 rounded-xl p-3 hover:border-blue-300 hover:shadow-sm transition-all duration-200">
                    <div className="flex items-center justify-between mb-2">
                      <Link
                        href={`/groupProduct?group=${group?.name?.toLowerCase().replace(/[^a-z0-9]+/g, "-")}&gId=${group?.id}`}
                        className="flex items-center gap-3 group"
                      >
                        <div className="w-12 h-12 bg-gradient-to-br from-yellow-50 to-white border border-yellow-100 rounded-lg flex items-center justify-center p-1.5">
                          <ProductImage
                            product={group?.image || ""}
                            height={40}
                            width={40}
                            className="w-10 h-10 object-contain"
                          />
                        </div>
                        <div>
                          <span className="font-bold text-gray-900 group-hover:text-yellow-600">
                            {group.name}
                          </span>
                          {/* {group.categories?.length > 0 && (
                                                        <p className="text-xs text-gray-500 mt-0.5">
                                                            {countTotalSubcategories(group.categories)} items
                                                        </p>
                                                    )} */}
                        </div>
                      </Link>

                      {group.categories?.length > 0 && (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            toggleCategory(index);
                          }}
                          className="p-2 hover:bg-blue-50 hover:text-yellow-600 rounded-lg transition-colors flex items-center gap-1.5"
                        >
                          {/* <span className="text-xs font-semibold bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-2 py-1 rounded-full">
                                                        {countTotalSubcategories(group.categories)}
                                                    </span> */}
                          {openIndex === index ? (
                            <MdOutlineExpandLess className="text-yellow-600" />
                          ) : (
                            <MdOutlineExpandMore className="text-gray-400" />
                          )}
                        </button>
                      )}
                    </div>

                    {/* Beautiful nested categories */}
                    {openIndex === index && group.categories && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <div className="pl-2">
                          {renderBeautifulMobileNested(
                            getTopLevelCategories(group.categories),
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Version */}
      <div className="hidden md:block relative" ref={dropdownRef}>
        {/* Beautiful Button */}
        <button
          ref={triggerRef}
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="relative px-6 py-3 bg-gradient-to-r from-yellow-600 via-yellow-600 to-yellow-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] flex items-center gap-2 group"
        >
          <div className="relative">
            <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <FiGrid className="text-white text-sm" />
            </div>
            <div className="absolute -inset-1 bg-white/10 rounded-lg blur-sm group-hover:blur-md transition-all duration-300"></div>
          </div>
          <span className="relative z-10">Categories</span>
          <FiChevronDown
            className={`relative z-10 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
        </button>

        {/* Beautiful Dropdown with nested categories */}
        {dropdownOpen && (
          <div
            className="absolute left-0 mt-2 w-[1000px] max-w-[95vw] h-[650px] bg-white border border-gray-200 shadow-2xl rounded-2xl z-50 flex overflow-hidden backdrop-blur-sm bg-white/95"
            // Removed onMouseLeave handler - now closes only on outside click
          >
            {/* Left Categories Panel */}
            <div className="w-2/4 bg-gradient-to-b from-blue-50/50 to-white border-r border-gray-200 overflow-y-auto">
              <div className="sticky top-0 bg-gradient-to-r from-yellow-600 to-yellow-700 text-white p-4">
                <h4 className="text-sm font-bold flex items-center gap-2">
                  <div className="w-6 h-6 bg-white/20 rounded flex items-center justify-center">
                    <MdOutlineCategory />
                  </div>
                  ALL CATEGORIES
                </h4>
              </div>
              <div className="p-2">
                {groups.map((cat) => (
                  <div
                    key={cat.id}
                    onMouseEnter={() => handleCategoryHover(cat)}
                    onClick={() => setActiveCategory(cat)}
                    className={`mb-1 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                      activeCategory?.id === cat.id
                        ? "bg-gradient-to-r from-yellow-50 to-yellow-100 border-l-4 border-yellow-500 shadow-sm"
                        : "hover:bg-gray-100/80 hover:border-l-2 hover:border-yellow-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            activeCategory?.id === cat.id
                              ? "bg-white border border-blue-200"
                              : "bg-gray-100"
                          }`}
                        >
                          {cat.image && (
                            <ProductImage
                              product={cat.image}
                              height={32}
                              width={32}
                              className="w-8 h-8 object-contain"
                            />
                          )}
                        </div>
                        <div>
                          <span
                            className={`font-medium block ${
                              activeCategory?.id === cat.id
                                ? "text-blue-700"
                                : "text-gray-800"
                            }`}
                          >
                            {cat.name}
                          </span>
                          {/* {cat.categories?.length > 0 && (
                                                        <span className="text-[10px] text-gray-500 mt-0.5 block">
                                                            {countTotalSubcategories(cat.categories)} items
                                                        </span>
                                                    )} */}
                        </div>
                      </div>
                      {/* {cat.categories?.length > 0 && (
                                                <BsChevronRight className={`text-sm ${activeCategory?.id === cat.id ? 'text-yellow-500' : 'text-gray-400'
                                                    }`} />
                                            )} */}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content Panel with beautiful nested */}
            <div className="w-3/4 p-5 overflow-y-auto">
              {activeCategory ? (
                <div>
                  {/* Header */}
                  <div className="mb-6 pb-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className="w-16 h-16 bg-gradient-to-br from-yellow-100 to-white border-2 border-yellow-200 rounded-xl flex items-center justify-center p-2">
                            <ProductImage
                              product={activeCategory?.image || ""}
                              height={56}
                              width={56}
                              className="w-14 h-14 object-contain"
                            />
                          </div>
                          {/* <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
                            <span className="text-xs text-white font-bold">
                              {countTotalSubcategories(
                                activeCategory.categories || [],
                              )}
                            </span>
                          </div> */}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">
                            {activeCategory.name}
                          </h3>
                          {/* <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                            <span className="flex items-center gap-1">
                              <MdOutlineCategory className="text-yellow-500" />
                              {activeCategory.categories?.length || 0} main
                              categories
                            </span>
                            <span className="text-gray-300">•</span>
                            <span className="text-yellow-600 font-medium">
                              {countTotalSubcategories(
                                activeCategory.categories || [],
                              )}{" "}
                              total items
                            </span>
                          </p> */}
                        </div>
                      </div>
                      <Link
                        href={`/groupProduct?group=${activeCategory?.name?.toLowerCase().replace(/[^a-z0-9]+/g, "-")}&gId=${activeCategory?.id}`}
                        className="px-4 py-2 bg-gradient-to-r from-yellow-600 to-yellow-700 text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center gap-2"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <span className="text-sm font-medium">
                          View All Product
                        </span>
                        <BsArrowRight />
                      </Link>
                    </div>
                  </div>

                  {/* Beautiful Nested Categories */}
                  {activeCategory.categories?.length > 0 ? (
                    <div>
                      <div className="mb-4">
                        <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                          <span className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-3 py-1 rounded-full text-sm">
                            categories
                          </span>
                          <span className="text-gray-400">→</span>
                          <span className="text-gray-600">
                            Explore nested hierarchy
                          </span>
                        </h4>
                      </div>

                      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                        {renderBeautifulDesktopNested(
                          getTopLevelCategories(activeCategory.categories),
                        )}
                      </div>

                      {/* Visual Hierarchy Legend */}
                      <div className="mt-6 pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <div className="flex items-center gap-1.5">
                            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                            <span>Level 1</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                            <span>Level 2</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div className="w-3 h-3 bg-yellow-300 rounded-full"></div>
                            <span>Level 3+</span>
                          </div>
                          <div className="ml-auto text-blue-600 font-medium">
                            Click numbers to expand/collapse
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <div className="w-20 h-20 bg-gradient-to-br from-yellow-50 to-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <MdOutlineCategory className="text-gray-400 text-3xl" />
                      </div>
                      <p className="text-gray-500 text-lg font-medium">
                        No subcategories available
                      </p>
                      <p className="text-sm text-gray-400 mt-2">
                        This category doesn&apos;t have any nested subcategories
                        yet.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <MdOutlineCategory className="text-gray-400 text-2xl" />
                    </div>
                    <p className="text-gray-500 text-lg font-medium">
                      Select a category
                    </p>
                    <p className="text-sm text-gray-400 mt-2">
                      Hover over categories on the left to see nested hierarchy
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
