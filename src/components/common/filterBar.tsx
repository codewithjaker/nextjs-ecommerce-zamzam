"use client";

import React, { useState } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";

interface FilterSidebarProps {
     onPriceChange: (min: string, max: string) => void;
     priceRange: { min: string; max: string };
}
export default function FilterSidebar({ onPriceChange, priceRange }: FilterSidebarProps) {
     const [isOpen, setIsOpen] = useState(false);

     return (
          <div className="flex min-h-screen">
               {/* Mobile Filter Button (Hidden in md+ screens) */}
               <div className="block md:hidden p-4">
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                         <SheetTrigger asChild>
                              <Button className="rounded-2xl mt-[21px]" variant="outline" onClick={() => setIsOpen(true)}>
                                   Filters
                              </Button>
                         </SheetTrigger>
                         <SheetContent
                              side="left"
                              className="w-64 p-4 !z-[1050] max-h-[100vh] overflow-y-auto"
                         >
                              <SheetHeader>
                                   <SheetTitle>Filters</SheetTitle>
                              </SheetHeader>
                              <FilterContent onPriceChange={onPriceChange} priceRange={priceRange} />
                         </SheetContent>
                    </Sheet>
               </div>

               {/* Sidebar (Always Visible in md+ Screens) */}
               <div
                    className="d-none d-md-flex flex-column ms-3 mt-20 h-full border rounded p-3 bg-white "
                    style={{ zIndex: 1050, position: "relative", overflowY: "auto", width: "16rem" }}
               >
                    <FilterContent onPriceChange={onPriceChange} priceRange={priceRange} />
               </div>
          </div>
     );
}

// Filter Sidebar Content Component
function FilterContent({ onPriceChange, priceRange }: FilterSidebarProps) {
     return (
          <div className="space-y-6">
               {/* Price Range */}
               <div>
                    <label className="block font-semibold mb-2">Price</label>
                    <div className="flex gap-2">
                         <input
                              type="number"
                              placeholder="Min"
                              className="w-1/2 border p-1"
                              value={priceRange.min}
                              onChange={(e) => onPriceChange(e.target.value, priceRange.max)}
                              min={0}
                         />
                         <input
                              type="number"
                              placeholder="Max"
                              className="w-1/2 border p-1"
                              value={priceRange.max}
                              onChange={(e) => onPriceChange(priceRange.min, e.target.value)}
                              min={0}
                         />
                    </div>
               </div>

               {/* Product Types */}
               {/* <FilterSection title="Product Types">
                {["Monitors", "Mouse", "Adapters", "Chargers", "Portable Speakers"].map((item) => (
                    <CheckboxItem key={item} label={item} defaultChecked={false} />
                ))}
                <SeeMore />
            </FilterSection> */}

               {/* Specifications */}
               {/* <FilterSection title="Specifications">
                {["Pro Max", "1 TB", "Pro", "Dual Sim", "128GB"].map((item) => (
                    <CheckboxItem key={item} label={item} defaultChecked={false} />
                ))}
                <SeeMore />
            </FilterSection> */}

               {/* Brands */}
               {/* <FilterSection title="Brands">
                {["Apple", "Samsung"].map((brand) => (
                    <CheckboxItem key={brand} label={brand} defaultChecked={false} />
                ))}
            </FilterSection> */}
          </div>
     );
}






