"use client";

import DashBoardSideBar from "@/components/common/Dashboard";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const Layout = ({ children }: { children: React.ReactNode }) => {
    const {  user } = useAuth();
    const router = useRouter();

    // Redirect if user not found
    useEffect(() => {
        setTimeout(()=>{
        if (!localStorage.getItem('user')) {
            router.push("/"); // redirect to home
        }
        },3000)
    }, [user, router]);

    // Optional: Prevent flicker before redirect
    if (!localStorage.getItem('user')) {
        return null; // or a loading spinner
    }

    return (
        <div className="flex max-w-[98%] mx-auto md:flex-row flex-col gap-4 justify-center">
            <div className="md:w-[300px] ml-2 h-full">
                <DashBoardSideBar />
            </div>
            <div className="w-full mr-2">{children}</div>
        </div>
    );
};

export default Layout;
