"use client";
import { OfferPage } from "@/types/home";
import ProductImage from "../common/ProductImage";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const PLACEHOLDER_COUNT = 8;

const Offer = ({ offers }: { offers: OfferPage[] | null }) => {
    const autoplay = useRef(Autoplay({ delay: 3000, stopOnInteraction: true }));
    const [showOfferModal, setShowOfferModal] = useState(false);
    const [currentOffer, setCurrentOffer] = useState<OfferPage | null>(null);

    // প্রথম লোডে modal দেখানোর জন্য
    useEffect(() => {
        if (offers && offers.length > 0) {
            // localStorage চেক করুন যদি আগে cancel করা হয়ে থাকে
            const isOfferCancelled = localStorage.getItem('offerCancelled');

            // যদি cancel না করা থাকে, তাহলে modal show করুন
            if (!isOfferCancelled) {
                // প্রথম offer টি নিন অথবা যেকোনো একটি
                const firstOffer = offers[0];
                setCurrentOffer(firstOffer);

                // 2-3 সেকেন্ড পরে modal show করুন
                const timer = setTimeout(() => {
                    setShowOfferModal(true);
                }, 2000);

                return () => clearTimeout(timer);
            }
        }
    }, [offers]);

    // Modal close করলে local storage-এ save করুন
    const handleCloseModal = () => {
        setShowOfferModal(false);
        // User cancel করলে localStorage-এ save করুন
        localStorage.setItem('offerCancelled', 'true');
    };

    // Modal container click handle
    const handleModalClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            handleCloseModal();
        }
    };

    if (!offers || offers.length === 0) {
        return (
            <div className="max-w-[98%] mx-auto mt-5 p-2">
                <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    className="w-full"
                >
                    <CarouselContent>
                        {Array.from({ length: PLACEHOLDER_COUNT }).map((_, index) => (
                            <CarouselItem key={`placeholder-${index}`} className="basis-1/2 md:basis-1/3 lg:basis-1/4">
                                <div className="p-1">
                                    <div className="h-[120px] md:h-[180px] w-full bg-gray-200 animate-pulse rounded-xl" />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
            </div>
        );
    }

    return (
        <>
            {/* Modal Popup */}
            {showOfferModal && currentOffer && (
                <div
                    className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
                    onClick={handleModalClick}
                >
                    <div className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
                        {/* Close Button */}
                        <button
                            onClick={handleCloseModal}
                            className="absolute top-3 right-3 z-10 bg-white/90 hover:bg-white rounded-full p-1.5 shadow-md transition-all"
                        >
                            <X className="w-5 h-5 text-gray-700" />
                        </button>

                        {/* Offer Content */}
                        <Link
                            href={`/offer?title=${currentOffer?.title?.toLowerCase()
                                .replace(/[^a-z0-9]+/g, '-')
                                .replace(/^-+|-+$/g, '')
                                .replace(/-+/g, '-')
                                .replace(/ & |, |\s+/g, '-')}&ofId=${currentOffer?.id}`}
                            className="block"
                        >
                            <div className="rounded-xl overflow-hidden">
                                <ProductImage
                                    className="w-full h-auto max-h-[70vh] object-contain"
                                    product={currentOffer.banner!}
                                    width={800}
                                    height={800}
                                />
                            </div>
                        </Link>

                        {/* Cancel Button - Bottom */}
                        <div className="p-4 bg-white border-t">
                            <button
                                onClick={handleCloseModal}
                                className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors"
                            >
                                Close Offer
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Original Carousel */}
            <div className="md:max-w-[98%] mx-auto mt-5 p-3 md:rounded-2xl rounded-t-2xl shadow bg-pink-100 md:bg-white">
                <h3 className="text-2xl font-bold text-black py-1 md:py-3">Offers</h3>
                <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    plugins={[autoplay.current]}
                    className="w-full"
                    onMouseEnter={autoplay.current.stop}
                    onMouseLeave={autoplay.current.reset}
                >
                    <CarouselContent>
                        {offers.slice(0, PLACEHOLDER_COUNT).map((offer) => (
                            <CarouselItem key={offer.id} className="basis-1/2 md:basis-1/3 lg:basis-1/4">
                                <Link href={`/offer?title=${offer?.title?.toLowerCase()
                                    .replace(/[^a-z0-9]+/g, '-')
                                    .replace(/^-+|-+$/g, '')
                                    .replace(/-+/g, '-')
                                    .replace(/ & |, |\s+/g, '-')}&ofId=${offer?.id}`} className="p-1">
                                    <div className="rounded-xl overflow-hidden">
                                        <ProductImage
                                            className="h-[170px] md:h-[250px] w-full object-cover"
                                            product={offer.banner!}
                                            width={600}
                                            height={600}
                                        />
                                    </div>
                                </Link>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
            </div>
        </>
    );
};

export default Offer;