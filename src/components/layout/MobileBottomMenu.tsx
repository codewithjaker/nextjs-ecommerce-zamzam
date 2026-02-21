"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { usePathname } from "next/navigation";

import { toast } from 'react-hot-toast';
import { useAuth } from "@/context/AuthContext";
export default function MobileBottomMenu() {
    const { items, totalAmount } = useSelector((state: RootState) => state.cart);
    const pathname = usePathname();
    const { isAuthenticated } = useAuth();

    const handleCheckoutClick = (e: React.MouseEvent) => {
        if (!isAuthenticated) {
            e.preventDefault();
            toast.error('Please login to proceed to checkout');
        }
    };

    return (
        <div className={`${(pathname === "/myOrders" || pathname === "/CheckoutNew") || totalAmount == 0 ? "hidden" : ""} fixed bottom-0 left-0 w-full bg-white shadow-md border-t border-gray-200 md:hidden z-50`}>
            <div className="flex justify-between items-center p-3">
                <Link 
                    href={isAuthenticated ? "/CheckoutNew" : "#"} 
                    className="flex-1 mx-4"
                    onClick={handleCheckoutClick}
                >
                    <button className="w-full flex items-center justify-between px-4 py-2 text-white rounded-full" 
                        style={{ background: "linear-gradient(272deg, rgb(255 95 7 / 63%) 10%, rgb(214, 40, 146) 100%)" }}
                    >
                        <div className="flex items-center">
                            <ShoppingCart size={20} />
                            <span className="ml-2">{items.length}</span>
                        </div>
                        <div className="font-semibold">
                            {totalAmount} QR
                        </div>
                        <span className="text-sm">Go to Cart →</span>
                    </button>
                </Link>
            </div>
        </div>
    );
}