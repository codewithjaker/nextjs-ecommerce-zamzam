"use client";

import { Category } from "../sideBar/CategorySideBar";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { CgProfile } from "react-icons/cg";
import { PiBrowsersBold } from "react-icons/pi";
import { RiListSettingsLine } from "react-icons/ri";
import { GoSignOut } from "react-icons/go";
import LoginModal from "../auth/LogInwithEmail";
import MegaNavbar from "./categoryNavbar";

const ThirdNavbar = () => {
    const { isAuthenticated, logout } = useAuth();
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [open, setOpen] = useState(false); // 🔹 dropdown control state

    const handleLinkClick = () => {
        setOpen(false); // 🔹 dropdown close on link click
    };

    return (
        <div className="navbar max-w-[98%] mx-2">
            <div className="navbar-start">
                <div className="">
                    <Category />
                </div>
            </div>

            <div className="navbar-center hidden lg:flex ml-10">
                <ul>
                    <MegaNavbar />
                </ul>
            </div>

            <div className="navbar-end items-center gap-2"></div>

            <div className="navbar-end md:hidden">
                {isAuthenticated ? (
                    <DropdownMenu open={open} onOpenChange={setOpen}>
                        <DropdownMenuTrigger className="flex items-center gap-1 focus:outline-none cursor-pointer">
                            <CgProfile className="text-2xl" /> Account
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                            align="end"
                            sideOffset={6}
                            className="z-[9999] bg-white rounded-lg shadow-lg p-2"
                        >
                            <DropdownMenuLabel>My Account</DropdownMenuLabel>
                            <DropdownMenuSeparator />

                            <DropdownMenuItem onClick={handleLinkClick}>
                                <Link
                                    href="/profile"
                                    className="flex items-center gap-1 justify-center"
                                >
                                    <CgProfile /> Profile
                                </Link>
                            </DropdownMenuItem>

                            <DropdownMenuItem onClick={handleLinkClick}>
                                <PiBrowsersBold /> Billing
                            </DropdownMenuItem>

                            <DropdownMenuItem onClick={handleLinkClick}>
                                <RiListSettingsLine /> Setting
                            </DropdownMenuItem>

                            <DropdownMenuItem
                                className="cursor-pointer"
                                onClick={() => {
                                    logout();
                                    setOpen(false);
                                }}
                            >
                                <GoSignOut /> Logout
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                ) : (
                    <div onClick={() => setShowLoginModal(true)}>
                        <button className="bg-yellow-600 px-4 py-1 rounded text-white cursor-pointer">
                            Login
                        </button>
                    </div>
                )}
            </div>

            {showLoginModal && <LoginModal onClose={() => setShowLoginModal(false)} />}
        </div>
    );
};

export default ThirdNavbar;
