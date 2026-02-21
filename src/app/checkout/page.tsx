/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { useEffect, useState } from "react";
import { FaTrashAlt, FaArrowLeft, FaMapMarkerAlt, FaCrosshairs, FaSearch } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { clearCart, removeFromCart, updateQuantity } from '@/store/slices/cartSlice';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import ProductImage from "@/components/common/ProductImage";
import Link from 'next/link';
import { Product } from "@/types/home";
import Image from "next/image";
import { fetchNewArrivalProducts } from "@/store/slices/homeSlice";
import { useAuth } from "@/context/AuthContext";
import { v4 as uuidv4 } from 'uuid';
import { paymentService } from "@/services/paymentService";
import { AiTwotoneDelete } from "react-icons/ai";
import { fetchShippingAreas, fetchShippingCharge } from "@/services/shippingService";
import { apiService } from "@/services/api.service";
import dynamic from 'next/dynamic';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder');

// Dynamically import the map component
const WorkingMap = dynamic(() => import('@/components/common/SimpleMap'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">
            <div className="text-gray-500">Loading map...</div>
        </div>
    )
});

const CartItem = ({ item, onUpdateQuantity, onRemove, onSpecialRequest }: {
    item: Product,
    onUpdateQuantity: any,
    onRemove: any,
    onSpecialRequest: any
}) => {
    // Safely get the product image path
    const getProductImagePath = () => {
        if (!item.product_images || !Array.isArray(item.product_images)) {
            return '';
        }
        return item.product_images[0]?.path || '';
    };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-6 items-center gap-4 border-b py-4 px-2 hover:bg-gray-50">
            {/* Product Image and Name */}
            <div className="col-span-1 sm:col-span-2 flex items-center gap-4">
                <div className="w-16 h-16 relative shrink-0 rounded-md overflow-hidden bg-gray-100">
                    <ProductImage
                        product={getProductImagePath()}
                        width={64}
                        height={64}
                        className="object-cover w-full h-full"
                    />
                </div>
                <div>
                    <h3 className="font-medium text-gray-900 line-clamp-1">{item.name || 'Unnamed Product'}</h3>
                    <p className="text-xs text-yellow-500">⭐ {item.rating || 5}</p>
                </div>
            </div>

            {/* Price */}
            <div className="text-center text-gray-700">
                {item.product_detail?.currency_code || 'AED'} {item.product_detail?.sale_price || 0}
            </div>

            {/* Quantity Control */}
            <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                    <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700"
                    >
                        -
                    </button>
                    <span className="w-8 text-center font-medium">
                        {item.quantity || 1}
                    </span>
                    <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700"
                    >
                        +
                    </button>
                </div>
            </div>

            {/* Total Price */}
            <div className="text-center font-medium text-green-600">
                {(Number(item?.product_detail?.sale_price || 0) * Number(item?.quantity || 1)).toFixed(2)}
            </div>

            {/* Delete Button */}
            <div className="text-center flex items-center justify-center gap-2">
                <button
                    className="text-blue-500 hover:text-blue-700 p-2"
                    onClick={() => onSpecialRequest(item.id)}
                    aria-label="Add special request"
                >
                    Add Note
                </button>
                <button
                    className="text-red-500 hover:text-red-700 p-2"
                    onClick={() => onRemove(item)}
                    aria-label="Remove item"
                >
                    <FaTrashAlt className="text-sm" />
                </button>
            </div>
        </div>
    );
};

const StripePaymentForm = ({ onPaymentSuccess, isProcessing, finalAmount, isFormValid }: any) => {
    const stripe = useStripe();
    const elements = useElements();
    const [cardHolderName, setCardHolderName] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (!isFormValid()) {
            toast.error('Please fill in all required shipping and billing information first');
            return;
        }

        if (!stripe || !elements) {
            return;
        }

        if (!cardHolderName.trim()) {
            setError('Please enter card holder name');
            return;
        }

        setError(null);

        const cardElement = elements.getElement(CardElement);
        if (!cardElement) return;

        const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card: cardElement,
            billing_details: {
                name: cardHolderName,
            },
        });

        if (stripeError) {
            setError(stripeError.message || 'Payment failed');
        } else {
            onPaymentSuccess(paymentMethod.id, cardHolderName);
        }
    };

    return (
        <div className="mt-4 p-4 border rounded-md bg-gray-50 mb-6">
            <h4 className="font-semibold text-sm mb-3 text-gray-800">Card Payment Details</h4>
            <div className="space-y-4">
                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Card Holder Name</label>
                    <input
                        type="text"
                        value={cardHolderName}
                        onChange={(e) => setCardHolderName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full p-2 border rounded-md text-sm focus:ring-2 focus:ring-green-500"
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Card Information</label>
                    <div className="p-3 border rounded-md bg-white">
                        <CardElement options={{
                            style: {
                                base: {
                                    fontSize: '14px',
                                    color: '#424770',
                                    '::placeholder': {
                                        color: '#aab7c4',
                                    },
                                },
                                invalid: {
                                    color: '#9e2146',
                                },
                            },
                        }} />
                    </div>
                </div>
                {error && <p className="text-red-500 text-xs">{error}</p>}
                <p className="text-[10px] text-gray-500">Your payment information is processed securely by Stripe.</p>
                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!stripe || isProcessing}
                    className="w-full py-3 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-medium transition-colors shadow-sm"
                >
                    {isProcessing ? (
                        <div className="flex items-center justify-center gap-2">
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Validating...
                        </div>
                    ) : `Validate & Pay ${finalAmount.toFixed(2)}`}
                </button>
            </div>
        </div>
    );
};

const ShoppingCart = () => {
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const Products = useSelector((state: RootState) => state.data.newarrivalProducts);
    const { items, totalAmount } = useSelector((state: RootState) => state.cart);
    const locationState = useSelector((state: RootState) => state.location);
    const { user } = useAuth();
    const [shippingAreas, setShippingAreas] = useState<any[]>([]);
    const [filteredShippingAreas, setFilteredShippingAreas] = useState<any[]>([]);
    const [selectedShippingArea, setSelectedShippingArea] = useState<any>(null);
    const [countries, setCountries] = useState<any[]>([]);

    // State management
    const [showModal, setShowModal] = useState(false);
    const [showSpecialRequestModal, setShowSpecialRequestModal] = useState(false);
    const [showMapModal, setShowMapModal] = useState(false);
    const [selectedMethod, setSelectedMethod] = useState('cod');
    const [address, setAddress] = useState("");
    const [deliveryInstruction, setDeliveryInstruction] = useState('');
    const [specialRequests, setSpecialRequests] = useState<{ [key: number]: string }>({});
    const [currentItemId, setCurrentItemId] = useState<number | null>(null);
    const [specialRequestText, setSpecialRequestText] = useState('');
    const [deliveryFee, setDeliveryFee] = useState(0);
    const [deliveryFeeInfo, setDeliveryFeeInfo] = useState<any>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [areaSearchQuery, setAreaSearchQuery] = useState('');
    const [isProcessingPayment, setIsProcessingPayment] = useState(false);
    const [stripePaymentMethodId, setStripePaymentMethodId] = useState<string | null>(null);
    const [stripeCardHolderName, setStripeCardHolderName] = useState<string | null>(null);
    const [showAreaDropdown, setShowAreaDropdown] = useState(false);
    const [countrySearchQuery, setCountrySearchQuery] = useState('');
    const [showCountryDropdown, setShowCountryDropdown] = useState(false);
    const [filteredCountries, setFilteredCountries] = useState<any[]>([]);

    const [selectedLocation, setSelectedLocation] = useState<{
        lat: number;
        lng: number;
        address: string;
        city?: string;
        country?: string;
        street?: string;
        state?: string;
        postalCode?: string;
    } | null>({
        lat: 25.2048,
        lng: 55.2708,
        address: "Dubai, United Arab Emirates",
        city: "Dubai",
        country: "United Arab Emirates",
        street: "",
        state: "",
        postalCode: ""
    });


    // Calculate Discount based on Payment Method
    let discountPercentage = 0;
    if (selectedMethod === 'cod') {
        discountPercentage = 0.10;
    } else if (selectedMethod === 'stripe') {
        discountPercentage = 0.075;
    } else if (selectedMethod === 'tabby') {
        discountPercentage = 0.02;
    }
    const subTotal = Number(totalAmount || 0) + Number(deliveryFee || 0);
    const discountAmount = totalAmount * discountPercentage;
    const finalAmount = subTotal - discountAmount;

    useEffect(() => {
        // @ts-ignore
        if (typeof TabbyPromo !== 'undefined' && finalAmount > 0) {
            // @ts-ignore
            new TabbyPromo({
                selector: '#tabby-cart-promo',
                currency: items[0]?.product_detail?.currency_code || 'AED',
                price: finalAmount.toFixed(2),
                installmentsCount: 4,
                lang: 'en',
                publicKey: process.env.NEXT_PUBLIC_TABBY_PUBLIC_KEY || 'pk_test_019b97a9-9616-ab6e-a2fe-43940fffe14a',
                merchantCode: process.env.NEXT_PUBLIC_TABBY_MERCHANT_CODE || 'UAE'
            });
        }
    }, [finalAmount, items]);

    // Billing Info State
    const [billingInfo, setBillingInfo] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        country: 'United Arab Emirates',
        countryId: '',
        address1: '',
        address2: '',
        city: '',
        state: '',
        zipCode: '',
        createAccount: false,
        orderNotes: ''
    });

    const [customerInfo, setCustomerInfo] = useState({
        name: '',
        email: '',
        phone: '',
        city: '',
    });

    // Fetch countries
    useEffect(() => {
        const fetchCountriesData = async () => {
            try {
                const data = await apiService.getCountries();
                setCountries(data || []);
                setFilteredCountries(data || []);

                // Set default countryId if default country name matches
                if (data && data.length > 0 && billingInfo.country) {
                    const defaultCountry = data.find((c: any) => c.name === billingInfo.country);
                    if (defaultCountry) {
                        setBillingInfo(prev => ({ ...prev, countryId: defaultCountry.id.toString() }));
                        setCountrySearchQuery(defaultCountry.name);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch countries:", error);
            }
        };
        fetchCountriesData();
    }, []);

    // Filter countries based on search query
    useEffect(() => {
        if (countrySearchQuery.trim() === '') {
            setFilteredCountries(countries);
        } else {
            const filtered = countries.filter(country =>
                country.name.toLowerCase().includes(countrySearchQuery.toLowerCase())
            );
            setFilteredCountries(filtered);
        }
    }, [countrySearchQuery, countries]);

    // Fetch shipping areas based on selected country
    useEffect(() => {
        const fetchShippingData = async () => {
            try {
                const response = await fetchShippingAreas(billingInfo.countryId);
                setShippingAreas(response.data || []);
                setFilteredShippingAreas(response.data || []);

                // Reset selected area if country changes
                setSelectedShippingArea(null);
                setAreaSearchQuery('');
                setDeliveryFee(0);
            } catch (error) {
                console.error("Failed to fetch shipping areas:", error);
                toast.error("Failed to load shipping areas");
            }
        };

        if (billingInfo.countryId) {
            fetchShippingData();
        }
    }, [billingInfo.countryId]);

    // Filter shipping areas based on search query
    useEffect(() => {
        if (areaSearchQuery.trim() === '') {
            setFilteredShippingAreas(shippingAreas);
        } else {
            const filtered = shippingAreas.filter(area =>
                area.name.toLowerCase().includes(areaSearchQuery.toLowerCase()) ||
                (area.city && area.city.toLowerCase().includes(areaSearchQuery.toLowerCase())) ||
                (area.zone && area.zone.toLowerCase().includes(areaSearchQuery.toLowerCase()))
            );
            setFilteredShippingAreas(filtered);
        }
    }, [areaSearchQuery, shippingAreas]);

    useEffect(() => {
        const getShippingCharge = async () => {
            if (!selectedShippingArea || items.length === 0) return;

            try {
                const filter = {
                    zone_id: selectedShippingArea?.id,
                    products: items.map(item => ({
                        product_id: item.id,
                        qty: Number(item.quantity || 1)
                    }))
                };
                const response = await fetchShippingCharge(filter);
                setDeliveryFeeInfo(response?.data || []);
                setDeliveryFee(response?.data?.grand_total || 0);
            } catch (error) {
                console.error("Failed to fetch shipping charge:", error);
                toast.error("Failed to calculate shipping charge");
            }
        };

        getShippingCharge();
    }, [selectedShippingArea, items]);

    // Effects
    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem('cart') || '{}')?.items;
        if (!items || items.length === 0) {
            // toast.error('Your cart is empty');
            router.push('/');
            return;
        }
    }, [items, router]);

    // Auto-fill customer info and billing info from user data
    useEffect(() => {
        if (user) {
            const userNameParts = user.name?.split(' ') || ['', ''];

            // Set customer info
            const newCustomerInfo = {
                name: user.name || '',
                email: user.email || '',
                phone: user.phone || '',
                city: user.address || '',
            };
            setCustomerInfo(newCustomerInfo);

            // Set billing info from user data if empty
            setBillingInfo(prev => ({
                ...prev,
                firstName: prev.firstName || userNameParts[0] || '',
                lastName: prev.lastName || userNameParts[1] || '',
                email: prev.email || user.email || '',
                phone: prev.phone || user.phone || '',
                city: prev.city || user.address || '',
                country: prev.country || 'United Arab Emirates'
            }));
        }
    }, [user]);

    // Auto-carry customer info to billing info when customer info changes
    useEffect(() => {
        if (customerInfo.name && (!billingInfo.firstName || !billingInfo.lastName)) {
            const nameParts = customerInfo.name.split(' ');
            setBillingInfo(prev => ({
                ...prev,
                firstName: prev.firstName || nameParts[0] || '',
                lastName: prev.lastName || (nameParts.length > 1 ? nameParts.slice(1).join(' ') : ''),
                email: prev.email || customerInfo.email || '',
                phone: prev.phone || customerInfo.phone || '',
                city: prev.city || customerInfo.city || ''
            }));
        }
    }, [customerInfo, billingInfo]);

    useEffect(() => {
        if (locationState.country) {
            dispatch(fetchNewArrivalProducts({
                page: 1,
                per_page: 12,
                country: locationState.country
            }));
        }
    }, [locationState.country, dispatch]);

    // Handlers
    const handleUpdateQuantity = (id: number, amount: number, selectedAttributes?: any[]) => {
        const item = items.find((item) => {
            if (item.id !== id) return false;
            if (!selectedAttributes || !item.selectedAttributes) {
                return item.id === id && !item.selectedAttributes;
            }
            return item.id === id &&
                JSON.stringify(item.selectedAttributes) === JSON.stringify(selectedAttributes);
        });

        if (item && item.quantity + amount >= 1) {
            dispatch(updateQuantity({
                id,
                quantity: item.quantity + amount,
                selectedAttributes
            }));
        }
    };

    const handleRemoveItem = (item: any) => {
        if (item && item.id) {
            dispatch(removeFromCart({
                id: item.id,
                selectedAttributes: item?.selectedAttributes
            }));
            toast.success('Item removed from cart');
        }
    };

    const handleSpecialRequest = (itemId: number) => {
        setCurrentItemId(itemId);
        setSpecialRequestText(specialRequests[itemId] || '');
        setShowSpecialRequestModal(true);
    };

    const handleSaveSpecialRequest = () => {
        if (currentItemId) {
            setSpecialRequests(prev => ({
                ...prev,
                [currentItemId]: specialRequestText
            }));
            toast.success('Special request saved');
        }
        setShowSpecialRequestModal(false);
    };

    const handleBillingInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;

        setBillingInfo(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleCustomerInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCustomerInfo(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Map location handlers
    const handleLocationSelect = (location: {
        lat: number;
        lng: number;
        address: string;
        city?: string;
        country?: string;
        street?: string;
        state?: string;
        postalCode?: string;
    }) => {
        setSelectedLocation(location);
        setAddress(location.address);
        setDeliveryInstruction(location.address);

        // Auto-fill billing info from selected location
        setBillingInfo(prev => ({
            ...prev,
            address1: location.street || location.address,
            city: location.city || prev.city,
            state: location.state || prev.state,
            zipCode: location.postalCode || prev.zipCode,
            country: location.country || prev.country
        }));
    };

    const handleUseCurrentLocation = () => {
        if (navigator.geolocation) {
            toast.loading('Getting your current location...');
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    toast.dismiss();
                    const { latitude, longitude } = position.coords;

                    try {
                        // Fetch address details from Google Maps Geocoding API
                        const apiKey = `${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`;
                        const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`;
                        const response = await fetch(url);
                        const data = await response.json();

                        if (data.status === "OK") {
                            const result = data.results[0];
                            const components = result.address_components;

                            const getComponent = (type: any) =>
                                components.find((c: any) => c.types.includes(type))?.long_name || "";

                            const street = getComponent('route') || getComponent('street_address') || '';
                            const city = getComponent("locality") || getComponent("sublocality") || '';
                            const state = getComponent("administrative_area_level_1") || '';
                            const country = getComponent("country") || '';
                            const postalCode = getComponent("postal_code") || '';

                            const location = {
                                lat: latitude,
                                lng: longitude,
                                street: street,
                                city: city,
                                state: state,
                                country: country,
                                postalCode: postalCode,
                                address: result.formatted_address ||
                                    `Current Location (${latitude.toFixed(6)}, ${longitude.toFixed(6)})`
                            };

                            handleLocationSelect(location);
                            setShowMapModal(false);
                            toast.success("Location selected successfully!");
                        } else {
                            toast.error("Unable to retrieve address information.");
                        }
                    } catch (error) {
                        console.error("Geocoding error:", error);
                        toast.error("Failed to fetch address details.");
                    }
                },
                (error) => {
                    toast.dismiss();
                    console.error('Error getting location:', error);
                    toast.error('Location access denied or not available');
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 60000
                }
            );
        } else {
            toast.error('Geolocation is not supported by your browser');
        }
    };

    const handleSearchLocation = () => {
        if (searchQuery.trim()) {
            setShowMapModal(true);
            toast.success('Use the search in the map to find locations');
        } else {
            toast.error('Please enter a location to search');
        }
    };

    const getShippingAddress = () => {
        if (deliveryInstruction) {
            return deliveryInstruction;
        }
        if (address) {
            return address;
        }

        const addressParts = [
            billingInfo.address1,
            billingInfo.address2,
            billingInfo.city,
            billingInfo.state,
            billingInfo.zipCode,
            billingInfo.country
        ].filter(part => part && part.trim() !== '');

        return addressParts.join(', ');
    };

    const handleAreaSelect = (area: any) => {
        setSelectedShippingArea(area);
        setAreaSearchQuery(area.name);
        setShowAreaDropdown(false);
    };

    const handlePayment = async () => {
        // Prevent multiple clicks
        if (isProcessingPayment) {
            return;
        }

        // Validate customer info
        if (!customerInfo.name?.trim() || !customerInfo.email?.trim() || !customerInfo.phone?.trim() || !customerInfo.city?.trim()) {
            toast.error('Please fill in all required customer information');
            return;
        }

        // Validate billing info
        if (!billingInfo.firstName?.trim() || !billingInfo.email?.trim() || !billingInfo.phone?.trim()) {
            toast.error('Please fill in all required billing information');
            return;
        }

        if (!selectedShippingArea) {
            toast.error('Please Select Shipping Area');
            return;
        }


        const shippingAddress = getShippingAddress();
        if (!shippingAddress.trim()) {
            toast.error('Please provide a delivery address');
            return;
        }

        if (selectedMethod === 'stripe' && !stripePaymentMethodId) {
            // toast.error('Please validate your card details first');
            return;
        }

        if (!items || items.length === 0) {
            toast.error('Your cart is empty');
            return;
        }

        // Set loading state
        setIsProcessingPayment(true);

        const orderId = uuidv4();

        try {
            const itemsWithSpecialRequests = items.map(item => ({
                ...item,
                special_request: specialRequests[item.id] || ''
            }));

            const paymentData = {
                order_id: orderId,
                items: itemsWithSpecialRequests,
                shipping_area_id: selectedShippingArea?.id,
                delivery_fee: deliveryFee,
                amount: totalAmount || 0,
                billing_address: `${billingInfo.address1}, ${billingInfo.address2}, ${billingInfo.city}, ${billingInfo.state}, ${billingInfo.zipCode}, ${billingInfo.country}`,
                shipping_address: shippingAddress,
                delivery_instruction: deliveryInstruction,
                total_amount: finalAmount,
                discount_amount: discountAmount || 0,
                lat: selectedLocation?.lat || locationState?.lat || 25.2048,
                lng: selectedLocation?.lng || locationState?.lng || 55.2708,
                type: selectedMethod.toLowerCase(),
                stripe_payment_method_id: stripePaymentMethodId,
                stripe_card_holder_name: stripeCardHolderName,
                deliveryFeeInfo: deliveryFeeInfo,
                customerInfo: {
                    ...customerInfo,
                    billingInfo: {
                        ...billingInfo,
                        name: `${billingInfo.firstName} ${billingInfo.lastName}`,
                        shipping_address: shippingAddress
                    }
                }
            };

            const data = await paymentService.initializePayment(paymentData);

            if (data.status === 'success' && data.type === 'cod') {
                toast.success('Order placed successfully!');
                dispatch(clearCart());
                window.location.href = '/payment/success?status=100&msg=success';
            } else if (data.GatewayPageURL && data.status !== 'cancel') {
                dispatch(clearCart());
                window.location.href = data.GatewayPageURL;
            } else {
                toast.error('Payment service unavailable. Please try again.');
            }
        } catch (error) {
            console.error('Payment error:', error);
            toast.error('Payment failed. Please try again.');
        } finally {
            // Reset loading state even if there's an error
            setIsProcessingPayment(false);
        }
    };

    const handleStripeSuccess = (paymentMethodId: string, cardHolderName: string) => {
        setStripePaymentMethodId(paymentMethodId);
        setStripeCardHolderName(cardHolderName);
        // We need to wait for state to update or just pass it directly
        // But the user said "validate and then goto our api"
        // I'll call handlePayment directly with the ID to be safe
        setTimeout(() => {
            handlePayment();
        }, 100);
    };

    const getButtonText = () => {
        if (isProcessingPayment) {
            return 'Processing...';
        }

        switch (selectedMethod.toLowerCase()) {
            case 'paypal':
                return 'Pay with PayPal';
            case 'sslcommerz':
                return 'Pay with SSLCommerz';
            case 'stripe':
                return 'Pay with Stripe';
            case 'tabby':
                return 'Pay later with Tabby';
            case 'cod':
                return 'Place Order';
            default:
                return 'Place Order';
        }
    };

    const isFormValid = () => {
        return (
            customerInfo.name?.trim() &&
            customerInfo.email?.trim() &&
            customerInfo.phone?.trim() &&
            billingInfo.firstName?.trim() &&
            billingInfo.email?.trim() &&
            billingInfo.phone?.trim() &&
            billingInfo.city?.trim() &&
            selectedShippingArea &&
            items && items.length > 0
        );
    };

    // Safely get the product image path for cart items
    const getProductImage = (item: any) => {
        if (!item.product_images || !Array.isArray(item.product_images)) {
            return "/default-image.webp";
        }

        if (item.selectedAttributes && item.selectedAttributes.length > 0 && item.product_images.length > 0) {
            const matchingImage = item.product_images.find(
                (image: any) =>
                    image?.attribute_value_id &&
                    item.selectedAttributes.some((attr: any) => attr.id === image.attribute_value_id)
            );
            return matchingImage?.path || item.product_images[0]?.path || "/default-image.webp";
        }

        return item.product_images[0]?.path || "/default-image.webp";
    };

    return (
        <div className="max-w-[98%] mx-auto px-4 sm:px-6 py-8">
            <div className="mb-6">
                <button
                    onClick={() => router.back()}
                    className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
                >
                    <FaArrowLeft className="mr-2" /> Back
                </button>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Your Shopping Cart</h1>
                <p className="text-gray-600 mt-1">{items?.length || 0} {items?.length === 1 ? 'item' : 'items'} in your cart</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items and Forms */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Cart Items */}
                    <div className="bg-white rounded-lg shadow-sm border overflow-hidden p-3">
                        <div className="p-4 border-b bg-gray-50">
                            <h2 className="font-semibold text-gray-800">Cart Items</h2>
                        </div>
                        <div className="divide-y">
                            {items && items.length > 0 ? (
                                items.map((item, index) => (
                                    <div
                                        key={`${item.id}-${index}`}
                                        className="group relative flex flex-col gap-4 rounded-lg border border-gray-100 p-4 transition-all hover:border-gray-200 hover:shadow-sm sm:flex-row sm:items-center sm:justify-between"
                                    >
                                        {/* Product Image & Info */}
                                        <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-start">
                                            {/* Product Image */}
                                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-50">
                                                <ProductImage
                                                    product={getProductImage(item)}
                                                    width={64}
                                                    height={64}
                                                    className="h-full w-full object-cover object-center"
                                                />
                                            </div>

                                            {/* Product Details */}
                                            <div className="flex-1">
                                                <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
                                                    {item.name || 'Unnamed Product'}
                                                </h3>

                                                {/* Selected Attributes */}
                                                {item.selectedAttributes && item.selectedAttributes.length > 0 && (
                                                    <div className="mt-1 flex flex-wrap gap-1">
                                                        {item.selectedAttributes.map((attr: any) => (
                                                            <span
                                                                key={`${attr.id}-${attr.value}`}
                                                                className="inline-flex items-center rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                                                            >
                                                                {attr.name}: {attr.value}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}

                                                {/* Special Request */}
                                                <div className="mt-2">
                                                    <button
                                                        onClick={() => handleSpecialRequest(item.id)}
                                                        className="text-xs font-medium text-blue-600 hover:text-blue-800"
                                                    >
                                                        {specialRequests[item.id] ? 'Edit Note' : '+ Add Note'}
                                                    </button>
                                                    {specialRequests[item.id] && (
                                                        <p className="mt-1 text-xs text-gray-500">
                                                            <span className="font-medium">Note:</span> {specialRequests[item.id]}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Quantity & Price Controls */}
                                        <div className="flex items-center justify-between sm:justify-end sm:gap-6">
                                            {/* Quantity Selector */}
                                            <div className="flex items-center rounded-full border border-gray-200 bg-white p-1">
                                                <button
                                                    disabled={item.quantity === 1}
                                                    onClick={() => handleUpdateQuantity(item.id, -1, item.selectedAttributes)}
                                                    className={`flex h-6 w-6 items-center justify-center rounded-full text-lg ${item.quantity === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'
                                                        }`}
                                                >
                                                    −
                                                </button>
                                                <span className="w-8 text-center text-sm font-medium">
                                                    {item.quantity || 1}
                                                </span>
                                                <button
                                                    onClick={() => handleUpdateQuantity(item.id, 1, item.selectedAttributes)}
                                                    className="flex h-6 w-6 items-center justify-center rounded-full text-lg text-gray-600 hover:bg-gray-100"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            {/* Price */}
                                            <div className="w-20 text-right">
                                                <p className="text-sm font-semibold text-gray-900">
                                                    {item.product_detail?.currency_code || 'AED'}
                                                    {' '}
                                                    {((item.sale_price || 0) * (item.quantity || 1)).toFixed(2)}
                                                </p>
                                            </div>

                                            {/* Remove Button */}
                                            <button
                                                onClick={() => handleRemoveItem(item)}
                                                className="ml-2 text-gray-400 hover:text-red-500"
                                                aria-label="Remove item"
                                            >
                                                <AiTwotoneDelete size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center">
                                    <p className="text-gray-500">Your cart is empty</p>
                                    <Link
                                        href="/products"
                                        className="inline-block mt-4 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                                    >
                                        Continue Shopping
                                    </Link>
                                </div>
                            )}
                        </div>
                        {items && items.length > 0 && (
                            <div className="p-4 border-t">
                                <Link
                                    href="/products"
                                    className="inline-flex items-center justify-center px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800"
                                >
                                    Continue Shopping
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Customer Information */}
                    <div className="bg-white rounded-lg shadow-sm border p-4">
                        <h3 className="font-semibold text-lg mb-4 text-gray-800">Customer Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name*</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={customerInfo.name}
                                    onChange={handleCustomerInfoChange}
                                    required
                                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email*</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={customerInfo.email}
                                    onChange={handleCustomerInfoChange}
                                    required
                                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone*</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={customerInfo.phone}
                                    onChange={handleCustomerInfoChange}
                                    required
                                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">City*</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={customerInfo.city}
                                    onChange={handleCustomerInfoChange}
                                    required
                                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Location Selection */}
                    <div className="bg-white rounded-lg shadow-sm border p-4">
                        <h3 className="font-semibold text-lg mb-4 text-gray-800">Delivery Location</h3>

                        {/* Selected Location Display */}
                        {selectedLocation && (
                            <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-yellow-800">Selected Location</p>
                                        <p className="text-sm text-yellow-600 mt-1">{selectedLocation.address}</p>
                                        <p className="text-xs hidden text-yellow-500 mt-1">
                                            Lat: {selectedLocation.lat.toFixed(6)}, Lng: {selectedLocation.lng.toFixed(6)}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setShowMapModal(true)}
                                        className="text-yellow-600 hover:text-yellow-800"
                                    >
                                        <FaMapMarkerAlt size={20} />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Location Selection Buttons */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                            <button
                                onClick={() => setShowMapModal(true)}
                                className="flex items-center justify-center gap-2 p-3 border border-gray-300 rounded-md hover:border-yellow-500 hover:bg-green-50 transition-colors"
                            >
                                <FaMapMarkerAlt className="text-yellow-600" />
                                <span className="text-sm font-medium">Select on Map</span>
                            </button>

                            {/* <button
                                onClick={handleUseCurrentLocation}
                                className="flex items-center justify-center gap-2 p-3 border border-gray-300 rounded-md hover:border-blue-500 hover:bg-blue-50 transition-colors"
                            >
                                <FaCrosshairs className="text-blue-600" />
                                <span className="text-sm font-medium">Current Location</span>
                            </button> */}
                        </div>

                        {/* Manual Address Input as Fallback */}
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Or Enter Address Manually
                            </label>
                            <textarea
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                placeholder="Enter your complete delivery address..."
                                rows={3}
                                className="w-full p-3 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                            />
                        </div>
                    </div>

                    {/* Billing Information */}
                    <div className="bg-white rounded-lg shadow-sm border p-4">
                        <h3 className="font-semibold text-lg mb-4 text-gray-800">Shipping Information</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* First Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">First Name <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={billingInfo.firstName}
                                    onChange={handleBillingInfoChange}
                                    required
                                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                                />
                            </div>

                            {/* Last Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={billingInfo.lastName}
                                    onChange={handleBillingInfoChange}
                                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                                />
                            </div>

                            {/* Email */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address <span className="text-red-500">*</span></label>
                                <input
                                    type="email"
                                    name="email"
                                    value={billingInfo.email}
                                    onChange={handleBillingInfoChange}
                                    required
                                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                                />
                            </div>

                            {/* Phone */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number <span className="text-red-500">*</span></label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={billingInfo.phone}
                                    onChange={handleBillingInfoChange}
                                    required
                                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                                />
                            </div>

                            {/* Country */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Country <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <div className="flex items-center border rounded-md focus-within:ring-2 focus-within:ring-green-500 focus-within:border-transparent">
                                        <FaSearch className="ml-3 text-gray-400" size={14} />
                                        <input
                                            type="text"
                                            value={countrySearchQuery}
                                            onChange={(e) => {
                                                setCountrySearchQuery(e.target.value);
                                                setShowCountryDropdown(true);
                                                if (e.target.value === '') {
                                                    setBillingInfo(prev => ({ ...prev, countryId: '', country: '' }));
                                                }
                                            }}
                                            onFocus={() => setShowCountryDropdown(true)}
                                            placeholder="Search for country..."
                                            className="w-full p-3 pl-2 rounded-md focus:outline-none text-sm"
                                        />
                                    </div>

                                    {showCountryDropdown && (
                                        <>
                                            <div
                                                className="fixed inset-0 z-10"
                                                onClick={() => setShowCountryDropdown(false)}
                                            ></div>

                                            <div className="absolute z-20 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto">
                                                {filteredCountries.length > 0 ? (
                                                    filteredCountries.map((country) => (
                                                        <div
                                                            key={country.id}
                                                            onClick={() => {
                                                                setBillingInfo(prev => ({
                                                                    ...prev,
                                                                    countryId: country.id.toString(),
                                                                    country: country.name
                                                                }));
                                                                setCountrySearchQuery(country.name);
                                                                setShowCountryDropdown(false);
                                                            }}
                                                            className={`p-3 hover:bg-green-50 cursor-pointer border-b last:border-b-0 ${billingInfo.countryId === country.id.toString() ? 'bg-green-50 border-l-4 border-l-green-500' : ''}`}
                                                        >
                                                            <p className="font-medium !text-sm text-gray-800">{country.name}</p>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div className="p-4 text-center text-gray-500">
                                                        No countries found matching {countrySearchQuery}
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* City */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Town/City </label>
                                <input
                                    type="text"
                                    name="city"
                                    value={billingInfo.city}
                                    onChange={handleBillingInfoChange}
                                    required
                                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                                />
                            </div>

                            {/* State/Region */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">State/Region</label>
                                <input
                                    type="text"
                                    name="state"
                                    value={billingInfo.state}
                                    onChange={handleBillingInfoChange}
                                    required
                                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                                />
                            </div>

                            {/* ZIP Code */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">ZIP/Postal Code</label>
                                <input
                                    type="text"
                                    name="zipCode"
                                    value={billingInfo.zipCode}
                                    onChange={handleBillingInfoChange}
                                    required
                                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                                />
                            </div>

                            {/* Delivery Area with Search */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Delivery Area <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <div className="flex items-center border rounded-md focus-within:ring-2 focus-within:ring-yellow-500 focus-within:border-transparent">
                                        <FaSearch className="ml-3 text-gray-400" size={14} />
                                        <input
                                            type="text"
                                            value={areaSearchQuery}
                                            onChange={(e) => {
                                                setAreaSearchQuery(e.target.value);
                                                setShowAreaDropdown(true);
                                                if (e.target.value === '') {
                                                    setSelectedShippingArea(null);
                                                }
                                            }}
                                            onFocus={() => setShowAreaDropdown(true)}
                                            placeholder="Search for delivery area..."
                                            className="w-full p-3 pl-2 rounded-md focus:outline-none text-sm"
                                        />
                                    </div>

                                    {showAreaDropdown && (
                                        <>
                                            {/* Backdrop to close dropdown when clicking outside */}
                                            <div
                                                className="fixed inset-0 z-10"
                                                onClick={() => setShowAreaDropdown(false)}
                                            ></div>

                                            <div className="absolute z-20 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto">
                                                {filteredShippingAreas.length > 0 ? (
                                                    filteredShippingAreas.map((area) => (
                                                        <div
                                                            key={area.id}
                                                            onClick={() => handleAreaSelect(area)}
                                                            className={`p-3 hover:bg-yellow-50 cursor-pointer border-b last:border-b-0 ${selectedShippingArea?.id === area.id ? 'bg-green-50 border-l-4 border-l-yellow-500' : ''
                                                                }`}
                                                        >
                                                            <div className="flex justify-between items-center">
                                                                <div>
                                                                    <p className="font-medium !text-sm text-gray-800">{area.name}</p>
                                                                    {area.city && (
                                                                        <p className="text-sm text-gray-500">{area.city}</p>
                                                                    )}
                                                                </div>

                                                            </div>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div className="p-4 text-center text-gray-500">
                                                        No delivery areas found matching {areaSearchQuery}
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>

                                {selectedShippingArea && (
                                    <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded-md">
                                        <p className="text-sm text-green-700">
                                            Selected: <span className="font-medium">{selectedShippingArea.name}</span> -
                                            Delivery Fee: {items[0]?.product_detail?.currency_code || 'AED'} {Number(deliveryFee || 0).toFixed(2)}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Order Notes */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Order Notes (optional)</label>
                                <textarea
                                    name="orderNotes"
                                    value={billingInfo.orderNotes}
                                    onChange={handleBillingInfoChange}
                                    rows={4}
                                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                                    placeholder="Notes about your order, e.g. special notes for delivery"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="bg-white rounded-lg shadow-sm border p-4">
                        <h3 className="font-semibold text-lg mb-4 text-gray-800">Payment Methods</h3>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                            {/*<button*/}
                            {/*    onClick={() => setSelectedMethod("sslcommerz")}*/}
                            {/*    className={`p-3 rounded-md border ${selectedMethod === "sslcommerz" ? "border-green-500 bg-green-50" : "bg-gray-50"}`}*/}
                            {/*>*/}
                            {/*    <Image*/}
                            {/*        height={100}*/}
                            {/*        width={100}*/}
                            {/*        src="https://i.postimg.cc/xTtmTbbk/images-2.png"*/}
                            {/*        alt="SSLCommerz"*/}
                            {/*        className="mx-auto"*/}
                            {/*    />*/}
                            {/*</button>*/}
                            {/*<button*/}
                            {/*    onClick={() => setSelectedMethod("paypal")}*/}
                            {/*    className={`p-3 rounded-md border ${selectedMethod === "paypal" ? "border-green-500 bg-green-50" : "bg-gray-50"}`}*/}
                            {/*>*/}
                            {/*    <Image*/}
                            {/*        height={100}*/}
                            {/*        width={100}*/}
                            {/*        src="/paypal-logo.png"*/}
                            {/*        alt="Stripe"*/}
                            {/*        className="mx-auto"*/}
                            {/*    />*/}
                            {/*</button>*/}
                            <button
                                onClick={() => setSelectedMethod("cod")}
                                className={`p-3 rounded-md border ${selectedMethod === "cod" ? "border-green-500 bg-green-50" : "bg-gray-50"}`}
                            >
                                <Image
                                    height={100}
                                    width={100}
                                    src="https://i.postimg.cc/gkdy0WS7/download-11.png"
                                    alt="Cash on Delivery"
                                    className="mx-auto"
                                />
                            </button>
                            <button
                                onClick={() => setSelectedMethod("stripe")}
                                className={`p-3 rounded-md border ${selectedMethod === "stripe" ? "border-green-500 bg-green-50" : "bg-gray-50"}`}
                            >
                                <Image
                                    height={100}
                                    width={100}
                                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Stripe_Logo%2C_revised_2016.svg/2560px-Stripe_Logo%2C_revised_2016.svg.png"
                                    alt="Stripe"
                                    className="mx-auto"
                                />
                            </button>
                            <button
                                onClick={() => setSelectedMethod("tabby")}
                                className={`p-3 rounded-md border ${selectedMethod === "tabby" ? "border-green-500 bg-green-50" : "bg-gray-50"}`}
                            >
                                <Image
                                    height={100}
                                    width={100}
                                    src="/tabby.webp"
                                    alt="Tabby"
                                    className="mx-auto"
                                />
                                <div className="mt-1 text-[10px] text-gray-500 font-medium leading-tight">
                                    <p>Pay later with Tabby</p>
                                    <p dir="rtl">ادفع لاحقًا عبر تابي</p>
                                </div>
                            </button>
                        </div>

                        {selectedMethod === 'stripe' && (
                            <Elements stripe={stripePromise}>
                                <StripePaymentForm
                                    onPaymentSuccess={handleStripeSuccess}
                                    isProcessing={isProcessingPayment}
                                    finalAmount={finalAmount}
                                    isFormValid={isFormValid}
                                />
                            </Elements>
                        )}

                        {selectedMethod === 'tabby' && (
                            <div className="mt-4 p-4 border rounded-md bg-green-50 mb-6">
                                <div className="flex items-center gap-3 mb-3">
                                    <Image
                                        height={30}
                                        width={60}
                                        src="/tabby.webp"
                                        alt="Tabby"
                                    />
                                    <div className="text-sm font-semibold text-gray-800">
                                        <p>Pay later with Tabby</p>
                                        <p dir="rtl" className="text-xs">ادفع لاحقًا عبر تابي</p>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    {/* Tabby Checkout Snippet Wrapper */}
                                    <div id="tabby-checkout-wrapper" className="min-h-[100px]"></div>

                                    <script
                                        dangerouslySetInnerHTML={{
                                            __html: `
                                                if (typeof TabbyCheckout !== 'undefined') {
                                                    new TabbyCheckout({
                                                        selector: '#tabby-checkout-wrapper',
                                                        currency: '${items[0]?.product_detail?.currency_code || 'AED'}',
                                                        price: '${finalAmount.toFixed(2)}',
                                                        lang: 'en',
                                                        publicKey: '${process.env.NEXT_PUBLIC_TABBY_PUBLIC_KEY || 'pk_test_123'}',
                                                        merchantCode: '${process.env.NEXT_PUBLIC_TABBY_MERCHANT_CODE || 'merchant_code'}'
                                                    });
                                                }
                                            `
                                        }}
                                    />

                                    <p className="text-[10px] text-gray-500 mt-2">
                                        You will be redirected to Tabby to complete your purchase securely.
                                    </p>
                                </div>
                            </div>
                        )}

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Delivery Instructions (Optional)
                            </label>
                            <textarea
                                value={deliveryInstruction}
                                onChange={(e) => setDeliveryInstruction(e.target.value)}
                                rows={3}
                                className="w-full p-3 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                                placeholder="Additional delivery instructions..."
                            />
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <div>
                    <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-4">
                        <h3 className="font-semibold text-lg mb-4 text-gray-800">Order Summary</h3>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Subtotal</span>
                                <span className="font-medium">
                                    {items[0]?.product_detail?.currency_code || 'AED'} {Number(totalAmount || 0).toFixed(2)}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Shipping Charge</span>
                                <span className="text-gray-600">
                                    {items[0]?.product_detail?.currency_code || 'AED'} {Number(deliveryFee || 0).toFixed(2)}
                                </span>
                            </div>

                            {discountAmount > 0 && (
                                <div className="flex justify-between text-red-600">
                                    <span>Discount ({selectedMethod === 'cod' ? '10%' : selectedMethod === 'stripe' ? '7.5%' : '2%'})</span>
                                    <span>
                                        - {items[0]?.product_detail?.currency_code || 'AED'} {Number(discountAmount).toFixed(2)}
                                    </span>
                                </div>
                            )}

                            <div className="border-t pt-3 mt-3">
                                <div className="flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span className="text-green-600">
                                        {items[0]?.product_detail?.currency_code || 'AED'} {Number(finalAmount || 0).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                            {/* Tabby Promo Snippet */}
                            <div id="tabby-cart-promo" className="mt-4"></div>
                        </div>

                        {/* Coupon Code */}
                        {/* <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Coupon Code</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    className="flex-1 p-2 border rounded-md text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Enter coupon code"
                                />
                                <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm">
                                    Apply
                                </button>
                            </div>
                        </div> */}

                        {selectedMethod !== 'stripe' ? (
                            <button
                                onClick={handlePayment}
                                disabled={!isFormValid() || isProcessingPayment}
                                className="w-full py-3 bg-[#3BB77E] text-white rounded-md hover:bg-green-700 font-medium disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                            >
                                {isProcessingPayment ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Processing...
                                    </>
                                ) : (
                                    getButtonText()
                                )}
                            </button>
                        ) : (
                            <div className="text-center p-3 bg-blue-50 border border-blue-200 rounded-md text-blue-700 text-sm">
                                Please use the Stripe payment form above to complete your order.
                            </div>
                        )}

                        <div className="mt-4 text-xs text-gray-500">
                            <p>By placing your order, you agree to our <a href="#" className="text-green-600 hover:underline">Terms of Service</a> and <a href="#" className="text-green-600 hover:underline">Privacy Policy</a>.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Special Request Modal */}
            {showSpecialRequestModal && (
                <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white p-6 rounded-lg w-full max-w-md">
                        <h3 className="text-lg font-semibold mb-4">Special Request</h3>
                        <textarea
                            value={specialRequestText}
                            onChange={(e) => setSpecialRequestText(e.target.value)}
                            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
                            rows={4}
                            placeholder="Enter your special request..."
                        />
                        <div className="flex justify-end gap-2 mt-6">
                            <button
                                onClick={() => setShowSpecialRequestModal(false)}
                                className="px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSaveSpecialRequest}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Map Modal */}
            {showMapModal && (
                <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl w-full max-w-6xl h-[95vh] flex flex-col">
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b">
                            <h2 className="text-xl font-bold text-gray-900">Select Delivery Location</h2>
                            <button
                                onClick={() => setShowMapModal(false)}
                                className="text-gray-500 hover:text-gray-700 text-2xl p-2 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Map Container */}
                        <div className="flex-1 p-6">
                            <WorkingMap
                                onLocationSelect={(location) => {
                                    handleLocationSelect(location);
                                    setShowMapModal(false);
                                    toast.success('Location selected successfully!');
                                }}
                            />
                        </div>

                        {/* Footer */}
                        <div className="p-6 border-t bg-gray-50">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                                <div className="flex items-center justify-center gap-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span>Click on map to select location</span>
                                </div>
                                <div className="flex items-center justify-center gap-2">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span>Drag marker to adjust position</span>
                                </div>
                                <div className="flex items-center justify-center gap-2">
                                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span>Address will be auto-detected</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ShoppingCart;