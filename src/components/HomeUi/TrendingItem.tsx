"use client"
import Card from "@/components/common/Card";
import { Product } from "@/types/home";
import Link from "next/link";

import { useState } from "react";





const PopularForYouItem = ({ forYouProducts, popularProducts }: { forYouProducts: Product[], popularProducts: Product[] }) => {

    const [activeTab, setActiveTab] = useState("For You");

    const tabs = [
        { id: "For You", label: "For You", },
        { id: "Popular", label: "Popular" },
    ];

    if (forYouProducts.length === 0) {
        return (
            <div className=" p-2  grid grid-cols-2 md:grid-cols-5 gap-3 items-center justify-items-center my-7">
                {Array.from({ length: 8 }).map((_, idx) => (
                    <div key={`skeleton-${idx}`} className="w-full">
                        <div className="h-48 bg-gray-200 animate-pulse rounded-lg"></div>
                        <div className="h-4 bg-gray-200 animate-pulse rounded mt-2"></div>
                        <div className="h-4 bg-gray-200 animate-pulse rounded mt-1 w-3/4"></div>
                    </div>
                ))}
            </div>
        );
    }
    return (
        <div className="md:max-w-[98%] mx-auto bg-yellow-600/35 md:bg-white p-3 border-t md:border-t-0 md:rounded-t-none rounded-t-4xl  md:p-0">
            <div className="w-full mt-3 flex justify-between ">
                <h2 className="text-2xl font-semibold text-center flex items-center gap-1 ">Products</h2>
                <div className="flex space-x-6 ">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            className={`pb-2 font-medium cursor-pointer ${activeTab === tab.id && "text-yellow-600 border-b-2 border-yellow-700"} transition`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {activeTab === "For You" && <div className="   grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-6  items-center justify-items-center my-7">
                {forYouProducts?.slice(0, 10)?.map((item, idx) => <Card key={idx} item={item}></Card>)}



            </div>}
            {activeTab === "Popular" && <div className="  grid grid-cols-2  md:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-6 items-center justify-items-center my-5 md:my-10">
                {popularProducts?.slice(0, 10)?.map((item, idx) => <Card key={idx} item={item}></Card>)}

            </div>}


            <div className="flex justify-center   md:justify-end md:mr-5">
                <Link href={`/products?type=${activeTab === "Popular" ? "popular" : "for-you"}`}><button className="bg-yellow-600 rounded cursor-pointer text-white capitalize px-2 md:px-7 py-1 md:py-2 ">see All</button></Link>
            </div>




        </div>
    );
};

export default PopularForYouItem;