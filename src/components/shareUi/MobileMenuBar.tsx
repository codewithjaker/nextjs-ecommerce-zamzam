/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { FaHome, FaWhatsapp } from 'react-icons/fa';
import { FiUser, FiChevronDown } from 'react-icons/fi';
import Cart from '../sideBar/CartSideBar';
import { useAuth } from "@/context/AuthContext";
import LoginModal from "../auth/LogInwithEmail";
import { Category } from "../sideBar/CategorySideBar";

const MobileMenuBar = () => {
    const { isAuthenticated, logout, user } = useAuth();
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [showProfileDropdown, setShowProfileDropdown] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Handle scroll for sticky effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setShowProfileDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleProfileClick = () => {
        if (isAuthenticated) {
            setShowProfileDropdown(!showProfileDropdown);
        } else {
            setShowLoginModal(true);
        }
    };

    const handleLogout = () => {
        logout();
        setShowProfileDropdown(false);
    };

    return (
        <>
            {/* WhatsApp Floating Button - HIDDEN WHEN MODAL OPEN */}
            {/* <div
                className={`fixed right-4 md:hidden transition-all duration-300 ${showLoginModal ? 'hidden' : 'block'
                    } ${scrolled ? 'bottom-32 z-[45]' : 'bottom-28 z-[45]'}`}
            >
                <a
                    href="https://wa.me/+971523189175"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-yellow-600 hover:bg-green-600 text-white p-2 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl"
                >
                    <FaWhatsapp className="text-4xl" />
                </a>
            </div> */}

            {/* Mobile Bottom Navigation - PROPER Z-INDEX */}
            <div className={`md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200/80   transition-all duration-300 ${showLoginModal ? 'z-[9998]' : 'z-[50]'
                }`}>
                <div className="container mx-auto flex justify-between items-center space-x-10  px-4">
                    {/* Category Button */}
                    <div className="flex flex-col items-center space-y-1 flex-1">
                        <Category />
                        <span className="text-xs font-medium text-gray-700">Category</span>
                    </div>

                    {/* Home - Centered with elevated design */}
                    <Link
                        href="/"
                        className="flex flex-col items-center"
                    >
                        <div className="p-2 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl">
                            <FaHome className="text-yellow-600 text-[30px]" />
                        </div>
                        <span className="text-xs font-semibold text-gray-700 ">Home</span>
                    </Link>

                    {/* Cart */}
                    <div className="hidden flex flex-col items-center space-y-1 flex-1 mt-3 ml-2">
                        <div className="relative">
                            <Cart />
                        </div>
                        <span className="text-xs font-medium text-gray-700">Cart</span>
                    </div>

                    {/* Profile/Login with Dropdown */}
                    <div className="flex flex-col items-center space-y-1 flex-1 relative" ref={dropdownRef}>
                        <button
                            onClick={handleProfileClick}
                            className="flex flex-col items-center relative"
                        >
                            <div className="p-3 rounded-full transition-all duration-200">
                                <FiUser className="text-yellow-600 text-[25px]" />
                            </div>
                            <div className="flex items-center">
                                <span className="text-xs font-medium text-gray-700 mb-1">
                                    {isAuthenticated ? "Profile" : "Login"}
                                </span>
                                {isAuthenticated && (
                                    <FiChevronDown
                                        className={`text-gray-600 transition-transform duration-200 ${showProfileDropdown ? "rotate-180" : "rotate-0"
                                            }`}
                                        size={12}
                                    />
                                )}
                            </div>
                        </button>

                        {/* Profile Dropdown - PROPER Z-INDEX */}
                        {showProfileDropdown && isAuthenticated && (
                            <div className="absolute bottom-full mb-2 left-[20%] transform -translate-x-1/2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-[60]">
                                <div className="px-4 py-2 border-b border-gray-100">
                                    <p className="text-sm font-medium text-gray-800 truncate">
                                        {user?.name || "User"}
                                    </p>
                                    <p className="text-xs text-gray-500 truncate">
                                        {user?.email || ""}
                                    </p>
                                </div>

                                <Link
                                    href="/profile"
                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                                    onClick={() => setShowProfileDropdown(false)}
                                >
                                    My Profile
                                </Link>

                                <Link
                                    href="/order"
                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                                    onClick={() => setShowProfileDropdown(false)}
                                >
                                    My Orders
                                </Link>

                                {/* <Link
                                    href="/wishlist"
                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                                    onClick={() => setShowProfileDropdown(false)}
                                >
                                    Wishlist
                                </Link> */}

                                <div className="border-t border-gray-100 mt-1 pt-1">
                                    <button
                                        onClick={handleLogout}
                                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors duration-200"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Subtle gradient border */}
                <div className="h-1 bg-gradient-to-r  to-transparent opacity-60"></div>
            </div>

            {/* Login Modal */}
            {showLoginModal && <LoginModal onClose={() => setShowLoginModal(false)} />}
        </>
    );
};

export default MobileMenuBar;