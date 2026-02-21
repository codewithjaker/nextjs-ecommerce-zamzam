"use client";
import { Brand } from "@/types/home";
import ProductImage from "../common/ProductImage";
import { Carousel, CarouselContent, CarouselItem, CarouselApi } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef, useState, useEffect, useCallback } from "react";
import Link from 'next/link';

const PLACEHOLDER_COUNT = 8;

const SponsorLogo = ({ brands }: { brands: Brand[] | null }) => {
    const plugin = useRef(
        Autoplay({ delay: 2500, stopOnInteraction: true })
    );
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [carouselApi, setCarouselApi] = useState<CarouselApi>();

    const onSelect = useCallback(() => {
        if (!carouselApi) return;
        setSelectedIndex(carouselApi.selectedScrollSnap());
    }, [carouselApi]);

    const scrollTo = useCallback((index: number) => {
        if (!carouselApi) return;
        carouselApi.scrollTo(index);
    }, [carouselApi]);

    useEffect(() => {
        if (!carouselApi) return;

        onSelect();
        carouselApi.on("select", onSelect);
        carouselApi.on("reInit", onSelect);

        return () => {
            carouselApi.off("select", onSelect);
            carouselApi.off("reInit", onSelect);
        };
    }, [carouselApi, onSelect]);

    if (!brands || brands.length === 0) {
        return (
            <div className="max-w-[98%] mx-auto mt-12 p-8 rounded-3xl bg-gradient-to-br from-yellow-50 via-white to-blue-50 shadow-2xl shadow-green-100/50 border border-green-100/30">
                <div className="text-center mb-8">
                    <h3 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-green-600 bg-clip-text text-transparent py-2 inline-block">
                        Featured Brands
                    </h3>
                    <p className="text-gray-600 mt-2 text-sm">Discover our premium partners</p>
                </div>
                <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    className="w-full"
                >
                    <CarouselContent>
                        {Array.from({ length: PLACEHOLDER_COUNT }).map((_, index) => (
                            <CarouselItem key={`placeholder-${index}`} className="basis-1/2 md:basis-1/3 lg:basis-1/6">
                                <div className="p-2">
                                    <div className="h-[120px] md:h-[180px] w-full bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse rounded-2xl" />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
            </div>
        );
    }

    const displayBrands = brands.slice(0, PLACEHOLDER_COUNT);

    return (
        <div className="md:max-w-[98%] mx-auto mt-5 p-5 rounded-3xl bg-gradient-to-br from-yellow-50 via-white to-blue-50 shadow-2xl shadow-green-100/50 border border-green-100/30">
            {/* Enhanced Header */}
            <div className="text-center mb-8">
                <h3 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-green-600 bg-clip-text text-transparent py-2 inline-block">
                    Featured Brands
                </h3>
                <p className="text-gray-600 mt-2 text-sm">Discover our premium partners</p>
            </div>

            {/* Enhanced Carousel */}
            <Carousel
                opts={{
                    align: "start",
                    loop: true,
                    dragFree: true,
                }}
                plugins={[plugin.current]}
                className="w-full group"
                onMouseEnter={plugin.current.stop}
                onMouseLeave={plugin.current.reset}
                setApi={setCarouselApi}
            >
                <CarouselContent className="-ml-2 md:-ml-4">
                    {displayBrands.map((brand) => (
                        <CarouselItem
                            key={brand.id}
                            className="basis-1/3 md:basis-1/3 lg:basis-1/7"
                        >
                            <div className="mb-5">
                                <div className="rounded-2xl overflow-hidden group/card  hover:shadow-2xl transition-all duration-500 ease-out border  hover:border-green-200/60 hover:scale-105">
                                    <Link
                                        href={`/items?title=${brand?.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-+/g, '-').replace(/ & |, |\s+/g, '-')}&bId=${brand.id}`}
                                        className="block relative"
                                    >
                                        <div className="relative overflow-hidden">
                                            {/* Shine effect on hover */}
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/card:translate-x-full transition-transform duration-1000 z-10 " />

                                            <ProductImage
                                                className="h-[120px] md:h-[130px] w-full object-contain p-2 transition-all   group-hover/card:brightness-110"
                                                product={brand.image!}
                                                width={600}
                                                height={600}
                                            />

                                            {/* Gradient overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                                        </div>

                                        {/* Brand name overlay */}
                                        {/* <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 transform translate-y-2 opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-all duration-500">
                                            <p className="text-white text-sm font-semibold text-center truncate">
                                                {brand.name}
                                            </p>
                                        </div> */}
                                    </Link>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                {/* Custom navigation dots */}
                <div className="flex justify-center mt-6 space-x-2">
                    {displayBrands.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => scrollTo(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer focus:outline-none ${index === selectedIndex
                                    ? "bg-yellow-500 scale-110"
                                    : "bg-gray-300 hover:bg-green-400"
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={index === selectedIndex ? "true" : "false"}
                        />
                    ))}
                </div>
            </Carousel>
        </div>
    );
};

export default SponsorLogo;