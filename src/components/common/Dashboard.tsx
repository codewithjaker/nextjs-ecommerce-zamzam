/* eslint-disable @typescript-eslint/ban-ts-comment */

'use client';

import React, { useEffect, useState } from "react";
import {
     FaPenFancy,
     FaUserCircle,
     FaBoxOpen,
     FaMapMarkerAlt,
} from "react-icons/fa";
import { MdDashboard, MdOutlineRateReview } from "react-icons/md";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconType } from "react-icons/lib";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
import { updateProfileUser } from "@/store/slices/authSlice";
import toast from "react-hot-toast";
type User = {
     address: string;
     country: string | null;
     customer_id: string;
     dob: string | null;
     email: string;
     gender: string;
     id: number;
     image: string;
     is_rider: number;
     name: string;
     nid: string;
     order_complete_count: number;
     order_pending_count: number;
     order_processing_count: number;
     phone: string;
     status: string;
     total_order_count: number;
};


export default function DashBoardSideBar() {
     const { loading } = useAuth()
     const [image, setImage] = useState<string | null | undefined>(null);
     const pathname = usePathname();
     const dispatch = useDispatch<AppDispatch>()
     const [user,setUser]=useState<User | undefined>()
     
     useEffect(()=>{
          const user1 = localStorage.getItem("user")
          setUser(JSON.parse(user1!))
     }, [loading])

     const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
          const file = event.target.files?.[0];
          if (file) {
               try {
                    setImage(URL.createObjectURL(file));
                    const response = await dispatch(updateProfileUser({ image: file }))
                    //@ts-ignore
                    localStorage.setItem("user", JSON.stringify(response?.payload.user));
                    toast.success("image updated successfully")

               } catch (error) {
                    console.log(error);
                    setImage(null);
               }
          }
     };

     return (
          <aside className="w-full h-full md:h-screen bg-yellow-600 not-visited:shadow-2xl rounded-xl p-6 flex flex-col text-white backdrop-blur-sm">
               {/* Profile Section */}
               <div className="flex flex-col items-center mb-10 relative">
                    <label htmlFor="imageUpload" className="relative group cursor-pointer">
                         {image ? <Image
                              src={image}
                              alt="User Avatar"
                              height={100}
                              width={100}
                              className=" object-cover border-4 rounded-full border-blue-500 shadow-lg"
                         />  :user?.image ? (
                              <Image
                                   src={`${process.env.NEXT_PUBLIC_IMAGE_PATH}/${user.image}`}
                                   alt="User Avatar"
                                   height={100}
                                   width={100}
                                   className=" object-cover border-4 rounded-full border-blue-500 shadow-lg"
                              />
                         ) : (
                              <FaUserCircle className="text-[100px] " />
                         )}
                         <div className="absolute bottom-1 right-1 bg-white text-blue-500 p-1 rounded-full border border-blue-200 opacity-0 group-hover:opacity-100 transition">
                              <FaPenFancy size={14} />
                         </div>
                    </label>
                    <input
                         type="file"
                         id="imageUpload"
                         className="hidden"
                         accept="image/*"
                         onChange={handleImageChange}
                    />
                    <h2 className="mt-4 text-xs font-bold capitalize text-white">{user?.name || "Unknown"}</h2>
                    <p className="text-sm  text-white">Customer</p>
               </div>

               {/* Navigation Links */}
               <nav className="flex flex-col gap-3 mb-6  ">
                    <NavItem
                         Icon={MdDashboard}
                         text="Dashboard"
                         path="/profile"
                         active={pathname === "/profile"}


                    />
                    <NavItem
                         Icon={FaBoxOpen}
                         text="My Orders"
                         path="/order"
                         active={pathname === "/order"}
                    />
                    <NavItem
                         Icon={FaMapMarkerAlt}
                         text="Saved Addresses"
                         path="/address"
                         active={pathname === "/address"}
                    />
                    <NavItem
                         Icon={MdOutlineRateReview}
                         text="My Reviews"
                         path="/review"
                         active={pathname === "/review"}
                    />
               </nav>



          </aside>
     );
}

interface NavItemProps {
     Icon: IconType;
     text: string;
     path: string;
     active: boolean;
}

const NavItem = ({ Icon, text, path, active }: NavItemProps) => {
     return (
          <Link
               href={path}
               className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${active
                    ? "bg-white text-blue-600 shadow-inner"
                    : "hover:bg-blue-600 hover:text-white text-black"
                    }`}
          >
               <Icon
                    size={18}
                    className={`${active ? "text-blue-600" : "text-green-300 group-hover:text-white"
                         }`}
               />
               <span className={`${active ? "text-blue-600" : "text-white"
                    }`}>{text}</span>
          </Link>
     );
};
