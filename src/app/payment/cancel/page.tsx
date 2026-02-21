'use client';
import { useEffect,Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store/store';
import { clearCart } from '@/store/slices/cartSlice';
function PaymentCancelContent() {
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const searchParams = useSearchParams();
    const status = searchParams?.get('status') || '';
    const msg = searchParams?.get('msg') || '';
    useEffect(() => {
        const handleCancellation = async () => {
            if (status == '400') {
                // SSLCommerz cancellation
                dispatch(clearCart());
                localStorage.removeItem('pendingOrderId');
                toast.error('Payment was '+msg);
            } 
            
            // Redirect back to checkout
            router.push('/order');
        };

        handleCancellation();
    }, [router]);
    // }, [router, searchParams]);

    return (
        <div className="container mx-auto py-8 text-center">
            <h1 className="text-2xl font-bold mb-4 text-red-500">Payment {msg}</h1>
            <p className="text-gray-600">Your payment has been {msg}. Redirecting back to checkout...</p>
        </div>
    );
}

export default function PaymentCancel() {
    return (
        <Suspense fallback={
            <div className="container mx-auto py-8 text-center">
                <h1 className="text-2xl font-bold mb-4">Your payment has been...</h1>
            </div>
        }>
            <PaymentCancelContent />
        </Suspense>
    );
}