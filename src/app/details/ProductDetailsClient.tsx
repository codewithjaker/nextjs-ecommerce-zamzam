/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import React, { useState, useEffect, Suspense, useCallback, useRef } from "react";
import { useSearchParams } from 'next/navigation';
import { FiAlertTriangle, FiCpu, FiSmartphone, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { IoStorefrontOutline } from "react-icons/io5";
import { CiDeliveryTruck } from "react-icons/ci";

import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchRelatedProducts, fetchSingleProduct } from "@/store/slices/homeSlice";
import ProductImage from "@/components/common/ProductImage";
import { addToCart } from "@/store/slices/cartSlice";

import toast from "react-hot-toast";
import Magnifier from "@/components/common/ImageMagnifier";
import Card from "@/components/common/Card";
import {
    FaArrowRight, FaEnvelope, FaGlobe,
    FaHeadset, FaMapMarkerAlt, FaPhone, FaPhoneAlt,
    FaPlay, FaShieldAlt, FaShippingFast, FaShoppingBag,
    FaStar, FaSubway, FaHeart, FaRegHeart, FaShare,
    FaCopy, FaCheckCircle, FaTimes,
    FaPlus, FaMinus,
} from "react-icons/fa";
import { viewCard } from "@/store/slices/viewSlice";
import { ProductWhatsApp } from "@/components/common/ShareProduct";
import ShareProductButtons from "@/components/common/ShareProductButtons";
import UniversalVideoPlayer from "@/components/shareUi/videoPlayer";
import ProductDetailsModal from "@/components/common/ModalProduct";


const colorClassMap = {
    red: 'bg-red-500',
    green: 'bg-green-500',
    black: 'bg-black',
    white: 'bg-white border',

    blue: 'bg-blue-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
    silver: 'bg-gray-300',

    burgundy: 'bg-[#800020]',
    'phantom black': 'bg-[#0f0f0f]',
    'midnight black': 'bg-[#0b0e17]',
    'sky blue': 'bg-sky-400',
    'stellar blue': 'bg-blue-700',

    'cloud purple': 'bg-[#c4b5fd]',
    'coral pink': 'bg-[#f88379]',
    'rosewood red': 'bg-[#65000b]',

    'mars green': 'bg-emerald-600',
    'moonlight white': 'bg-[#f8fafc] border',
    'lunar titanium': 'bg-gray-400',

    desert: 'bg-[#edc9af]',
    natural: 'bg-[#e5d3b3]',
};

const ProductDetailsSkeleton = () => (
    <div className="container mx-auto md:px-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col-reverse gap-[15px] md:gap-4 md:flex-row animate-pulse">
                <div className="w-full md:w-[80%] h-[400px] bg-gray-200 rounded-lg"></div>
            </div>

            <div className="space-y-6">
                <div>
                    <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                </div>

                <div className="space-y-4">
                    {[1, 2].map((i) => (
                        <div key={i} className="flex gap-4">
                            <div className="w-20 h-8 bg-gray-200 rounded"></div>
                            <div className="flex-1 h-8 bg-gray-200 rounded"></div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="h-24 bg-gray-200 rounded-lg"></div>
                    <div className="h-24 bg-gray-200 rounded-lg"></div>
                </div>

                <div className="flex gap-4">
                    <div className="w-44 h-14 bg-gray-200 rounded-lg"></div>
                    <div className="flex-1 h-14 bg-gray-200 rounded-lg"></div>
                </div>

                <div className="h-32 bg-gray-200 rounded-2xl"></div>
            </div>
        </div>

        <div className="mt-8">
            <div className="h-24 bg-gray-200 rounded-lg mb-6"></div>
            <div className="h-12 bg-gray-200 rounded w-3/4"></div>
        </div>
    </div>
);


// Premium Compact Video Player Component
const PremiumCompactVideoPlayer = ({ videoUrl, title, thumbnail }: {
    videoUrl: string;
    title: string;
    thumbnail?: string;
}) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [videoError, setVideoError] = useState(false);
    const [autoPlayOnHover, setAutoPlayOnHover] = useState(false);
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    // Thumbnail source priority:
    // 1. Provided thumbnail prop
    // 2. YouTube thumbnail (if YouTube URL)
    // 3. Default placeholder
    const getThumbnailSrc = () => {
        if (thumbnail) return thumbnail;

        if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) {
            const videoId = videoUrl.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)?.[1];
            if (videoId) {
                return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
            }
        }

        return null;
    };

    const thumbnailSrc = getThumbnailSrc();

    const handleMouseEnter = () => {
        setIsHovered(true);

        // Auto-play video after 1.5 seconds of hovering
        hoverTimeoutRef.current = setTimeout(() => {
            if (!isPlaying) {
                setAutoPlayOnHover(true);
                handleVideoPlay();
            }
        }, 1500);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);

        // Clear the hover timeout
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
            hoverTimeoutRef.current = null;
        }

        // Stop auto-played video when mouse leaves (optional)
        if (autoPlayOnHover && isPlaying) {
            setIsPlaying(false);
            setAutoPlayOnHover(false);
        }
    };

    const handleVideoPlay = () => {
        setIsLoading(true);
        setIsPlaying(true);
        setVideoError(false);
        setTimeout(() => setIsLoading(false), 500);
    };

    const handleVideoClose = () => {
        setIsPlaying(false);
        setAutoPlayOnHover(false);
    };

    const handleVideoError = () => {
        setVideoError(true);
        setIsLoading(false);
        toast.error('Failed to load video');
    };

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (hoverTimeoutRef.current) {
                clearTimeout(hoverTimeoutRef.current);
            }
        };
    }, []);

    if (!videoUrl || videoUrl === "/" || videoError) {
        return (
            <div className="relative w-full aspect-video bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                    <div className="relative mb-4">
                        <div className="relative bg-gray-200 p-4 rounded-full">
                            <FaPlay className="text-2xl text-gray-400" />
                        </div>
                    </div>
                    <div className="text-center">
                        <p className="text-gray-600 text-sm font-medium mb-1">Product Video</p>
                        <p className="text-gray-500 text-xs">Video not available</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className="relative w-full rounded-xl overflow-hidden group"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {isLoading && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/95 rounded-xl">
                    <div className="text-center">
                        <div className="relative w-12 h-12 mx-auto mb-3">
                            <div className="absolute inset-0 border-3 border-transparent border-t-blue-500 border-r-blue-500 rounded-full animate-spin"></div>
                        </div>
                        <p className="text-gray-600 text-sm font-medium">Loading video...</p>
                    </div>
                </div>
            )}

            {!isPlaying ? (
                <div
                    className="relative w-full aspect-video cursor-pointer overflow-hidden rounded-xl"
                    onClick={handleVideoPlay}
                >
                    {/* Thumbnail with enhanced showcase */}
                    {thumbnailSrc ? (
                        <div className="relative w-full h-full">
                            {/* Main Thumbnail Image */}
                            <div className="absolute inset-0 bg-black">
                                <ProductImage
                                    product={thumbnailSrc}
                                    width={1920}
                                    height={1080}
                                    className="w-full h-full object-contain transition-all duration-700 group-hover:scale-105"
                                />
                            </div>

                            {/* Gradient overlay for better text/icon visibility */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

                            {/* Animated gradient border effect on hover */}
                            <div className={`absolute inset-0 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                                <div className="absolute inset-0 rounded-xl"
                                    style={{
                                        background: 'linear-gradient(45deg, transparent 30%, rgba(59, 130, 246, 0.3) 50%, transparent 70%)',
                                        backgroundSize: '200% 200%',
                                        animation: isHovered ? 'shimmer 3s infinite' : 'none'
                                    }}>
                                </div>
                            </div>

                            {/* Play button with sophisticated animation */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className={`relative transform transition-all duration-500 ${isHovered ? 'scale-125' : 'scale-100'}`}>
                                    {/* Outer glow ring */}
                                    <div className={`absolute -inset-8 bg-blue-500/20 rounded-full blur-xl transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>

                                    {/* Main play button */}
                                    <div className="relative bg-white/95 backdrop-blur-md p-6 rounded-full shadow-2xl border-2 border-white/50">
                                        <FaPlay className="text-4xl text-blue-600 ml-1 transition-all duration-300" />
                                    </div>

                                    {/* Pulsing rings on hover */}
                                    {isHovered && (
                                        <>
                                            <div className="absolute -inset-6">
                                                <div className="absolute inset-0 border-3 border-white/40 rounded-full animate-ping-slow"></div>
                                            </div>
                                            <div className="absolute -inset-4">
                                                <div className="absolute inset-0 border-2 border-white/60 rounded-full animate-ping-fast"></div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Video title overlay */}
                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                <div className={`transition-all duration-500 transform ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                                    <div className="bg-gradient-to-r from-black/80 to-black/60 backdrop-blur-md rounded-lg p-4 border border-white/10">
                                        <p className="text-white text-lg font-semibold mb-1">{title}</p>
                                        <div className="flex items-center gap-2 text-white/80 text-sm">
                                            <FaPlay className="text-xs" />
                                            <span>Hover to auto-play or click to watch</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Loading progress bar for auto-play */}
                            {isHovered && !isPlaying && (
                                <div className="absolute top-0 left-0 right-0 h-1 bg-white/20 overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 animate-loading-bar"></div>
                                </div>
                            )}

                        </div>
                    ) : (
                        // Enhanced fallback when no thumbnail
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-blue-100 flex flex-col items-center justify-center">
                            <div className="relative mb-6 group-hover:scale-110 transition-transform duration-500">
                                <div className="bg-white p-6 rounded-full shadow-2xl border-4 border-blue-200">
                                    <FaPlay className="text-4xl text-blue-600 ml-1" />
                                </div>
                                {isHovered && (
                                    <div className="absolute -inset-4">
                                        <div className="absolute inset-0 border-3 border-blue-400/40 rounded-full animate-ping"></div>
                                    </div>
                                )}
                            </div>
                            <div className="text-center space-y-3 px-8">
                                <p className="text-gray-800 text-lg font-bold tracking-wide">WATCH PRODUCT VIDEO</p>
                                <p className="text-gray-600 text-sm max-w-md">{title}</p>
                                {isHovered && (
                                    <div className="mt-4 animate-fade-in">
                                        <p className="text-blue-600 text-xs font-medium bg-white/80 inline-block px-4 py-2 rounded-full">
                                            Auto-playing...
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                <div className="relative w-full rounded-xl overflow-hidden" style={{ height: '700px' }}>
                    <button
                        onClick={handleVideoClose}
                        className="absolute top-4 right-4 z-20 p-3 bg-black/70 hover:bg-black/90 rounded-full transition-all duration-300 text-white shadow-lg hover:scale-110 group"
                    >
                        <FaTimes className="text-lg group-hover:rotate-90 transition-transform duration-300" />
                    </button>

                    <div className="relative w-full h-full">
                        <UniversalVideoPlayer
                            videoUrl={videoUrl}
                            title={title}
                            description="Product video"
                            className="absolute inset-0 w-full h-full rounded-xl"
                            autoPlay={true}
                            controls={true}
                            onError={handleVideoError}
                        />
                    </div>
                </div>
            )}

            <style jsx>{`
                @keyframes ping-slow {
                    0%, 100% { 
                        transform: scale(1); 
                        opacity: 1; 
                    }
                    50% { 
                        transform: scale(1.2); 
                        opacity: 0.3; 
                    }
                }
                
                @keyframes ping-fast {
                    0%, 100% { 
                        transform: scale(1); 
                        opacity: 1; 
                    }
                    50% { 
                        transform: scale(1.15); 
                        opacity: 0.5; 
                    }
                }
                
                @keyframes shimmer {
                    0% { background-position: 200% 0; }
                    100% { background-position: -200% 0; }
                }
                
                @keyframes loading-bar {
                    0% { width: 0%; }
                    100% { width: 100%; }
                }
                
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .animate-ping-slow {
                    animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
                }
                
                .animate-ping-fast {
                    animation: ping-fast 2s cubic-bezier(0, 0, 0.2, 1) infinite;
                }
                
                .animate-loading-bar {
                    animation: loading-bar 1.5s ease-out forwards;
                }
                
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};




// Image Gallery Component with Advanced Quick View Modal
// Image Gallery Component with Advanced Quick View Modal
const ImageGallery = ({
    item,
    images,
    selectedImage,
    onSelectImage,
    selectedVariantImages = [],
    selectedVariant = null // New prop added
}: {
    item: any,
    images: any[],
    selectedImage: number,
    onSelectImage: (index: number) => void,
    selectedVariantImages?: any[],
    selectedVariant?: any // New prop type
}) => {
    const imageContainerRef = useRef<HTMLDivElement>(null);
    const modalImageListRef = useRef<HTMLDivElement>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isQuickModalOpen, setIsQuickModalOpen] = useState(false);

    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isModalOpen]);

    // Combine all images
    const allImages = [
        ...images.filter(image => !image.product_variant_id),
        ...selectedVariantImages
    ];

    const totalImages = allImages.length;
    if (totalImages === 0) return null;

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleScrollThumb = (index: number) => {
        const container = modalImageListRef.current;
        if (container) {
            const thumb = container.children[index] as HTMLElement;
            if (thumb) {
                thumb.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
        onSelectImage(index);
    };

    const scrollToThumbnail = (index: number) => {
        if (imageContainerRef.current) {
            const container = imageContainerRef.current;
            const thumbnail = container.children[index] as HTMLElement;
            if (thumbnail) {
                const scrollLeft = thumbnail.offsetLeft - container.offsetWidth / 2 + thumbnail.offsetWidth / 2;
                container.scrollTo({
                    left: scrollLeft,
                    behavior: 'smooth'
                });
            }
        }
    };

    const handleImageSelect = (index: number) => {
        onSelectImage(index);
        scrollToThumbnail(index);
        handleScrollThumb(index);
    };

    return (
        <div className="space-y-3 md:space-y-4">
            {/* Main Image Container */}
            <div className="relative bg-white rounded-lg md:rounded-xl p-3 md:p-4 shadow-sm border border-gray-100 group overflow-hidden">
                {/* Mobile Navigation Arrows */}
                <div className="flex lg:hidden justify-between items-center absolute inset-y-0 left-2 right-2 z-30 pointer-events-none px-1">
                    <button
                        onClick={(e) => { e.stopPropagation(); handleImageSelect((selectedImage - 1 + totalImages) % totalImages); }}
                        className="pointer-events-auto w-8 h-8 bg-white/90 backdrop-blur-sm shadow-lg border border-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 hover:scale-110 transition-all duration-300"
                    >
                        <FiChevronLeft className="text-lg" />
                    </button>

                    <button
                        onClick={(e) => { e.stopPropagation(); handleImageSelect((selectedImage + 1) % totalImages); }}
                        className="pointer-events-auto w-8 h-8 bg-white/90 backdrop-blur-sm shadow-lg border border-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 hover:scale-110 transition-all duration-300"
                    >
                        <FiChevronRight className="text-lg" />
                    </button>
                </div>

                {/* Desktop Navigation Arrows */}
                <div className="hidden lg:flex justify-between items-center absolute inset-y-0 left-4 right-4 z-30 pointer-events-none px-2">
                    <button
                        onClick={(e) => { e.stopPropagation(); handleImageSelect((selectedImage - 1 + totalImages) % totalImages); }}
                        className="pointer-events-auto w-10 h-10 bg-white/90 backdrop-blur-sm shadow-lg border border-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 hover:scale-110 transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0"
                    >
                        <FiChevronLeft className="text-xl" />
                    </button>

                    <button
                        onClick={(e) => { e.stopPropagation(); handleImageSelect((selectedImage + 1) % totalImages); }}
                        className="pointer-events-auto w-10 h-10 bg-white/90 backdrop-blur-sm shadow-lg border border-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 hover:scale-110 transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-x-[10px] group-hover:translate-x-0"
                    >
                        <FiChevronRight className="text-xl" />
                    </button>
                </div>

                {/* Main Image Wrapper - Click to Open Modal */}
                <div
                    onClick={handleOpenModal}
                    className="relative w-full max-w-lg mx-auto aspect-square cursor-zoom-in"
                >
                    {/* Desktop - Magnifier */}
                    <div className="hidden lg:block rounded-lg overflow-hidden transition-opacity duration-300">
                        <Magnifier
                            src={allImages[selectedImage]?.path || ''}
                            width={520}
                            height={520}
                            zoomLevel={1.6}
                            magnifierSize={170}
                        />
                    </div>

                    {/* Mobile - Simple Image */}
                    <div className="lg:hidden w-full h-full">
                        <ProductImage
                            product={allImages[selectedImage]?.path || ''}
                            width={400}
                            height={400}
                            className="w-full h-full object-contain rounded-lg select-none transition-transform duration-300"
                        />
                    </div>

                    {/* Image Counter */}
                    <div className="absolute top-2 md:top-4 right-2 md:right-4 bg-black/70 text-white px-2 py-1 rounded-md text-xs font-medium backdrop-blur-sm z-10 pointer-events-none">
                        {selectedImage + 1} / {totalImages}
                    </div>
                </div>
            </div>

            {/* Thumbnail Navigation - Mobile & Desktop */}
            <div className="px-1 md:px-2 ">
                <div className="flex gap-2 p-5 md:gap-3 overflow-x-auto pb-1 md:pb-2" ref={imageContainerRef}>
                    {allImages.map((image: any, index: number) => (
                        <button
                            key={index}
                            onClick={() => handleImageSelect(index)}
                            className={`flex-shrink-0 w-14 h-14 md:w-20 md:h-20 border-2 rounded-lg overflow-hidden transition-all duration-200 relative group/thumbs ${selectedImage === index
                                ? "border-blue-500 shadow-md scale-105 ring-2 ring-blue-200 ring-offset-1 md:ring-offset-2"
                                : "border-gray-200 hover:border-gray-400 grayscale hover:grayscale-0"
                                }`}
                        >
                            <ProductImage
                                product={image?.path}
                                width={56}
                                height={56}
                                className="w-full h-full object-cover"
                            />
                            {selectedImage === index && (
                                <div className="absolute inset-0 bg-blue-500/10"></div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* --- QUICK VIEW MODAL (Split Layout) --- */}
            {isModalOpen && (
                <div
                    className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-2 md:p-4"
                    onClick={handleCloseModal}
                >
                    {/* CLOSE BUTTON */}
                    <button
                        onClick={handleCloseModal}
                        className="absolute top-3 md:top-5 right-3 md:right-5 z-50 text-white text-2xl md:text-3xl bg-black/50 rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center"
                    >
                        ✕
                    </button>

                    {/* LEFT THUMBNAILS - Desktop Only */}
                    <div className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 max-h-[70vh] overflow-y-auto z-40"
                        onClick={(e) => e.stopPropagation()}>
                        {allImages.map((img, i) => (
                            <button
                                key={i}
                                onClick={() => handleImageSelect(i)}
                                className={`w-16 h-16 rounded-md overflow-hidden border-2 transition ${selectedImage === i
                                    ? "border-orange-500"
                                    : "border-transparent opacity-70 hover:opacity-100"
                                    }`}
                            >
                                <ProductImage
                                    product={img.path}
                                    width={64}
                                    height={64}
                                    className="w-full h-full object-cover"
                                />
                            </button>
                        ))}
                    </div>

                    {/* BOTTOM THUMBNAILS - Mobile Only */}
                    <div className="md:hidden absolute bottom-4 left-0 right-0 z-40 px-4"
                        onClick={(e) => e.stopPropagation()}>
                        <div className="flex gap-2 overflow-x-auto pb-2 justify-center">
                            {allImages.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleImageSelect(i)}
                                    className={`flex-shrink-0 w-12 h-12 rounded-md overflow-hidden border-2 ${selectedImage === i
                                        ? "border-orange-500"
                                        : "border-transparent opacity-70"
                                        }`}
                                >
                                    <ProductImage
                                        product={img.path}
                                        width={48}
                                        height={48}
                                        className="w-full h-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* MAIN IMAGE */}
                    <div
                        className="relative w-full max-w-4xl max-h-[80vh] mx-auto rounded-xl md:rounded-3xl overflow-hidden shadow-2xl bg-black/20 backdrop-blur-sm"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Product Image */}
                        <ProductImage
                            product={allImages[selectedImage]?.path}
                            width={1200}
                            height={1200}
                            className="w-full max-h-[80vh] object-contain rounded-xl md:rounded-3xl"
                        />

                        {/* Left Arrow */}
                        <button
                            onClick={() =>
                                handleImageSelect((selectedImage - 1 + totalImages) % totalImages)
                            }
                            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white/100 p-2 md:p-3 rounded-full shadow-lg transition-all duration-200"
                        >
                            <FiChevronLeft size={20} className="md:w-7 md:h-7" />
                        </button>

                        {/* Right Arrow */}
                        <button
                            onClick={() =>
                                handleImageSelect((selectedImage + 1) % totalImages)
                            }
                            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white/100 p-2 md:p-3 rounded-full shadow-lg transition-all duration-200"
                        >
                            <FiChevronRight size={20} className="md:w-7 md:h-7" />
                        </button>
                    </div>

                    {/* BOTTOM BAR */}
                    <div className="fixed bottom-2 md:bottom-4 left-2 md:left-4 right-2 md:right-4 z-50"
                        onClick={(e) => e.stopPropagation()}>
                        <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl md:rounded-2xl shadow-xl p-3 md:p-4 max-w-4xl mx-auto flex items-center justify-between gap-3 transition-transform duration-300">
                            {/* Product Info */}
                            <div className="text-white flex flex-col gap-1 flex-1 min-w-0">
                                <h3 className="font-semibold text-sm md:text-lg line-clamp-1">{item?.name}</h3>
                                <p className="text-xs md:text-sm opacity-90 line-clamp-1">
                                    {selectedVariant && item?.variants?.length > 0
                                        ? selectedVariant.sale_price
                                        : item?.product_detail?.sale_price
                                    } {item?.product_detail?.currency_code || 'AED'}
                                </p>
                            </div>

                            {/* Add to Cart Button */}
                            <button
                                onClick={() => {
                                    setIsQuickModalOpen(true);
                                    handleCloseModal();
                                }}
                                className="px-4 md:px-6 py-2 md:py-3 bg-orange-500/90 hover:bg-orange-600/90 text-white rounded-full font-semibold text-sm md:text-base shadow-lg hover:scale-105 transform transition-all duration-200 whitespace-nowrap"
                            >
                                Add to cart
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {isQuickModalOpen && (
                <ProductDetailsModal
                    //@ts-ignore
                    product={item}
                    onClose={() => setIsQuickModalOpen(false)}
                />
            )}
        </div>
    );
};

// Premium Compact Shop Info Component
const PremiumCompactShopInfo = () => {
    const [expanded, setExpanded] = useState(false);
    const [isLiked, setIsLiked] = useState(false);
    const [copied, setCopied] = useState(false);
    const [showShareMenu, setShowShareMenu] = useState(false);

    const contactNumbers = [
        { number: "+971 52 318 9175", tag: "Primary" },
        { number: "+971 52 243 5761", tag: "WhatsApp" },
    ];

    const storeLocations = [
        { name: "Mustaqbal Zamzam", address: "Opp. Gold Souq Metro, Deira", type: "Main Store" },
        { name: "Bur Dubai", address: "Amwaj Building, GS Shop 2", type: "Branch" },
    ];

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText("https://mustaqbalzamzam.com");
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
            setShowShareMenu(false);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    return (
        <div onClick={() => setExpanded(!expanded)} className="bg-white rounded-xl border cursor-pointer border-gray-200 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md">
            <div className="p-4 border-b border-gray-100">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-2.5 rounded-lg">
                                <FaShoppingBag className="text-white text-base" />
                            </div>
                            <div className="absolute -bottom-1 -right-1 bg-green-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px] border border-white">
                                ✓
                            </div>
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 text-sm">Mustaqbal Zamzam</h3>
                            <div className="flex items-center gap-1 mt-0.5">
                                <div className="flex text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar key={i} className="text-[10px]" />
                                    ))}
                                </div>
                                <span className="text-xs text-gray-500 ml-1">4.9 • Since 2010</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setIsLiked(!isLiked)}
                            className="p-1.5 text-gray-400 hover:text-red-500 hidden transition-colors"
                        >
                            {isLiked ? <FaHeart className="text-red-500 text-sm" /> : <FaRegHeart className="text-sm" />}
                        </button>
                        <button
                            onClick={() => setShowShareMenu(!showShareMenu)}
                            className="p-1.5 hidden cursor-pointer text-gray-400 hover:text-blue-500 transition-colors relative"
                        >
                            <FaShare className="text-sm" />
                            {showShareMenu && (
                                <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-2 min-w-[160px] z-10">
                                    <button
                                        onClick={handleCopyLink}
                                        className="w-full flex items-center justify-between p-2 hover:bg-gray-50 rounded transition-colors text-sm"
                                    >
                                        <span className="text-gray-700">Copy Link</span>
                                        {copied ? <FaCheckCircle className="text-green-500 text-xs" /> : <FaCopy className="text-xs" />}
                                    </button>
                                    <a
                                        href="https://www.mustaqbalzamzam.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block w-full text-left p-2 hover:bg-gray-50 rounded transition-colors text-sm text-gray-700"
                                    >
                                        Visit Website
                                    </a>
                                </div>
                            )}
                        </button>
                        <button
                            
                            className="p-1.5 cursor-pointer text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            <FaArrowRight className={`text-sm transform transition-transform duration-300 ${expanded ? 'rotate-90' : ''}`} />
                        </button>
                    </div>
                </div>
            </div>

            {expanded && (
                <div className="p-4 border-t border-gray-100 space-y-4 animate-fadeIn">
                    <div>
                        <h4 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-2">
                            <FaPhone className="text-green-600 text-xs" />
                            Contact
                        </h4>
                        <div className="space-y-2">
                            {contactNumbers.map((item, idx) => (
                                <a
                                    key={idx}
                                    href={`tel:${item.number.replace(/\s/g, '')}`}
                                    className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group border border-gray-100"
                                >
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                            <FaPhoneAlt className="text-blue-600 text-xs" />
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-900 text-sm block">{item.number}</span>
                                            <span className="text-xs text-gray-500">{item.tag}</span>
                                        </div>
                                    </div>
                                    <FaArrowRight className="text-gray-400 text-xs group-hover:text-blue-500 transition-colors" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-2">
                            <FaMapMarkerAlt className="text-red-600 text-xs" />
                            Locations
                        </h4>
                        <div className="space-y-2">
                            {storeLocations.map((store, idx) => (
                                <div key={idx} className="p-2.5 border border-gray-200 rounded-lg hover:border-blue-200 transition-colors">
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="font-medium text-gray-900 text-sm">{store.name}</span>
                                        <span className="text-xs bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">
                                            {store.type}
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-600 flex items-start gap-1">
                                        <FaSubway className="text-gray-400 text-xs mt-0.5 flex-shrink-0" />
                                        {store.address}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2">
                        <a
                            href="https://www.mustaqbalzamzam.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group border border-blue-100"
                        >
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                                <FaGlobe className="text-blue-600 text-sm" />
                            </div>
                            <span className="font-medium text-gray-900 text-xs">Website</span>
                            <span className="text-gray-500 text-[10px] mt-0.5">Explore More</span>
                        </a>
                        <a
                            href="mailto:mustaqbalzamzam4@gmail.com"
                            className="flex flex-col items-center p-3 bg-red-50 rounded-lg hover:bg-red-100 transition-colors group border border-red-100"
                        >
                            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                                <FaEnvelope className="text-red-600 text-sm" />
                            </div>
                            <span className="font-medium text-gray-900 text-xs">Email</span>
                            <span className="text-gray-500 text-[10px] mt-0.5">Quick Response</span>
                        </a>
                    </div>

                    <div className="pt-3 border-t border-gray-100">
                        <div className="grid grid-cols-3 gap-2 text-center">
                            <div className="space-y-1">
                                <div className="bg-blue-50 text-blue-600 rounded-lg p-1.5 mx-auto w-8 h-8 flex items-center justify-center">
                                    <FaShieldAlt className="text-sm" />
                                </div>
                                <span className="text-xs font-medium text-gray-700">Secure</span>
                            </div>
                            <div className="space-y-1">
                                <div className="bg-green-50 text-green-600 rounded-lg p-1.5 mx-auto w-8 h-8 flex items-center justify-center">
                                    <FaShippingFast className="text-sm" />
                                </div>
                                <span className="text-xs font-medium text-gray-700">Fast Delivery</span>
                            </div>
                            <div className="space-y-1">
                                <div className="bg-yellow-50 text-yellow-600 rounded-lg p-1.5 mx-auto w-8 h-8 flex items-center justify-center">
                                    <FaHeadset className="text-sm" />
                                </div>
                                <span className="text-xs font-medium text-gray-700">Support</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out;
                }
            `}</style>
        </div>
    );
};

const ProductDetailsContent = () => {
    const dispatch = useDispatch<AppDispatch>();
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedColor, setSelectedColor] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState("description");
    const searchParams = useSearchParams();
    const productId = searchParams?.get('pId') || '';
    const slug = searchParams?.get('slug') || '';
    const locationState = useSelector((state: RootState) => state.location);
    const { singleProduct, loading, related_products } = useSelector((state: RootState) => state.data);
    const [currentStock, setCurrentStock] = useState<number>(0);
    const [selectedVariant, setSelectedVariant] = useState<any>(null);
    const [selectedAttributes, setSelectedAttributes] = useState<{
        id: number;
        value: string;
        name: string;
        variantId?: number;
    }[]>([]);
    const [isInCart, setIsInCart] = useState(false);
    const cartItems = useSelector((state: RootState) => state.cart.items);
    const [selectedVariantImages, setSelectedVariantImages] = useState<any[]>([]);

    const getQueryParams = () => ({
        id: productId || '',
    });

    const getCatProductQueryParams = useCallback(() => ({
        category_id: singleProduct?.category_id || '',
        per_page: 12
    }), [singleProduct?.category_id]);

    useEffect(() => {
        if (singleProduct?.category_id) {
            dispatch(fetchRelatedProducts(getCatProductQueryParams()) as any);
        }
    }, [dispatch, singleProduct?.category_id, getCatProductQueryParams]);

    const checkStock = (variant?: any) => {
        if (!singleProduct) return 0;

        if (variant) {
            const variantStock = singleProduct.stock?.find(s =>
                s.variant_id == variant.id &&
                s.product_id == variant.product_id
            );

            return variantStock?.available_quantity || 0;
        }

        const mainStock = singleProduct.stock?.find(s =>
            !s.variant_id &&
            s.product_id == singleProduct.id
        );
        return mainStock?.available_quantity || 0;
    };

    useEffect(() => {
        if (selectedVariant == null) {
            setCurrentStock(0);
        }
    }, [selectedVariant])

    useEffect(() => {
        dispatch(fetchSingleProduct(getQueryParams()));
    }, [locationState?.country, productId, dispatch]);

    useEffect(() => {
        if (singleProduct?.name) {
            document.title = `${singleProduct?.meta_title || singleProduct.name} | Mustaqbal Zamzam`;
        }
    }, [singleProduct]);

    useEffect(() => {
        if (!singleProduct || !cartItems) return;

        const cartItem = cartItems.find(item => {
            if (!item || !item.id) return false;

            const sameProduct = item.id == singleProduct.id;

            if (!selectedAttributes.length) return sameProduct;

            const currentAttributesKey = selectedAttributes
                .map(attr => `${attr?.id}-${attr?.value}`)
                .filter(Boolean)
                .sort()
                .join('_');

            const itemAttributesKey = item.selectedAttributes
                ?.map(attr => `${attr?.id}-${attr?.value}`)
                .filter(Boolean)
                .sort()
                .join('_');

            return sameProduct && currentAttributesKey == itemAttributesKey;
        });

        if (cartItem) {
            setIsInCart(true);
            setQuantity(cartItem.quantity || 1);
        } else {
            setIsInCart(false);
            setQuantity(1);
        }
    }, [singleProduct, cartItems, selectedAttributes]);

    useEffect(() => {
        if (!singleProduct?.product_images) return;

        let vImages: any[] = [];

        // Priority 1: Use images of the fully matched variant
        if (selectedVariant) {
            vImages = singleProduct.product_images.filter(
                (img: any) => String(img.product_variant_id) === String(selectedVariant.id)
            );
        }

        // Priority 2: If no variant images or no full match, use images of the selected attributes (e.g. Color)
        if (vImages.length === 0 && selectedAttributes.length > 0) {
            for (const attr of selectedAttributes) {
                const attrImages = singleProduct.product_images.filter(
                    (img: any) => String(img.attribute_value_id) === String(attr.id)
                );
                if (attrImages.length > 0) {
                    vImages = attrImages;
                    break;
                }
            }
        }

        setSelectedVariantImages(vImages);

        // Logic to show selected variant/attribute image on the main display
        if (vImages.length > 0) {
            const baseImages = singleProduct.product_images.filter((img: any) => !img.product_variant_id) || [];
            const allGalleryImages = [...baseImages, ...vImages];
            const firstImgPath = vImages[0].path;
            const newIndex = allGalleryImages.findIndex(img => img.path === firstImgPath);

            if (newIndex !== -1) {
                setSelectedImage(newIndex);
            }
        }
    }, [selectedVariant, selectedAttributes, singleProduct]);

    const handleAttributeSelect = (attr: any, isSelected: boolean) => {
        if (!singleProduct?.variants) return;

        if (isSelected) return;

        const newAttribute = {
            id: attr.id,
            value: attr.value,
            name: attr.name,
            variantId: attr.variantId
        };

        const updatedAttributes = [
            ...selectedAttributes.filter(a => a.name !== attr.name),
            newAttribute
        ];

        if (attr.name.toLowerCase() === 'color') {
            setSelectedColor(attr.value);
        }

        setSelectedAttributes(updatedAttributes);

        if (updatedAttributes.length > 0) {
            const matchingVariant = singleProduct.variants.find((variant: any) => {
                const variantAttrs = variant?.attribute_values?.map((av: any) => ({
                    id: av.id,
                    value: av.value,
                    name: av?.attributes?.name
                }));

                return updatedAttributes.every(selectedAttr =>
                    variantAttrs?.some((variantAttr: { name: string; value: string; }) =>
                        variantAttr.name === selectedAttr.name &&
                        variantAttr.value === selectedAttr.value
                    )
                ) && variantAttrs?.length === updatedAttributes.length;
            });

            setSelectedVariant(matchingVariant || null);
            setCurrentStock(checkStock(matchingVariant || null));
        } else {
            setSelectedVariant(null);
            setCurrentStock(checkStock());
        }
    };

    const handleImageSelect = (index: number) => {
        setSelectedImage(index);
    };

    const handleAddToCart = () => {
        if (!singleProduct) return;
        if (isInCart) return;

        const hasAttributes = singleProduct?.variants && singleProduct.variants.length > 0;

        if (hasAttributes && !selectedVariant) {
            toast.error('Please select all product options');
            return;
        }

        if (currentStock <= 0) {
            toast.error('Product is out of stock');
            return;
        }

        if (quantity > currentStock) {
            toast.error(`Only ${currentStock} items available`);
            return;
        }

        const cartItemKey = hasAttributes
            ? `${singleProduct.id}_${selectedAttributes
                .map(attr => `${attr.id}-${attr.value}-${attr.variantId}`)
                .sort()
                .join('_')}`
            : `${singleProduct.id}`;

        dispatch(addToCart({
            ...singleProduct,
            quantity: quantity,
            selectedAttributes: selectedAttributes,
            selectedVariantId: selectedVariant?.id,
            cartItemKey,
            product_detail: {
                ...(singleProduct?.product_detail || {}),
                sale_price: selectedVariant ? selectedVariant.sale_price : singleProduct?.product_detail?.sale_price,
                regular_price: selectedVariant ? selectedVariant.regular_price : singleProduct?.product_detail?.regular_price
            }
        }));
        setIsInCart(true);
    };

    const incrementQuantity = () => {
        const newQuantity = quantity + 1;
        setQuantity(newQuantity);
        if (singleProduct && isInCart) {
            dispatch(addToCart({
                ...singleProduct,
                quantity: newQuantity,
                selectedAttributes: selectedAttributes,
                selectedVariantId: selectedVariant?.id,
            }));
        }
    };

    const decrementQuantity = () => {
        if (quantity > 1) {
            const newQuantity = quantity - 1;
            setQuantity(newQuantity);
            if (singleProduct && isInCart) {
                dispatch(addToCart({
                    ...singleProduct,
                    quantity: newQuantity,
                    selectedAttributes: selectedAttributes,
                    selectedVariantId: selectedVariant?.id,
                }));
            }
        }
    };

    useEffect(() => {
        if (singleProduct?.variants && singleProduct.variants.length > 0) {
            const lowestVariant = singleProduct.variants.reduce((min: any, curr: any) =>
                Number(curr.sale_price) < Number(min.sale_price) ? curr : min
            );

            setSelectedVariant(lowestVariant);
            setCurrentStock(checkStock(lowestVariant));

            const attributes = lowestVariant?.attribute_values?.map((av: any) => ({
                id: av.id,
                value: av.value,
                name: av.attributes.name,
                variantId: lowestVariant.id
            }));

            setSelectedAttributes(attributes);

            const colorAttribute = attributes.find((attr: any) =>
                attr.name.toLowerCase() === 'color'
            );
            if (colorAttribute) {
                setSelectedColor(colorAttribute.value);
            }
        } else {
            setCurrentStock(checkStock());
        }
    }, [singleProduct]);

    const currentPrice = selectedVariant && singleProduct?.variants?.length > 0
        ? selectedVariant.sale_price
        : singleProduct?.product_detail?.sale_price;

    useEffect(() => {
        // @ts-ignore
        if (typeof TabbyPromo !== 'undefined' && currentPrice) {
            // @ts-ignore
            new TabbyPromo({
                selector: '#tabby-promo-wrapper',
                currency: singleProduct?.product_detail?.currency_code || 'AED',
                price: currentPrice,
                installmentsCount: 4,
                lang: 'en',
                publicKey: process.env.NEXT_PUBLIC_TABBY_PUBLIC_KEY || 'pk_test_123',
                merchantCode: process.env.NEXT_PUBLIC_TABBY_MERCHANT_CODE || 'merchant_code'
            });
        }
    }, [currentPrice, singleProduct]);

    const getCurrentProductLink = () => {
        if (!singleProduct) return '';
        if (typeof window === 'undefined') return '';

        const baseUrl = window.location.origin;
        const productSlug = singleProduct.slug || singleProduct.name?.toLowerCase().replace(/\s+/g, '-');
        const productId = singleProduct.id;

        return `${baseUrl}/details?title=${productSlug}&pId=${productId}&slug=${productSlug}`;
    }

    useEffect(() => {
        if (singleProduct && singleProduct.id) {
            //@ts-ignore
            dispatch(viewCard(singleProduct));
        }
    }, [dispatch, singleProduct]);

    console.log(singleProduct, "fahim")

    if (loading || !singleProduct) {
        return <ProductDetailsSkeleton />;
    }

    return (
        <div className="px-2 md:px-4 py-4 md:py-8 max-w-7xl mx-auto">
            <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 md:gap-8">
                {/* Left Column - Images & Video */}
                <div className="space-y-4 md:space-y-6 order-1">
                    {/* Image Gallery with Navigation */}
                    <ImageGallery
                        item={singleProduct}
                        images={singleProduct?.product_images || []}
                        selectedImage={selectedImage}
                        onSelectImage={handleImageSelect}
                        selectedVariantImages={selectedVariantImages}
                        selectedVariant={selectedVariant}
                    />

                    {/* Video Player */}
                    <div>
                        <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-2 md:mb-3">
                            {singleProduct?.name} Video
                        </h3>
                        <PremiumCompactVideoPlayer
                            videoUrl={singleProduct?.product_detail?.video_url || "/"}
                            title={singleProduct?.name}
                            thumbnail={singleProduct?.product_detail?.thumbnail} // This will use the existing thumbnail
                        />
                    </div>
                </div>

                {/* Right Column - Product Details */}
                <div className="space-y-4 md:space-y-6 order-2">
                    {/* Product Title & Price - Mobile Optimized */}
                    <div className="bg-white p-3 md:p-0 rounded-lg md:rounded-none">
                        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-2 md:mb-3 line-clamp-2">
                            {singleProduct?.name}
                        </h1>

                        <div className="flex flex-col md:flex-row md:items-center gap-3 mb-3 md:mb-4">
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl md:text-3xl font-bold text-gray-900">
                                    {
                                        selectedVariant && singleProduct?.variants?.length > 0
                                            ? selectedVariant.sale_price
                                            : singleProduct?.product_detail?.sale_price
                                    } {singleProduct?.product_detail?.currency_code || 'AED'}
                                </span>
                                {selectedVariant && singleProduct?.variants?.length > 0
                                    ? (
                                        Number(selectedVariant.discount_price) > 0 &&
                                        Number(selectedVariant.discount_price) !== Number(selectedVariant.sale_price) && (
                                            <span className="text-lg md:text-xl text-gray-500 line-through">
                                                {selectedVariant.regular_price} {singleProduct?.product_detail?.currency_code || 'AED'}
                                            </span>
                                        )
                                    )
                                    : (
                                        Number(singleProduct?.product_detail?.regular_price) > 0 &&
                                        Number(singleProduct?.product_detail?.regular_price) !== Number(singleProduct?.product_detail?.sale_price) && (
                                            <span className="text-lg md:text-xl text-gray-500 line-through">
                                                {singleProduct?.product_detail?.regular_price} {singleProduct?.product_detail?.currency_code || 'AED'}
                                            </span>
                                        )
                                    )
                                }
                            </div>
                            <span className={`self-start md:self-auto px-3 py-1 rounded-full text-xs md:text-sm font-medium ${currentStock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {currentStock > 0 ? currentStock <= 4 ? `In Stock (${currentStock})` : `Available Stock` : 'Out of Stock'}
                            </span>
                        </div>

                        {/* Tabby Promo Snippet */}
                        <div id="tabby-promo-wrapper" className="mb-4"></div>

                        {/* Key Features - Mobile Compact */}
                        {singleProduct?.product_detail?.key_features && (
                            <div className="mb-4 p-3 md:p-4 bg-blue-50 rounded-lg border border-blue-100">
                                <h4 className="text-blue-700 font-bold text-xs md:text-sm mb-1 md:mb-2 flex items-center gap-1 md:gap-2">
                                    <FiAlertTriangle className="text-blue-600 w-3 h-3 md:w-4 md:h-4" />
                                    Key Features
                                </h4>
                                <div
                                    className="text-gray-700 text-xs md:text-sm line-clamp-3 md:line-clamp-none"
                                    dangerouslySetInnerHTML={{ __html: singleProduct.product_detail.key_features }}
                                />
                            </div>
                        )}
                    </div>

                    {/* Attributes Section - Mobile Optimized */}
                    {singleProduct?.variants && singleProduct.variants.length > 0 && (
                        <div className="space-y-3 md:space-y-4 border-y py-4 md:py-6 bg-white p-3 md:p-0 rounded-lg md:rounded-none">
                            {Object.entries(
                                singleProduct?.variants?.reduce((groups: any, variant: any) => {
                                    variant.attribute_values.forEach((av: any) => {
                                        const attrName = av.attributes.name;
                                        const uniqueKey = `${av.value}_${av.id}`;

                                        if (!groups[attrName]) {
                                            groups[attrName] = new Map();
                                        }
                                        if (!groups[attrName].has(uniqueKey)) {
                                            const variantImages = singleProduct.product_images?.filter(
                                                (img: any) => {
                                                    const isAttributeImage = img.attribute_value_id == av.id;
                                                    const isVariantImage = variant.attribute_values.some((value: any) =>
                                                        value.id == av.id && img.product_variant_id == variant.id
                                                    );
                                                    return isAttributeImage || isVariantImage;
                                                }
                                            ) || [];

                                            groups[attrName].set(uniqueKey, {
                                                id: av.id,
                                                value: av.value,
                                                name: av.attributes.name,
                                                variantId: variant.id,
                                                variantImages: variantImages
                                            });
                                        }
                                    });
                                    return groups;
                                }, {})
                            ).map(([attrName, attrValuesMap]: [string, Map<string, any>]) => {
                                const attrValues = Array.from(attrValuesMap.values());
                                const isColorAttribute = attrName.toLowerCase() === 'color';

                                return (
                                    <div key={attrName} className="space-y-1 md:space-y-2">
                                        <label className="text-gray-700 font-medium text-sm">
                                            Select {attrName}:
                                        </label>
                                        <div className="flex flex-wrap gap-1 md:gap-2">
                                            {attrValues.map((attr: any) => {
                                                const isSelected = selectedAttributes.some(
                                                    a => a.value === attr.value && a.name === attr.name
                                                );

                                                return (
                                                    <div key={`${attr.id}-${attr.value}`} className="flex flex-col items-center">
                                                        {isColorAttribute && (
                                                            <span className="text-[10px] text-gray-600 mb-1 uppercase font-medium pointer-events-none">
                                                                {attr.value}
                                                            </span>
                                                        )}
                                                        <button
                                                            onClick={() => handleAttributeSelect(attr, isSelected)}
                                                            title={attr.value}
                                                            className={`inline-flex items-center justify-center transition-all duration-200 ${isColorAttribute
                                                                ? `w-8 h-8 md:w-10 md:h-10 rounded-md md:rounded-lg border-2 overflow-hidden ${isSelected ? 'ring-1 md:ring-2 ring-blue-500 ring-offset-1 md:ring-offset-2' : 'border-gray-200 hover:border-gray-300'
                                                                }`
                                                                : `px-2 md:px-4 py-1 md:py-2 border rounded-md md:rounded-lg text-xs md:text-sm ${isSelected
                                                                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                                                                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                                                                }`
                                                                }`}
                                                            aria-label={attr.value}
                                                        >
                                                            {isColorAttribute ? (
                                                                attr.variantImages && attr.variantImages.length > 0 ? (
                                                                    <ProductImage
                                                                        product={attr.variantImages[0].path}
                                                                        width={32}
                                                                        height={32}
                                                                        className="w-full h-full object-cover"
                                                                        alt={attr.value}
                                                                        title={attr.value}
                                                                    />
                                                                ) : (
                                                                    <div title={attr.value} className={`w-full h-full ${colorClassMap[attr?.value?.toLowerCase()?.trim() ?? 'bg-gray-200'] ?? 'bg-gray-200'}`} />
                                                                )
                                                            ) : attr.value}
                                                        </button>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* Specifications - Mobile Grid */}
                    <div className="grid grid-cols-2 gap-2 md:gap-3">
                        <div className="flex items-center gap-2 md:gap-3 bg-gray-50 p-2 md:p-3 rounded-lg">
                            <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                <FiSmartphone className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                            </div>
                            <div className="min-w-0">
                                <h4 className="text-xs text-gray-500">Category</h4>
                                <h4 className="font-medium text-gray-800 text-sm truncate">{singleProduct?.category?.name}</h4>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 md:gap-3 bg-gray-50 p-2 md:p-3 rounded-lg">
                            <div className="w-8 h-8 md:w-10 md:h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                <FiCpu className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                            </div>
                            <div className="min-w-0">
                                <h4 className="text-xs text-gray-500">Brand</h4>
                                <h4 className="font-medium text-gray-800 text-sm truncate">{singleProduct?.brand?.name}</h4>
                            </div>
                        </div>
                    </div>

                    {/* Cart Actions - Mobile Optimized */}
                    <div className="space-y-3 md:space-y-4 bg-white p-3 md:p-0 rounded-lg md:rounded-none">
                        <div className="">
                            {/* Quantity & Add to Cart */}
                            <div className="flex flex-col gap-2 md:flex-row">
                                <div className="flex gap-3 justify-center items-center">
                                    <div className="flex items-center justify-center border rounded-lg bg-white  md:w-auto">
                                        <button
                                            disabled={quantity == 1 || currentStock <= 0}
                                            onClick={decrementQuantity}
                                            className={`px-3 md:px-4 py-2 md:py-3 ${quantity == 1 || currentStock <= 0 ? 'text-gray-300' : 'text-gray-700 hover:text-blue-600'}`}
                                        >
                                            <FaMinus className="w-3 h-3 md:w-4 md:h-4" />
                                        </button>
                                        <span className="px-4 md:px-6 py-2 md:py-3 border-x font-medium text-center flex-1 min-w-[40px]">{quantity}</span>
                                        <button
                                            disabled={currentStock <= 0 || quantity >= currentStock}
                                            onClick={incrementQuantity}
                                            className={`px-3 md:px-4 py-2 md:py-3 ${currentStock <= 0 || quantity >= currentStock ? 'text-gray-300' : 'text-gray-700 hover:text-blue-600'}`}
                                        >
                                            <FaPlus className="w-3 h-3 md:w-4 md:h-4" />
                                        </button>
                                    </div>

                                    <button
                                        onClick={handleAddToCart}
                                        disabled={currentStock <= 0}
                                        className={`py-3 px-4 md:px-6 rounded-lg font-medium transition-all duration-300 text-sm md:text-base ${currentStock <= 0
                                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                            : 'bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800 text-white shadow-lg hover:shadow-xl'
                                            }`}
                                    >
                                        {currentStock <= 0 ? 'Out of Stock' : (isInCart ? 'Update Cart' : 'Add to Cart')}
                                    </button>
                                </div>


                                <div className="flex justify-center items-center mt-2 md:mt-0 gap-2">
                                    <ProductWhatsApp
                                        phoneNumber={`${singleProduct?.whatsapp_button|| ''}`}
                                        productName={singleProduct?.name || ""}
                                        productUrl={getCurrentProductLink()}
                                        productPrice={`${selectedVariant && singleProduct?.variants?.length > 0
                                            ? selectedVariant.sale_price
                                            : singleProduct?.product_detail?.sale_price
                                            } ${singleProduct?.product_detail?.currency_code || 'AED'}`}
                                        productId={singleProduct?.id?.toString() || ""}
                                        customMessage="Please provide more details about this product."
                                        variant="button"
                                        buttonText="WhatsApp"
                                        className="text-sm py-2"
                                    />

                                    <ShareProductButtons
                                        productUrl={getCurrentProductLink()}
                                        productName={singleProduct?.name || ''}
                                        className="text-sm  md:py-2"
                                    />
                                </div>


                            </div>

                            {/* WhatsApp & Share Buttons - Mobile Stacked */}

                        </div>
                    </div>

                    {/* Shop Info */}
                    <div className="pt-4 md:pt-6 border-t">
                        <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-3 md:mb-4">Shop Information</h3>
                        <PremiumCompactShopInfo />
                    </div>

                    {/* Delivery Info - Mobile Compact */}
                    <div className="grid grid-cols-2 gap-2 md:gap-4 p-3 md:p-4 bg-gray-50 rounded-lg md:rounded-xl">
                        <div className="flex items-center gap-2 md:gap-3">
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                <IoStorefrontOutline className="text-lg md:text-2xl text-orange-600" />
                            </div>
                            <div className="min-w-0">
                                <h4 className="text-xs text-gray-500">Shop</h4>
                                <h4 className="font-medium text-gray-800 text-xs md:text-sm truncate">{singleProduct?.shop?.site_name}</h4>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 md:gap-3">
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                <CiDeliveryTruck className="text-lg md:text-2xl text-green-600" />
                            </div>
                            <div className="min-w-0">
                                <h4 className="text-xs text-gray-500">Delivery Time</h4>
                                <h4 className="font-medium text-gray-800 text-xs md:text-sm truncate">{singleProduct?.shop?.filter_type}</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Product Tabs - Mobile Optimized */}
            <div className="mt-8 md:mt-12">
                <div className="border-b">
                    <div className="flex gap-1 overflow-x-auto scrollbar-thin -mx-2 px-2">
                        {["description", "specification", "key features", "reviews"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-3 md:px-6 py-2 md:py-3 text-xs md:text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab == tab
                                    ? "border-blue-600 text-blue-600"
                                    : "border-transparent text-gray-500 hover:text-gray-700"
                                    }`}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-4 md:mt-8 p-3 md:p-4">
                    {activeTab == "description" && (
                        <div className="prose max-w-none text-sm md:text-base overflow-x-auto">
                            <div dangerouslySetInnerHTML={{
                                __html: singleProduct?.product_detail?.description ||
                                    singleProduct?.product_detail?.meta_description ||
                                    'No description available'
                            }} />
                        </div>
                    )}
                    {activeTab == "specification" && (
                        <div className="prose max-w-none text-sm md:text-base overflow-x-auto">
                            <div dangerouslySetInnerHTML={{
                                __html: singleProduct?.product_detail?.specification ||
                                    'No specifications available'
                            }} />
                        </div>
                    )}
                    {activeTab == "key features" && (
                        <div className="prose max-w-none text-sm md:text-base overflow-x-auto">
                            <div dangerouslySetInnerHTML={{
                                __html: singleProduct?.product_detail?.key_features ||
                                    'No key features available'
                            }} />
                        </div>
                    )}
                    {activeTab == "reviews" && (
                        <div>
                            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 mb-6 md:mb-8">
                                <div className="text-center">
                                    <div className="text-3xl md:text-5xl font-bold text-gray-900">4.5</div>
                                    <div className="flex text-yellow-400 mt-2 justify-center">
                                        {[...Array(5)].map((_, i) => (
                                            <FaStar key={i} className={i < 4 ? "fill-current" : "fill-gray-300"} />
                                        ))}
                                    </div>
                                    <p className="text-gray-500 text-xs md:text-sm mt-1">Based on 128 reviews</p>
                                </div>
                                <div className="flex-1 w-full">
                                    {[5, 4, 3, 2, 1].map((rating) => (
                                        <div key={rating} className="flex items-center gap-2 md:gap-3 mb-2">
                                            <div className="flex items-center gap-1 w-12 md:w-16">
                                                <span className="text-xs md:text-sm text-gray-600">{rating}</span>
                                                <FaStar className="text-yellow-400 text-xs md:text-sm" />
                                            </div>
                                            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-yellow-400"
                                                    style={{ width: `${(rating / 5) * 100}%` }}
                                                />
                                            </div>
                                            <span className="text-xs md:text-sm text-gray-500 w-8 md:w-10 text-right">
                                                {Math.round((rating / 5) * 128)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {singleProduct?.reviews?.length > 0 ? (
                                <div className="space-y-4 md:space-y-6">
                                    {singleProduct.resens.slice(0, 5).map((review: any, index: number) => (
                                        <div key={index} className="border border-gray-200 rounded-lg md:rounded-xl p-4 md:p-6 hover:border-gray-300 transition-colors">
                                            <div className="flex flex-col md:flex-row justify-between items-start gap-2 md:gap-0 mb-3 md:mb-4">
                                                <div>
                                                    <h4 className="font-semibold text-gray-900 text-sm md:text-base">{review.user_name}</h4>
                                                    <div className="flex text-yellow-400 mt-1">
                                                        {[...Array(5)].map((_, i) => (
                                                            <FaStar key={i} className={i < review.rating ? "fill-current" : "fill-gray-300"} />
                                                        ))}
                                                    </div>
                                                </div>
                                                <span className="text-xs md:text-sm text-gray-500">
                                                    {new Date(review.created_at).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'short',
                                                        day: 'numeric'
                                                    })}
                                                </span>
                                            </div>
                                            <p className="text-gray-700 text-sm md:text-base">{review.comment}</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8 md:py-12">
                                    <div className="text-gray-400 mb-4">
                                        <FaStar className="text-3xl md:text-4xl mx-auto" />
                                    </div>
                                    <p className="text-gray-500 text-sm md:text-base">No reviews yet</p>
                                    <p className="text-gray-400 text-xs md:text-sm mt-2">Be the first to review this product!</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Related Products */}
            {related_products && related_products?.data?.length > 0 && (
                <div className="mt-12 md:mt-16">
                    <div className="flex justify-between items-center mb-6 md:mb-8">
                        <h2 className="text-lg md:text-2xl font-bold text-gray-900">Related Products</h2>
                        {/* <button className="text-blue-600 hidden md:flex hover:text-blue-700 font-medium items-center gap-2">
                            View All
                            <FaArrowRight />
                        </button> */}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
                        {related_products.data.filter((item: { id: number; }) => item.id !== singleProduct.id).map((item: any, idx: number) => (
                            <Card key={idx} item={item} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const ProductDetailsClient = () => {
    return (
        <Suspense fallback={<ProductDetailsSkeleton />}>
            <ProductDetailsContent />
        </Suspense>
    );
};

export default ProductDetailsClient;