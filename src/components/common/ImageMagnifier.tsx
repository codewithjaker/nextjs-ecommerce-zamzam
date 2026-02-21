'use client';

import React, { useState, useRef } from 'react';
import ProductImage from '@/components/common/ProductImage';

interface MagnifierProps {
    src: string;
    width: number;
    height: number;
    zoomLevel?: number;
    magnifierSize?: number;
}

const Magnifier: React.FC<MagnifierProps> = ({
    src,
    width,
    height,
    zoomLevel = 3,
}) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [showMagnifier, setShowMagnifier] = useState(false);

    const containerRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;

        const { left, top, width: containerWidth, height: containerHeight } =
            containerRef.current.getBoundingClientRect();

        const x = e.clientX - left;
        const y = e.clientY - top;

        const xPercent = (x / containerWidth) * 100;
        const yPercent = (y / containerHeight) * 100;

        setPosition({ x: xPercent, y: yPercent });
    };

    const zoomWidth = width * zoomLevel;
    const zoomHeight = height * zoomLevel;

    return (
        <div
            className="flex flex-col md:flex-row gap-6 items-start   "
            onMouseEnter={() => setShowMagnifier(true)}
            onMouseLeave={() => setShowMagnifier(false)}
            onMouseMove={handleMouseMove}
        >
            {/* Image Section */}
            <div
                ref={containerRef}
                className="relative w-full md:w-auto"
                style={{ width, height }}
            >
                <ProductImage
                    product={src}
                    width={width}
                    height={height}
                    className=" h-full  md:w-full  object-fill  cursor-zoom-in"
                />
            </div>

            {/* Zoom Preview Section */}
            {showMagnifier && (
                <div
                    className="absolute border hidden md:!block border-gray-300  md:ml-[120%]  bg-white overflow-hidden shadow-lg rounded"
                    style={{
                        width: 500,
                        height: 504,
                        zIndex: 10000
                    }}
                >
                    <div
                        className="absolute"
                        style={{
                            left: `-${position.x * (zoomLevel - 1)}%`,
                            top: `-${position.y * (zoomLevel - 1)}%`,
                            width: `${zoomLevel * 100}%`,
                            height: `${zoomLevel * 100}%`,
                        }}
                    >
                        <ProductImage
                            product={src}
                            width={zoomWidth}
                            height={zoomHeight}
                            className="object-contain"
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Magnifier;
