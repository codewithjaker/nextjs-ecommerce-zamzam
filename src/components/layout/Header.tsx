// 'use client';
// import React, { useState, useEffect, useRef } from "react";
// import Link from "next/link";
// import { FaAngleRight, FaBoxOpen, FaChevronDown, FaChevronUp,  FaUserCircle } from "react-icons/fa";
// import { useDispatch, useSelector } from "react-redux";
// import Modal from "../home/CartModal";
// import { AppDispatch, RootState } from "@/store/store";
// import { fetchGroups } from "@/store/slices/homeSlice";
// import { Group } from "@/types/home";
// import { Button } from "../ui/button";
// import { IoArrowBack, IoCartOutline, IoSearch } from "react-icons/io5";

// import ProductImage from "../common/ProductImage";
// import { useRouter } from "next/navigation";



// import { GoChevronRight } from "react-icons/go";
// import HeaderWithMap from "./HeaderWithMap";
// import { useAuth } from "@/context/AuthContext";
// import { useWebsiteSetting } from "@/context/WebsiteSettingContext";

// export default function Header() {
//     const [cachedGroups, setCachedGroups] = useState<Group[]>([]);
//     const [hiddenSubGroups, setHiddenSubGroups] = useState<(string | null | undefined)[]>([]);
//     const dispatch = useDispatch<AppDispatch>();
//     const [searchValue, setValue] = useState('');
//     const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//     const [openGroup, setOpenGroup] = useState<string | null>(null);
//     const [isCartOpen, setIsCartOpen] = useState(false);
//     const cartItems = useSelector((state: RootState) => state.cart.items);
//     const totalAmount = useSelector((state: RootState) => state.cart.totalAmount);
//     const [showLoginModal, setShowLoginModal] = useState(false);
//     const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);
//     const offcanvasRef = useRef<HTMLDivElement>(null);
//     const { isAuthenticated, user, logout } = useAuth();
//     const [openSubGroup, setOpenSubGroup] = useState<string | null>(null);

//     const [isGroupDropdownOpen, setIsGroupDropdownOpen] = useState(false);
//     const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
//     const groupDropdownRef = useRef<HTMLDivElement>(null);
//     const profileDropdownRef = useRef<HTMLDivElement>(null);
//     const { settings } = useWebsiteSetting();
//     const router = useRouter();
//     const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
//     const  groups  = useSelector((state: RootState) => state.data.groups);
//     const handleLinkClick = (e: React.MouseEvent) => {
//         e.stopPropagation();
//         setIsOffcanvasOpen(false);  // Close the offcanvas when a link is clicked
//     };

//     const handleSearch = () => {
//         console.log("search value", searchValue);
//         router.push(`/search/${searchValue}`);
//     };

//     useEffect(() => {
//         dispatch(fetchGroups());
//     }, [dispatch]);

//     useEffect(() => {
//         if (isOffcanvasOpen) {
//             setIsDropdownOpen(false);
//             document.body.style.overflow = "hidden";
//         } else {
//             document.body.style.overflow = "auto";
//             setOpenGroup(null);
//             setOpenSubGroup(null);
//             setHiddenSubGroups([]);
//         }
//     }, [isOffcanvasOpen]);

//     useEffect(() => {
//         const handleClickOutside = (event: MouseEvent) => {
//             // Close offcanvas if clicked outside
//             if (offcanvasRef.current &&
//                 !offcanvasRef.current.contains(event.target as Node) &&
//                 !(event.target as HTMLElement).closest('.category-item') &&
//                 !(event.target as HTMLElement).closest('a')) {
//                 setIsOffcanvasOpen(false);
//             }

//             // Close group dropdown if clicked outside
//             if (groupDropdownRef.current &&
//                 !groupDropdownRef.current.contains(event.target as Node) &&
//                 !(event.target as HTMLElement).classList.contains('dropbtn')) {
//                 setIsGroupDropdownOpen(false);
//             }

//             // Close profile dropdown if clicked outside
//             if (profileDropdownRef.current &&
//                 !profileDropdownRef.current.contains(event.target as Node) &&
//                 !(event.target as HTMLElement).closest('.profile-dropdown-item') &&
//                 !(event.target as HTMLElement).closest('.profile-dropdown-trigger')) {  // Add this line
//                 setIsProfileDropdownOpen(false);
//             }
//         };

//         document.addEventListener("mousedown", handleClickOutside);
//         return () => document.removeEventListener("mousedown", handleClickOutside);
//     }, []);

//     const toggleSubCategories = (groupName: string, e?: React.MouseEvent) => {
//         if (e) {
//             e.preventDefault();
//             e.stopPropagation();
//         }

//         if (openGroup === groupName) {
//             setOpenGroup(null);
//             setOpenSubGroup(null);
//             setHiddenSubGroups([]);
//         } else {
//             setOpenGroup(groupName);
//             setOpenSubGroup(null);
//             setHiddenSubGroups([]);
//         }
//     };

//     const toggleSubSubCategories = (subGroupName: string, e: React.MouseEvent) => {
//         e.stopPropagation();
//         e.preventDefault();
//         if (openSubGroup === subGroupName) {
//             setOpenSubGroup(null);
//             setHiddenSubGroups([]);
//         } else {
//             setOpenSubGroup(subGroupName);
//             const currentGroup = (groups?.length ? groups : cachedGroups).find(g => g.name === openGroup);
//             if (currentGroup) {
//                 const otherSubGroups = currentGroup.categories
//                     .filter(cat => cat.name !== subGroupName)
//                     .map(cat => cat.name);
//                 setHiddenSubGroups(otherSubGroups);
//             }
//         }
//     };

//     const handleBack = (e: React.MouseEvent) => {
//         e.stopPropagation();
//         setOpenGroup(null);
//         setOpenSubGroup(null);
//         setHiddenSubGroups([]);
//         setValue(searchValue);
//     };

   

//     return (
//         <div className="top-header-wrapper shadow-lg">
//             <div className="container-fluid">
//                 <div className="header-area">
//                     <div className="top-header">
//                         {/* Updated Offcanvas Categories */}
//                         <div ref={offcanvasRef} className={`offcanvas offcanvas-start ${isOffcanvasOpen ? "show" : ""} !w-[80%] md:!w-[30%]`}>
//                             <div className="d-flex justify-content-end pr-4 pt-2">
//                                 <button
//                                     type="button"
//                                     className="btn-close rounded-full border-2"
//                                     onClick={() => setIsOffcanvasOpen(false)}
//                                     aria-label="Close"
//                                 ></button>
//                             </div>

//                             <div className="p-3 overflow-y-auto">
//                                 {openGroup && <div onClick={handleBack} className="flex items-center gap-2 cursor-pointer">
//                                     <IoArrowBack className="!text-xl" />
//                                     <h5> Go Back</h5>
//                                 </div>}
//                                 <ul className="list-unstyled">
//                                     <div className="">
//                                         {(groups?.length ? groups : cachedGroups).slice(0, 7)?.filter(group => !openGroup || group.name === openGroup)
//                                             ?.map((group, index) => (
//                                                 <li
//                                                     onClick={(e) => toggleSubCategories(group.name, e)}
//                                                     className="cursor-pointer hover:bg-gray-50 category-item"
//                                                     key={index}
//                                                 >
//                                                     {(!openSubGroup || openGroup !== group.name) && (
//                                                         <div className="d-flex align-items-center justify-content-between pb-1 hover:bg-gray-200 p-2 hover:rounded-3xl">
//                                                             <div className="d-flex align-items-center gap-3 py-1">
//                                                                 <ProductImage
//                                                                     product={group?.image || ''}
//                                                                     height={50}
//                                                                     width={50}
//                                                                 />
//                                                                 <h1 className={`d-flex gap-2 align-items-center font-bold text-black ${openGroup ? "text-2xl" : "text-[16px]"}`}>
//                                                                     {group.name}
//                                                                     <span className="text-xl font-medium"> {openGroup && <FaAngleRight />}</span>
//                                                                 </h1>
//                                                             </div>
//                                                             {group?.categories && group?.categories?.length > 0 && (
//                                                                 <div className="cursor-pointer">
//                                                                     {openGroup === group.name ? (
//                                                                         <IoArrowBack className="!text-xl hidden" />
//                                                                     ) : (
//                                                                         <GoChevronRight className="!text-xl text-gray-400" />
//                                                                     )}
//                                                                 </div>
//                                                             )}
//                                                         </div>
//                                                     )}

//                                                     {group?.categories && openGroup === group?.name && (
//                                                         <ul className="list-unstyled rounded-md pt-1 ml-3">
//                                                             {group?.categories
//                                                                 .filter(subGroup => !hiddenSubGroups.includes(subGroup.name))
//                                                                 .map((subGroup, subIndex) => (
//                                                                     <li
//                                                                         key={subIndex}
//                                                                         className="pb-2 rounded m-3 px-2 hover:bg-gray-50 md:border-b"
//                                                                     >
//                                                                         <div className="d-flex gap-2 align-items-center justify-content-between">
//                                                                             <ProductImage
//                                                                                 product={subGroup?.image || ''}
//                                                                                 height={50}
//                                                                                 width={50}
//                                                                             />
//                                                                             <Link
//                                                                                 href={group.design_pattern === 'standard'
//                                                                                     ? `/group/${group?.name?.toLowerCase().replace(/ & |, |\s+/g, '-')}/${group?.id}?category=${subGroup?.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-+/g, '-').replace(/ & |, |\s+/g, '-')}`
//                                                                                     : `/items?title=${subGroup?.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-+/g, '-').replace(/ & |, |\s+/g, '-')}&cId=${subGroup.id}`}
//                                                                                 className="text-black flex-grow"
//                                                                                 onClick={handleLinkClick}  
//                                                                             >
//                                                                                 <span className={`text-[15px] font-bold ${openSubGroup === subGroup.name ? '!text-3xl font-bold' : 'text-black'}`}>
//                                                                                     {subGroup.name}
//                                                                                 </span>
//                                                                             </Link>
//                                                                             {subGroup?.parent_category && subGroup?.parent_category?.length > 0 && (
//                                                                                 <button
//                                                                                     onClick={(e) => toggleSubSubCategories(subGroup?.name || '', e)}
//                                                                                     className="cursor-pointer bg-transparent border-0 p-0 ml-2"
//                                                                                 >
//                                                                                     {openSubGroup === subGroup.name ? (
//                                                                                         <FaChevronUp className="!text-xs hidden" />
//                                                                                     ) : (
//                                                                                         <FaChevronDown className="!text-xs" />
//                                                                                     )}
//                                                                                 </button>
//                                                                             )}
//                                                                         </div>

//                                                                         {subGroup.parent_category && openSubGroup === subGroup.name && (
//                                                                             <ul className="mt-2  ml-4 pl-2">
//                                                                                 {subGroup.parent_category.map((sub) => (
//                                                                                     <div key={sub.name} className="flex items-center gap-2">
//                                                                                         <ProductImage
//                                                                                             product={sub?.image || ''}
//                                                                                             height={50}
//                                                                                             width={50}
//                                                                                             className="bg-gray-300 p-1 rounded-2xl"
//                                                                                         />
//                                                                                         <li className="text-[13px] mb-1 py-1">
//                                                                                             <Link
//                                                                                                 href={`/items?title=${subGroup?.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-+/g, '-').replace(/ & |, |\s+/g, '-')}&sId=${subGroup.id}`}
//                                                                                                 className="text-black font-bold hover:text-primary block py-1"
//                                                                                                 onClick={handleLinkClick}  
//                                                                                             >
//                                                                                                 {sub.name}
//                                                                                             </Link>
//                                                                                         </li>
//                                                                                     </div>
//                                                                                 ))}
//                                                                             </ul>
//                                                                         )}
//                                                                     </li>
//                                                                 ))}
//                                                         </ul>
//                                                     )}
//                                                 </li>
//                                             ))}
//                                     </div>

//                                     {!openGroup && <div className="py-3 ml-2">
//                                         <h3 className="text-2xl font-bold text-black">247Dlv Market</h3>
//                                     </div>}

//                                     {(groups?.length ? groups : cachedGroups).slice(7)?.filter(group => !openGroup || group.name === openGroup)
//                                         ?.map((group, index) => (
//                                             <li
//                                                 onClick={(e) => toggleSubCategories(group.name, e)}
//                                                 className="cursor-pointer hover:bg-gray-50 category-item"
//                                                 key={index}
//                                             >
//                                                 {(!openSubGroup || openGroup !== group.name) && (
//                                                     <div className="d-flex align-items-center justify-content-between pb-1 hover:bg-gray-200 p-2 hover:rounded-3xl">
//                                                         <div className="d-flex align-items-center gap-3 py-1">
//                                                             <ProductImage
//                                                                 product={group?.image || ''}
//                                                                 height={50}
//                                                                 width={50}
//                                                             />
//                                                             <h1 className={`d-flex gap-2 align-items-center font-bold text-black ${openGroup ? "text-2xl" : "text-[16px]"}`}>
//                                                                 {group.name}
//                                                                 <span className="text-xl font-medium"> {openGroup && <FaAngleRight />}</span>
//                                                             </h1>
//                                                         </div>
//                                                         {group?.categories && group?.categories?.length > 0 && (
//                                                             <div className="cursor-pointer">
//                                                                 {openGroup === group.name ? (
//                                                                     <IoArrowBack className="!text-xl hidden" />
//                                                                 ) : (
//                                                                     <GoChevronRight className="!text-xl text-gray-400" />
//                                                                 )}
//                                                             </div>
//                                                         )}
//                                                     </div>
//                                                 )}

//                                                 {group?.categories && openGroup === group?.name && (
//                                                     <ul className="list-unstyled rounded-md pt-1 ml-3">
//                                                         {group?.categories
//                                                             .filter(subGroup => !hiddenSubGroups.includes(subGroup.name))
//                                                             .map((subGroup, subIndex) => (
//                                                                 <li
//                                                                     key={subIndex}
//                                                                     className="py-2 rounded m-3 px-2 hover:bg-gray-50 md:border-b"
//                                                                 >
//                                                                     <div className="d-flex align-items-center justify-content-between">
//                                                                         <ProductImage
//                                                                             product={group?.image || ''}
//                                                                             height={50}
//                                                                             width={50}
//                                                                         />
//                                                                         <Link
//                                                                             href={group.design_pattern === 'standard'
//                                                                                 ? `/group/${group?.name?.toLowerCase().replace(/ & |, |\s+/g, '-')}/${group?.id}?category=${subGroup?.name}`
//                                                                                 : `/items?title=${subGroup?.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-+/g, '-').replace(/ & |, |\s+/g, '-')}&cId=${subGroup.id}`}
//                                                                             className="text-black flex-grow"
//                                                                             onClick={handleLinkClick}  
//                                                                         >
//                                                                             <span className={`text-[15px] font-bold ${openSubGroup === subGroup.name ? 'text-primary' : 'text-black'}`}>
//                                                                                 {subGroup.name}
//                                                                             </span>
//                                                                         </Link>
//                                                                         {subGroup?.parent_category && subGroup?.parent_category?.length > 0 && (
//                                                                             <button
//                                                                                 onClick={(e) => toggleSubSubCategories(subGroup?.name || '', e)}
//                                                                                 className="cursor-pointer bg-transparent border-0 p-0 ml-2"
//                                                                             >
//                                                                                 {openSubGroup === subGroup.name ? (
//                                                                                     <FaChevronUp className="!text-xs" />
//                                                                                 ) : (
//                                                                                     <FaChevronDown className="!text-xs" />
//                                                                                 )}
//                                                                             </button>
//                                                                         )}
//                                                                     </div>

//                                                                     {subGroup.parent_category && openSubGroup === subGroup.name && (
//                                                                         <ul className="mt-2  ml-4 pl-2">
//                                                                             {subGroup.parent_category.map((sub) => (
//                                                                                 <div key={sub.name} className="flex items-center gap-2">
//                                                                                     <ProductImage
//                                                                                         product={sub?.image || ''}
//                                                                                         height={50}
//                                                                                         width={50}
//                                                                                         className="bg-gray-300 p-1 rounded-2xl"
//                                                                                     />
//                                                                                     <li className="text-[13px] mb-1 py-1">
//                                                                                         <Link
//                                                                                             href={`/items?title=${subGroup?.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-+/g, '-').replace(/ & |, |\s+/g, '-')}&sId=${subGroup.id}`}
//                                                                                             className="text-black font-bold hover:text-primary block py-1"
//                                                                                             onClick={handleLinkClick}  
//                                                                                         >
//                                                                                             {sub.name}
//                                                                                         </Link>
//                                                                                     </li>
//                                                                                 </div>
//                                                                             ))}
//                                                                         </ul>
//                                                                     )}
//                                                                 </li>
//                                                             ))}
//                                                     </ul>
//                                                 )}
//                                             </li>
//                                         ))}
//                                 </ul>
//                             </div>
//                         </div>

//                         {/* Rest of your Header component remains the same */}
//                         {/* Logo and Dropdown */}
//                         <div className="row">
//                             <div className="col-lg-3 col-md-3 col-12">
//                                 <div className="d-flex">
//                                     {/* Logo */}
//                                     <div className="col-lg-5 col-md-5 col-12 d-none d-md-block ">
//                                         <Link href="/">
//                                             {settings?.logo ? (
//                                                 <ProductImage
//                                                     width={500}
//                                                     height={500}
//                                                     className="d-none d-md-block  w-60 mt-2 h-14"
//                                                     product={settings?.logo || ''}
//                                                 />
//                                             ) : (
//                                                 // eslint-disable-next-line @next/next/no-img-element
//                                                 <img src="/images/logo_header.png" alt="Logo" />
//                                             )}
//                                         </Link>
//                                     </div>

//                                     {/* Group Dropdown */}
//                                     <div className="dropdown d-none  mt-[11px] ml-3 d-md-block d-lg-block" ref={groupDropdownRef}>
//                                         <div onClick={() => setIsOffcanvasOpen(true)} className="border  rounded-3xl bg-gray-200 border-none d-flex align-items-center gap-2  py-[12px] px-4">

//                                             <i className="fa fa-bars"></i>
//                                             <h5 className="font-bold"> catalog</h5>
//                                         </div>

//                                     </div>
//                                 </div>
//                             </div>

//                             {/* Mobile Header */}
//                             {/* <MobileHeader /> */}

//                             {/* Search Bar */}
//                             <div  className="col-lg-5 lg:pl-10 relative w-full col-md-9 col-12 d-none d-md-block">
//                                 <div className="search-header md:absolute md:mr-10 flex justify-center" style={{ top: '50%', transform: 'translateY(-50%)' }}>
//                                     <div className="flex items-center lg:mt-1 ml-14 bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden w-[98%]" style={{ height: '50px' }}>
//                                         <input
//                                             type="text"
//                                             onChange={(e) => setValue(e.target.value)}
//                                             className="flex-grow px-4 py-2 bg-gray-100 focus:outline-none text-gray-700 placeholder-gray-600"
//                                             placeholder="Search products"
//                                             style={{ height: '100%' }}
//                                         />
//                                         <button
//                                             className="flex items-center justify-center px-4 h-full bg-gradient-to-r from-[#ff7f50] to-[#d62892] text-white hover:opacity-90 transition-opacity"
//                                             style={{ minWidth: '50px' }}
//                                             onClick={handleSearch}
//                                         >
//                                             <IoSearch className="text-2xl font-bold" />
//                                         </button>
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* Login and Cart */}
//                             <div className="col-lg-4 w-full d-none d-md-block col-12 p-2  ">
//                                 <div className="flex gap-3 mt-2 space-x-2 md:items-center md:justify-center">
//                                 {isAuthenticated ? (
//                                     <>
//                                         <Link href="/myOrders" >
//                                     <div className="flex flex-col items-center text-black cursor-pointer">
//                                         <FaBoxOpen />
//                                         <h6 className=" text-black">My orders</h6>
//                                     </div>
//                                         </Link>
//                                     {/* <div className="flex flex-col items-center text-black cursor-pointer">
//                                         <GiEternalLove />
//                                         <h6 className=" text-black">My Favorite</h6>
//                                     </div> */}
//                                     </>
//                                 ):(<></>)}
//                                     {isAuthenticated ? (
//                                         <div className="relative" ref={profileDropdownRef}>
//                                             <button
//                                                 onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
//                                                 className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 profile-dropdown-trigger"  // Add this class
//                                             >
//                                                 {user?.image ? (
//                                                     <ProductImage
//                                                         product={user?.image || ''}
//                                                         width={32}
//                                                         height={32}
//                                                         className="rounded-full"
//                                                     />
//                                                 ) : (
//                                                     <FaUserCircle className="text-pink-500" size={32} />
//                                                 )}
//                                             </button>

//                                             {isProfileDropdownOpen && (
//                                                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
//                                                     <Link
//                                                         href=""
//                                                         className=" profile-dropdown-item block px-4 py-[10px] font-bold text-black hover:bg-gray-100"
//                                                         onClick={(e) => e.stopPropagation()}  
//                                                     >
//                                                         <ModalController></ModalController>
//                                                     </Link>
//                                                     <Link
//                                                         href="/myOrders"
//                                                         className="block px-4 py-[10px] font-bold text-black-700 hover:bg-gray-100"
//                                                         onClick={(e) => e.stopPropagation()}  // Add this to prevent event bubbling
//                                                     >
//                                                         Orders
//                                                     </Link>
//                                                     <Link
//                                                         href="/myOrders"
//                                                         className="block px-4 py-[10px] font-bold text-black-700 hover:bg-gray-100"
//                                                         onClick={(e) => e.stopPropagation()}  // Add this to prevent event bubbling
//                                                     >
//                                                         Favorite
//                                                     </Link>
//                                                     <Link
//                                                         href="#"
//                                                         onClick={(e) => {
//                                                             e.preventDefault();
//                                                             e.stopPropagation();  // Add this
//                                                             setIsLocationModalOpen(true);
//                                                             setIsProfileDropdownOpen(false);
//                                                         }}
//                                                         className="block px-4 py-[10px] font-bold text-black-700 hover:bg-gray-100"
//                                                     >
//                                                         My Address
//                                                     </Link>
//                                                     <button
//                                                         onClick={(e) => {
//                                                             e.stopPropagation();  // Add this
//                                                             logout();
//                                                         }}
//                                                         className="block w-full text-left px-4 py-[10px] text-sm text-red-600 hover:bg-gray-100"
//                                                     >
//                                                         Logout
//                                                     </button>
//                                                 </div>
//                                             )}
//                                         </div>
//                                     ) : (
//                                         <Button
//                                             onClick={() => setShowLoginModal(true)}
//                                             className="text-white rounded-2xl px-4 py-2"
//                                             style={{ background: "linear-gradient(272deg, rgb(255 95 7 / 63%) 10%, rgb(214, 40, 146) 100%)" }}
//                                         >
//                                             Login
//                                         </Button>
//                                     )}

//                                     <Button className="rounded-2xl text-sm relative " onClick={() => setIsCartOpen(true)} style={{ background: "linear-gradient(272deg, rgb(255 95 7 / 63%) 10%, rgb(214, 40, 146) 100%)" }}>
//                                         <div className="flex items-center gap-1 ">
//                                             <IoCartOutline />
//                                             <span>Cart ({cartItems.length})</span>
//                                             {cartItems.length > 0 && (
//                                                 <span className="ml-1">{totalAmount.toFixed(2)}</span>
//                                             )}
//                                         </div>
//                                         {cartItems.length > 0 && (
//                                             <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
//                                                 {cartItems.length}
//                                             </span>
//                                         )}
//                                     </Button>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Render Modals */}
//             <Modal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} onLoginRequired={() => {
//                 setIsCartOpen(false);
//                 setShowLoginModal(true);
//             }} />
//             {showLoginModal && <LoginModal onClose={() => setShowLoginModal(false)} />}
//             {isLocationModalOpen && (
//                 <HeaderWithMap
//                     isOpen={isLocationModalOpen}
//                     onClose={() => setIsLocationModalOpen(false)}
//                 />
//             )}
//         </div>
//     );
// }

// function handleClickOutside(this: Document, ev: MouseEvent) {
//     throw new Error("Function not implemented.");
// }
