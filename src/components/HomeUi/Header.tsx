"use client";
import * as React from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import { Slider as st } from "@/types/home";

export function Slider({ sliders = [] }: { sliders: st[] }) {

    // Create autoplay plugin with React.useMemo to ensure stable reference
    const autoplayPlugin = React.useMemo(
        () =>
            Autoplay({
                delay: 4000,
                stopOnInteraction: false,
                playOnInit: true,
                stopOnMouseEnter: true, // Let the plugin handle mouse interactions
                stopOnFocusIn: false,
            }),
        []
    );

    if (sliders.length === 0) {
        return (
            <div className="w-full rounded-xl overflow-hidden shadow-xl">
                <div className="relative w-full h-[200px] md:h-[460px] bg-gray-200 animate-pulse">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-gray-500">Loading slides...</div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <Carousel
            plugins={[autoplayPlugin]}
            className="w-full rounded-xl overflow-hidden shadow-xl"
            // Removed onMouseEnter/onMouseLeave handlers since stopOnMouseEnter: true handles it
            opts={{
                loop: true,
                align: "start",
            }}
        >
            <CarouselContent>
                {sliders.map((slide, index) => (
                    <CarouselItem
                        key={slide.id || index}
                        className="relative w-full h-[200px] md:h-[500px]"
                    >
                        <Image
                            src={`${process.env.NEXT_PUBLIC_IMAGE_PATH}/${slide.image}`}
                            alt={slide.alt || `Slide ${index + 1}`}
                            fill
                            priority={index === 0}
                            className="object-fill w-full h-full transition-all duration-700 hover:scale-105"
                            sizes="100vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent flex items-end p-6">
                            {/* optional overlay */}
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
        </Carousel>
    );
}