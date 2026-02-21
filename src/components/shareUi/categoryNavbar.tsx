/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { BsChevronDown } from "react-icons/bs";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import ProductImage from "../common/ProductImage";
import {
  Store,
  ShoppingBag,
  ShoppingBasket,
  ShoppingCart,
  Laptop,
  Smartphone,
  Watch,
  Shirt,
  Utensils,
  Heart,
  Gift,
  Gamepad2,
  BookOpen,
  Music,
  Camera,
  Car,
  Flower2,
  Dumbbell,
  Baby,
  Briefcase,
  Palette,
  TreePine,
  Coffee,
  Grid3x3,
  Sparkles,
  Menu,
} from "lucide-react";

/* ---------------- ICON MAP ---------------- */
const iconMap: Record<string, any> = {
  user: Store,
  restaurant: Utensils,
  cart: ShoppingCart,
  bag: ShoppingBag,
  basket: ShoppingBasket,
  store: Store,
  laptop: Laptop,
  desktop: Laptop,
  tablet: Smartphone,
  mobile: Smartphone,
  watch: Watch,
  heart: Heart,
  gift: Gift,
  game: Gamepad2,
  book: BookOpen,
  music: Music,
  camera: Camera,
  car: Car,
  flower: Flower2,
  dumbbell: Dumbbell,
  baby: Baby,
  briefcase: Briefcase,
  palette: Palette,
  tree: TreePine,
  coffee: Coffee,
  tshirt: Shirt,
};

const getIcon = (iconName: string) => iconMap[iconName] || Store;

/* ---------------- COMPONENT ---------------- */
const MegaNavbar = () => {
  const { groups } = useSelector((state: RootState) => state.data);

  const [openGroup, setOpenGroup] = useState<number | null>(null);
  const [dropdownStyle, setDropdownStyle] = useState<React.CSSProperties>({});
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navItemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const calculateDropdownPosition = (index: number) => {
    const navItem = navItemRefs.current[index];

    if (!navItem) return;

    const navItemRect = navItem.getBoundingClientRect();
    const viewportWidth = window.innerWidth;

    const DROPDOWN_WIDTH = 900;
    const MIN_MARGIN = 20;

    // Calculate center position relative to viewport
    const navItemCenter = navItemRect.left + navItemRect.width / 2;

    // Start with centered position
    let leftPosition = navItemCenter - DROPDOWN_WIDTH / 2;

    // Adjust if goes off left screen
    if (leftPosition < MIN_MARGIN) {
      leftPosition = MIN_MARGIN;
    }

    // Adjust if goes off right screen
    if (leftPosition + DROPDOWN_WIDTH > viewportWidth - MIN_MARGIN) {
      leftPosition = viewportWidth - DROPDOWN_WIDTH - MIN_MARGIN;
    }

    // For very small screens, make dropdown full width
    const maxDropdownWidth = Math.min(
      DROPDOWN_WIDTH,
      viewportWidth - 2 * MIN_MARGIN,
    );

    setDropdownStyle({
      left: `${leftPosition}px`,
      top: `${navItemRect.bottom}px`,
      width: `${maxDropdownWidth}px`,
      maxWidth: `calc(100vw - ${2 * MIN_MARGIN}px)`,
      position: "fixed",
      animation: "fadeInDown 0.2s ease-out",
    });
  };

  const handleMouseEnter = (index: number) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    setOpenGroup(index);

    // Calculate position after state update
    setTimeout(() => {
      calculateDropdownPosition(index);
    }, 10);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenGroup(null);
      setDropdownStyle({});
    }, 200);
  };

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (openGroup !== null) {
        calculateDropdownPosition(openGroup);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [openGroup]);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const formatUrl = (name: string, id: string) =>
    `/groupProduct?group=${name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")}&gId=${id}`;

  // Add CSS animation for dropdown
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @keyframes fadeInDown {
        from {
          opacity: 0;
          transform: translateY(-10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <>
      <nav className="bg-white  sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-3 sm:px-4">
          {/* ================= DESKTOP NAV ================= */}
          <div className="hidden lg:block">
            <div className="relative">
              <ul className="flex items-center justify-center gap-4">
                {groups?.slice(0, 7).map((group, gIndex) => {
                  const IconComponent = getIcon(group?.icon);
                  const topCategories =
                    group.categories?.filter(
                      (cat: any) => cat.parent_id === null,
                    ) || [];

                  return (
                    <li
                      key={group.id}
                      className="relative"
                      ref={(el) => {
                        navItemRefs.current[gIndex] = el;
                      }}
                      onMouseEnter={() => handleMouseEnter(gIndex)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {/* ---------- TOP ITEM ---------- */}
                      <div className="relative">
                        <Link
                          href={formatUrl(group.name, group.id)}
                          className="flex items-center gap-2 py-4 px-2 text-gray-800 hover:text-yellow-600 transition group"
                        >
                          {/* Group Image - FIXED */}
                          {group.image ? (
                            <div className="w-5 h-5 relative overflow-hidden rounded">
                              <ProductImage
                                product={group.image}
                                height={20}
                                width={20}
                                className="object-cover"
                              />
                            </div>
                          ) : (
                            <IconComponent size={16} />
                          )}
                          <span className="text-sm font-medium whitespace-nowrap">
                            {group.name}
                          </span>
                          {topCategories.length > 0 && (
                            <BsChevronDown
                              size={10}
                              className={`transition-transform duration-200 ${
                                openGroup === gIndex ? "rotate-180" : ""
                              }`}
                            />
                          )}
                        </Link>

                        {/* Active indicator */}
                        {openGroup === gIndex && (
                          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-600"></div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* ---------- SINGLE DROPDOWN (Shared for all items) ---------- */}
              {openGroup !== null && (
                <div
                  ref={dropdownRef}
                  className="fixed bg-white border rounded-2xl shadow-2xl z-[100] overflow-hidden"
                  style={dropdownStyle}
                  onMouseEnter={() => {
                    if (timeoutRef.current) {
                      clearTimeout(timeoutRef.current);
                    }
                  }}
                  onMouseLeave={handleMouseLeave}
                >
                  {(() => {
                    const group = groups[openGroup];
                    const IconComponent = getIcon(group?.icon);
                    const topCategories =
                      group.categories?.filter(
                        (cat: any) => cat.parent_id === null,
                      ) || [];

                    return (
                      <div className="p-6">
                        <div className="flex justify-between items-center mb-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center overflow-hidden">
                              {/* Dropdown er image - FIXED */}
                              {group.image ? (
                                <div className="w-full h-full relative">
                                  <ProductImage
                                    product={group.image}
                                    height={80}
                                    width={80}
                                    className="object-cover"
                                  />
                                </div>
                              ) : (
                                <IconComponent size={26} />
                              )}
                            </div>
                            <div>
                              <h3 className="text-lg font-bold">
                                {group.name}
                              </h3>
                              <p className="text-sm text-gray-500">
                                Browse categories
                              </p>
                            </div>
                          </div>

                          <Link
                            href={formatUrl(group.name, group.id)}
                            className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors"
                            onClick={() => setOpenGroup(null)}
                          >
                            <Sparkles size={16} />
                            Shop Now
                          </Link>
                        </div>

                        {topCategories.length > 0 ? (
                          <div className="grid grid-cols-4 gap-6 max-h-[360px] overflow-y-auto pr-2">
                            {topCategories.map((cat: any) => (
                              <Link
                                key={cat.id}
                                href={`/items?cId=${cat.id}`}
                                className="p-3 rounded-xl hover:bg-yellow-50 transition-colors"
                                onClick={() => setOpenGroup(null)}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="w-9 h-9  rounded-lg flex items-center justify-center">
                                    {cat.image ? (
                                      <div className="w-10 h-10 relative">
                                        <ProductImage
                                          product={cat.image}
                                          height={54}
                                          width={54}
                                          className="object-cover"
                                        />
                                      </div>
                                    ) : (
                                      <Grid3x3 size={16} />
                                    )}
                                  </div>
                                  <div>
                                    <p className="font-medium text-sm">
                                      {cat.name}
                                    </p>
                                    {cat.product_count > 0 && (
                                      <p className="text-xs text-gray-500">
                                        {cat.product_count} items
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-10 text-gray-500">
                            No categories available
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>

          {/* ================= MOBILE HEADER ================= */}
          <div className="lg:hidden flex items-center justify-between py-3">
            <button className="w-10 h-10 rounded-lg bg-yellow-600 text-white flex items-center justify-center">
              <Menu size={20} />
            </button>
            <span className="font-bold">Categories</span>
            <div className="w-10 h-10"></div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default MegaNavbar;
