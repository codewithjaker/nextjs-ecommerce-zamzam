'use client';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';

const ProductDetailsClient = dynamic(() => import('./ProductDetailsClient'), {
    ssr: false,
});

export default function Page() {
    return (
        <Suspense fallback={null}>
            <ProductDetailsClient />
        </Suspense>
    );
}
