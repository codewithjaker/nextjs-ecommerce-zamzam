/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { BsCart, BsTrash } from "react-icons/bs";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity, clearCart, initializeCart } from "@/store/slices/cartSlice";
import type { RootState } from "@/store/store";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "../ui/sheet";
import { Button } from "../ui/button";
import Link from "next/link";
import { toast } from 'react-hot-toast';
import ProductImage from "@/components/common/ProductImage";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FaTrash } from "react-icons/fa";
import LoginModal from "@/components/auth/LogInwithEmail";
import { useAuth } from "@/context/AuthContext";

export default function Cart({ format = false, sticky }: { format?: boolean, sticky?: boolean }) {
    const router = useRouter();
    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const modalRef = useRef<HTMLDivElement | null>(null);
    const { items, totalAmount } = useSelector((state: RootState) => state.cart);
    const { setCartOpen } = useAuth()

    useEffect(() => {
        setCartOpen(open)
    }, [open, setCartOpen])

    const handleUpdateQuantity = (id: number, amount: number, selectedAttributes?: any[]) => {
        const item = items.find((item) => {
            if (item.id !== id) return false;
            if (!selectedAttributes || !item.selectedAttributes) {
                return item.id === id && !item.selectedAttributes;
            }
            return item.id === id &&
                JSON.stringify(item.selectedAttributes) === JSON.stringify(selectedAttributes);
        });

        if (item && item.quantity + amount >= 1) {
            dispatch(updateQuantity({
                id,
                quantity: item.quantity + amount,
                selectedAttributes
            }));
            if (typeof window !== "undefined") {
                const attrKey = selectedAttributes?.map(attr => `${attr.id}-${attr.value}`).join('_') || '';
                const domId = `cart-item-${id}-${attrKey}`;
                const el = document.getElementById(domId);

                if (el) {
                    el.classList.add("shake");
                    setTimeout(() => el.classList.remove("shake"), 500);
                }
            }
        }
    };

    const handleRemoveAll = () => {
        dispatch(clearCart());
        toast.success('Cart cleared successfully');
    };

    useEffect(() => {
        dispatch(initializeCart());
    }, [dispatch]);

    const getItemKey = (item: any) => {
        const attributeKey = item.selectedAttributes
            ? item.selectedAttributes.map((attr: any) => `${attr.id}-${attr.value}`).join('_')
            : '';
        return `${item.id}_${attributeKey}`;
    };

    const handleCheckout = () => {
        const token = localStorage.getItem('token');
        if (!token) {
            setShowLoginModal(true);
            setOpen(false);
        } else {
            router.push('/checkout');
            setOpen(false);
        }
    };

    // Safe function to check if item is out of stock
    const isOutOfStock = (item: any) => {
        // Check if stock array exists and has items
        if (!item.stock || !Array.isArray(item.stock) || item.stock.length === 0) {
            return false; // If no stock info, assume it's available
        }

        // Check available quantity from stock
        const availableQuantity = item.stock[0]?.available_quantity;
        return item.quantity >= availableQuantity;
    };

    // Get available quantity safely
    const getAvailableQuantity = (item: any) => {
        if (!item.stock || !Array.isArray(item.stock) || item.stock.length === 0) {
            return Infinity; // If no stock info, assume unlimited
        }
        return item.stock[0]?.available_quantity || 0;
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>

            {
                !open && <SheetTrigger asChild>
                    <Button variant="outline" className={`${format === true && "!bg-white border"} flex items-center gap-2 relative md:p-3 border-yellow-600 bg-amber-100/10 hover:bg-amber-100/10`}>
                        <BsCart className={`${format === true && " !text-gray-600"}
                        
                        ${sticky === true && " text-white"}
                        text-yellow-600 cursor-pointer text-3xl`} />
                        <h5 className={` 
                        ${sticky === true && " text-white"}
                        text-black hidden md:block cursor-pointer`}>Cart</h5>
                        {items.length > 0 &&  (
                            <span className="absolute -top-2 -right-2 bg-yellow-600 text-white text-xs rounded-full px-2">
                                {items.length}
                            </span>
                        )}
                    </Button>
                </SheetTrigger>
            }


            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Your Cart</SheetTitle>
                    <SheetDescription>Manage your items before checkout.</SheetDescription>
                </SheetHeader>

                <div className="h-[calc(100vh-160px)] overflow-y-auto p-2">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                            <i className="fas fa-shopping-cart text-4xl mb-3"></i>
                            <p className="text-base">Your cart is empty</p>
                        </div>
                    ) : (
                        <div className="space-y-3 ">
                            {items.map((item) => (
                                <div
                                    id={`cart-item-${item.id}-${item.selectedAttributes?.map(attr => `${attr.id}-${attr.value}`).join('_') || ''}`}
                                    key={getItemKey(item)}
                                    className="flex gap-3 p-2.5 bg-white rounded-lg border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all duration-200"
                                >
                                    <div className="w-20 h-20 rounded-md overflow-hidden flex-shrink-0 border border-gray-100">
                                        <ProductImage
                                            product={
                                                item.product_images?.find(
                                                    (image) =>
                                                        image?.attribute_value_id &&
                                                        item.selectedAttributes?.some(attr => attr.id === image.attribute_value_id)
                                                )?.path || item?.product_images?.[0]?.path || "/default-image.webp"
                                            }
                                            width={56}
                                            height={56}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="flex-grow min-w-0">
                                        <div className="flex justify-between items-start gap-2">

                                            <Link
                                                onClick={() => setOpen(false)}
                                                href={`/details?title=${item?.name
                                                    .toLowerCase()
                                                    .replace(/[^a-z0-9]+/g, "-")
                                                    .replace(/^-+|-+$/g, "")
                                                    .replace(/-+/g, "-")
                                                    .replace(/ & |, |\s+/g, "-")}&pId=${item?.id}&slug=${item?.product_detail?.slug}`}
                                                className="font-medium hover:underline text-gray-800 text-sm truncate"
                                            >
                                                {item.name.slice(0, 20)}..
                                            </Link>
                                            <button
                                                onClick={() => dispatch(removeFromCart({
                                                    id: item?.id,
                                                    selectedAttributes: item?.selectedAttributes
                                                }))}
                                                className="text-gray-400 hover:text-red-500 transition-colors p-0.5"
                                            >
                                                <FaTrash size={15} />
                                            </button>
                                        </div>
                                        {item.selectedAttributes && item.selectedAttributes.length > 0 && (
                                            <div className="text-xs text-gray-500 mt-1">
                                                {item.selectedAttributes.map((attr: any, index: number) => (
                                                    <span
                                                        key={`${attr.id}-${attr.value}-${index}`}
                                                        className="mr-1"
                                                    >
                                                        {attr.name}: {attr.value}
                                                        {index < (item.selectedAttributes?.length ?? 0) - 1 ? ', ' : ''}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        <div className="mt-1 flex justify-between items-center">
                                            <div className="flex items-center md:gap-2.5 bg-gray-50 rounded-lg p-1">
                                                <button
                                                    className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-gray-200 cursor-pointer text-gray-600 transition-colors text-xs"
                                                    onClick={() => handleUpdateQuantity(item.id, -1, item.selectedAttributes)}
                                                >
                                                    −
                                                </button>
                                                <span className="w-7 text-center text-sm">{item.quantity}</span>
                                                <button
                                                    disabled={isOutOfStock(item)}
                                                    className={`w-7 h-7 cursor-pointer flex items-center justify-center rounded-md hover:bg-gray-200 text-gray-600 transition-colors text-xs ${isOutOfStock(item) ? 'opacity-50 cursor-not-allowed' : ''
                                                        }`}
                                                    onClick={() => handleUpdateQuantity(item.id, 1, item.selectedAttributes)}
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <p className="font-medium text-gray-900 text-[12px] md:text-sm">
                                                {(item.sale_price || 0) * item.quantity} {item.product_detail?.currency_code || 'AED'}
                                            </p>
                                        </div>
                                        {/* Show stock warning if applicable */}
                                        {isOutOfStock(item) && (
                                            <div className="text-xs text-red-500 mt-1">
                                                Max {getAvailableQuantity(item)} available
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="absolute bottom-0 left-0 right-0 border-t bg-white p-2">
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-sm text-gray-600">Total Amount:</span>
                        <span className="text-base font-bold bg-gradient-to-r from-[#ff7f50] to-[#d62892] bg-clip-text text-transparent">
                            {totalAmount} {items[0]?.product_detail?.currency_code || 'AED'}
                        </span>
                    </div>
                    <div className="space-y-2">
                        {totalAmount > 0 || items.length > 0 ? (
                            <>
                                <button
                                    onClick={handleCheckout}
                                    className="w-full py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg transform hover:scale-[1.01] transition-all duration-200 font-medium text-sm shadow-sm hover:shadow-md flex items-center justify-center gap-2.5"
                                >
                                    <span>Checkout</span>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </button>
                                <button
                                    onClick={handleRemoveAll}
                                    className="w-full py-1 text-gray-500 cursor-pointer hover:text-red-500 transition-colors text-[14px] flex items-center justify-center gap-1"
                                >
                                    <FaTrash size={8} />
                                    Clear Cart
                                </button>
                            </>
                        ) : null}
                    </div>
                </div>
                <SheetFooter>
                    <SheetClose asChild>
                        <Button
                            className="w-full mt-4 bg-green-600 hover:bg-green-700"
                            variant="default"
                            disabled={items.length === 0}
                            asChild
                        >
                            <Link href={"/checkout"}>Proceed to Checkout</Link>
                        </Button>
                    </SheetClose>
                </SheetFooter>
            </SheetContent>

            {showLoginModal && (
                <LoginModal
                //@ts-ignore
                    isOpen={showLoginModal}
                    onClose={() => setShowLoginModal(false)}
                    onLoginSuccess={() => {
                        setShowLoginModal(false);
                        router.push('/checkout');
                        setOpen(false);
                    }}
                />
            )}
        </Sheet>
    );
}