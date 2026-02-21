'use client';
import { useEffect, useState,Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { clearCart } from '@/store/slices/cartSlice';
import { AppDispatch } from '@/store/store';

function PaymentSuccessContent() {
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const searchParams = useSearchParams();
    const [isVerifying, setIsVerifying] = useState(true);

    useEffect(() => {
        const verifyTransaction = async () => {
            const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || window.location.origin;
            try {
                // Check for SSLCommerz parameters
                // const val_id = '';
                // const tran_id = '';
                const status = searchParams?.get('status') || '';
                const msg = searchParams?.get('msg') || '';

                if (status == '100') {
                    // SSLCommerz verification
                    if (msg === 'success') {
                        handleSuccess();
                    } else {
                        handleFailure();
                    }
                } else if(status == '400'){
                    handleFailure();
                }
            } catch (error) {
                handleFailure();
            } finally {
                setIsVerifying(false);
            }
        };

        verifyTransaction();
    }, []);
    // }, [searchParams]);

    const verifyPayment = async (orderId: string) => {
        try {
            // Add your QPay verification logic here
            handleSuccess();
        } catch (error) {
            handleFailure();
        }
    };

    const handleSuccess = () => {
        dispatch(clearCart());
        localStorage.removeItem('pendingOrderId');
        toast.success('order successful!');
        router.push('/order');
    };

    const handleFailure = () => {
        localStorage.removeItem('pendingOrderId');
        toast.error('Payment verification failed');
        router.push('/checkout');
    };

    return (
        // <></>
        <div className="container mx-auto py-8 text-center">
            <h1 className="text-2xl font-bold mb-4">Processing Payment</h1>
            <p>{isVerifying ? 'Please wait while we verify your payment...' : 'Redirecting...'}</p>
        </div>
    );
}

export default function PaymentSuccess() {
    return (
        <Suspense fallback={
            <div className="container mx-auto py-8 text-center">
                <h1 className="text-2xl font-bold mb-4">Please wait while we verify your payment...</h1>
            </div>
        }>
            <PaymentSuccessContent />
        </Suspense>
    );
}