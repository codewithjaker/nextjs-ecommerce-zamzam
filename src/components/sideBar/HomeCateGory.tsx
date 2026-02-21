/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { useState } from "react";
import { BsChevronDown, BsChevronUp, BsArrowRight } from "react-icons/bs";
import ProductImage from "../common/ProductImage";
import { Group } from "@/types/home";
import SkeletonLoader from "../skeleton/GroupsSkeleton";

const SubsubcategoryItem = ({
    subcategories,
    level = 1,
}: {
    subcategories: any[];
    level?: number;
}) => {
    const [openIndexes, setOpenIndexes] = useState<{ [key: number]: boolean }>({});

    const toggleSub = (index: number) => {
        setOpenIndexes((prev) => ({ ...prev, [index]: !prev[index] }));
    };

    return (
        <div className={`ml-5 mt-1 space-y-2 ${level > 1 ? "border-l border-gray-200 pl-3" : ""}`}>
            {subcategories.map((sub, index) => (
                <div key={index} className="group">
                    <div className="flex items-center justify-between cursor-pointer pl-1 hover:bg-gray-50 rounded-lg transition-colors duration-200">
                        <Link
                            href={`/items?title=${sub?.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-+/g, '-').replace(/ & |, |\s+/g, '-')}&sId=${sub.parent_id}`}
                            className="flex items-center space-x-3 py-2 flex-1"
                        >
                            <div className="bg-white p-1 rounded-lg border border-gray-100 shadow-xs">
                                <ProductImage
                                    product={sub?.image || ""}
                                    height={40}
                                    width={40}
                                    className="w-8 h-8 object-contain"
                                />
                            </div>
                            <span className="text-sm text-gray-800 font-medium group-hover:text-blue-600 transition-colors">
                                {sub.name}
                            </span>
                        </Link>
                        {sub?.parent_category?.length > 0 && (
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    toggleSub(index);
                                }}
                                className="p-2 text-gray-400 hover:text-gray-600"
                                aria-label={openIndexes[index] ? "Collapse" : "Expand"}
                            >
                                {openIndexes[index] ? (
                                    <BsChevronUp className="text-sm" />
                                ) : (
                                    <BsChevronDown className="text-sm" />
                                )}
                            </button>
                        )}
                    </div>

                  
                </div>
            ))}
        </div>
    );
};

const SubcategoryItem = ({
    subcategories,
    level = 1,
}: {
    subcategories: any[];
    level?: number;
}) => {
    const [openIndexes, setOpenIndexes] = useState<{ [key: number]: boolean }>({});

    const toggleSub = (index: number) => {
        setOpenIndexes((prev) => ({ ...prev, [index]: !prev[index] }));
    };

    return (
        <div className={`ml-5 mt-1 space-y-2 ${level > 1 ? "border-l border-gray-200 pl-3" : ""}`}>
            {subcategories.filter((sub) => sub.parent_id === null).map((sub, index) => (
                <div key={index} className="group">
                    <div className="flex items-center justify-between cursor-pointer pl-1 hover:bg-gray-50 rounded-lg transition-colors duration-200">
                        <Link
                            href={`/items?title=${sub?.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-+/g, '-').replace(/ & |, |\s+/g, '-')}&cId=${sub.id}`}
                            className="flex items-center space-x-3 py-2 flex-1"
                        >
                            <div className="bg-white p-1 rounded-lg border border-gray-100 shadow-xs">
                                <ProductImage
                                    product={sub?.image || ""}
                                    height={40}
                                    width={40}
                                    className="w-8 h-8 object-contain"
                                />
                            </div>
                            <span className="text-sm text-gray-800 font-medium group-hover:text-blue-600 transition-colors">
                                {sub.name}
                            </span>
                        </Link>
                        {sub?.parent_category?.length > 0 && (
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    toggleSub(index);
                                }}
                                className="p-2 text-gray-400 hover:text-gray-600"
                                aria-label={openIndexes[index] ? "Collapse" : "Expand"}
                            >
                                {openIndexes[index] ? (
                                    <BsChevronUp className="text-sm" />
                                ) : (
                                    <BsChevronDown className="text-sm" />
                                )}
                            </button>
                        )}
                    </div>

                    {sub.parent_category?.length > 0 && openIndexes[index] && (
                        <SubsubcategoryItem
                            subcategories={sub.parent_category}
                            level={level + 1}
                        />
                    )}
                </div>
            ))}
        </div>
    );
};

const HomeGroups = ({ groups }: { groups: Group[] }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleCategory = (index: number) => {
        setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
    };

    if (groups.length === 0) {
        return <SkeletonLoader />;
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {/* <div className="p-4 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">Categories</h3>
            </div> */}

            <div className="max-h-[370px] overflow-y-auto">
                {groups?.length > 0 ? (
                    groups.slice(0, 6).map((group, index) => (
                        <div key={group?.id} className="border-b border-gray-100 last:border-0">
                            <div className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors duration-150">
                                <Link
                                    href={`/group/${group?.name?.toLowerCase().replace(/ & |, |\s+/g, '-')}/${group?.id}`}
                                    className="flex items-center space-x-3 flex-1 group"
                                >
                                    <div className="bg-white p-1.5 rounded-lg border border-gray-100 shadow-xs">
                                        <ProductImage
                                            product={group?.image || ""}
                                            height={48}
                                            width={48}
                                            className="w-10 h-10 object-contain"
                                        />
                                    </div>
                                    <span className="text-base font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                                        {group.name}
                                    </span>
                                </Link>

                                <div className="flex items-center space-x-2">
                                    <Link
                                        href={`/group/${group?.name?.toLowerCase().replace(/ & |, |\s+/g, '-')}/${group?.id}`}
                                        className="text-gray-400 hover:text-blue-600 p-1"
                                        aria-label="View all"
                                    >
                                        <BsArrowRight size={14} />
                                    </Link>

                                    {group.categories?.length > 0 && (
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                toggleCategory(index);
                                            }}
                                            className="text-gray-400 hover:text-gray-600 p-1 cursor-pointer"
                                            aria-label={openIndex === index ? "Collapse" : "Expand"}
                                        >
                                            {openIndex === index ? (
                                                <BsChevronUp size={16} />
                                            ) : (
                                                <BsChevronDown size={16} />
                                            )}
                                        </button>
                                    )}
                                </div>
                            </div>

                            {openIndex === index && group.categories  && (
                                <div className="px-4 py-2 bg-gray-50">
                                    <SubcategoryItem subcategories={group.categories} />
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <SkeletonLoader />
                )}
            </div>
        </div>
    );
};

export default HomeGroups;