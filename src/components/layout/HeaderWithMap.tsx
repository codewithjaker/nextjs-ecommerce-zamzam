// 'use client'
// import React, {Fragment, useEffect, useState} from "react";
// import {GoogleMap, Marker, Autocomplete} from "@react-google-maps/api";
// import {Dialog, Transition} from "@headlessui/react";
// import {GoogleMapsResult} from '@/types';
// import Link from 'next/link';
// import {useDispatch, useSelector} from 'react-redux';
// import {AppDispatch, RootState} from '@/store/store';
// import {setLocationDetails, updateLocationAsync} from '@/store/slices/locationSlice';
// import {fetchWebsiteSetting} from '@/store/slices/websiteSlice';
// import {loadGoogleMapsScript} from '@/lib/googleMaps';

// import {fetchCustomerAddress, saveCustomerAddress} from "@/store/slices/authSlice";
// import toast from "react-hot-toast";
// import { useAuth } from "@/context/AuthContext";

// interface SearchBoxType {
//     getPlace: () => GoogleMapsResult;
// }


// const defaultCenter = {
//     lat: 25.2854,
//     lng: 51.5310,
// };

// const getMarkerIcon = () => {
//     if (typeof google !== 'undefined') {
//         return {
//             url: '/images/marker-pin.svg',
//             scaledSize: new google.maps.Size(40, 40),
//             anchor: new google.maps.Point(20, 40),
//         };
//     }
//     return null;
// };

// interface Address {
//     id: number;
//     address_name: string;
//     address: string;
//     building_number: string;
//     door_number: string;
//     phone: string;
//     type: string;
//     instructions: string;
// }

// interface HeaderWithMapProps {
//     isOpen?: boolean;
//     onClose?: () => void;
// }

// export default function HeaderWithMap({isOpen, onClose}: HeaderWithMapProps) {
//     const dispatch = useDispatch<AppDispatch>();
//     const locationState = useSelector((state: RootState) => state.location);
//     const groups = useSelector((state: RootState) => state.data.groups);
//     const website_data = useSelector((state: RootState) => state.website.website_data);
//     const {address_list} = useSelector((state: RootState) => state.auth);
//     const [location, setLocation] = useState(defaultCenter);
//     const [searchBox, setSearchBox] = useState<SearchBoxType | null>(null);
//     const [address, setAddress] = useState("Doha, Qatar");
//     const [isModalOpen, setIsModalOpen] = useState(isOpen || false);
//     const [isLoaded, setIsLoaded] = useState(false);
//     const [map, setMap] = useState<google.maps.Map | null>(null); // Store map instance
//     const [markerIcon, setMarkerIcon] = useState(getMarkerIcon());
//     const [searchInput, setSearchInput] = useState("");
//     const [showAddressForm, setShowAddressForm] = useState(false);
//     const {user} = useAuth();
//     // const [addresses, setAddresses] = useState<Address[]>();
//     const [showAddressList, setShowAddressList] = useState(true);
//     const [addressDetails, setAddressDetails] = useState({
//         addressName: '',
//         buildingNumber: '',
//         doorNumber: '',
//         phoneNumber: '',
//         addressType: 'house',
//         instructions: ''
//     });
//     const handleConfirmLocation = () => {
//         if (!user || !localStorage.getItem('token')) {
//             // For non-authenticated users, just close the modal
//             setIsModalOpen(false);
//         } else {
//             // For authenticated users, show the address form
//             setShowAddressForm(true);
//         }
//     };

//     const handleMapClick = (event: google.maps.MapMouseEvent) => {
//         if (event.latLng) {
//             const lat = event.latLng.lat();
//             const lng = event.latLng.lng();
//             updateLocation(lat, lng);

//             // If not authenticated, close modal after location update
//             if (!user || !localStorage.getItem('token')) {
//                 // setIsModalOpen(false);
//             }
//         }
//     };

//     useEffect(() => {
//         if (isOpen !== undefined) {
//             setIsModalOpen(isOpen);
//             setShowAddressList(true);
//         }
//     }, [isOpen]);

//     const handleSaveAddress = async () => {
//         try {
//             // Check if user is authenticated
//             const token = localStorage.getItem('token');
//             if (!token || !user) {
//                 toast.error('Please login to save address');
//                 return;
//             }

//             const addressData = {
//                 user_id: user?.id || null,
//                 address_name: addressDetails.addressName || null,
//                 address: locationState.address || null,
//                 building_number: addressDetails.buildingNumber,
//                 door_number: addressDetails.doorNumber,
//                 phone: addressDetails.phoneNumber,
//                 type: addressDetails.addressType,
//                 instructions: addressDetails.instructions,
//                 latitude: locationState.lat,
//                 longitude: locationState.lng,
//                 country: locationState.country,
//                 city: locationState.city
//             };
//             dispatch(saveCustomerAddress(addressData) as any)
//             setShowAddressForm(false);
//             setShowAddressList(true);
//             dispatch(fetchCustomerAddress())
//             toast.success('Address saved successfully');
//         } catch (error) {
//             console.error('Error saving address:', error);
//             toast.error('Failed to save address. Please try again.');
//         }
//     };
//     useEffect(() => {
//         const initializeGoogleMaps = async () => {
//             try {
//                 await loadGoogleMapsScript();
//                 setIsLoaded(true);
//                 setMarkerIcon(getMarkerIcon());

//                 // Only get user location if user is not authenticated
//                 if (!user || !localStorage.getItem('token')) {
//                     getUserLocation();
//                 }
//             } catch (error) {
//                 console.error('Error loading Google Maps:', error);
//             }
//         };

//         if (!window.google && !isLoaded) {
//             initializeGoogleMaps();
//         }
//     }, []);
//     useEffect(() => {
//         const initializeLocation = async () => {
//             const token = localStorage.getItem('token');
//             const selectedAddressId = localStorage.getItem('selectedAddressId');
            
//             if (token && user) {
//                 // await dispatch(fetchCustomerAddress());
                
//                 if (address_list && address_list.length > 0) {
//                     const addressToUse = selectedAddressId 
//                         ? address_list.find(addr => addr.id.toString() === selectedAddressId)
//                         : address_list[0];
    
//                     if (addressToUse) {
//                         const lat = parseFloat(addressToUse.latitude);
//                         const lng = parseFloat(addressToUse.longitude);
    
//                         if (!isNaN(lat) && !isNaN(lng)) {
//                             setLocation({ lat, lng });
//                             dispatch(updateLocationAsync({ lat, lng }));
//                             dispatch(setLocationDetails({
//                                 address: addressToUse.address,
//                                 country: addressToUse.country || 'Qatar',
//                                 city: addressToUse.city || 'Doha'
//                             }));
//                         }
//                     }
//                 }
//             }
//         };
    
//         initializeLocation();
//     }, [address_list]); // Only depend on user change
//     // useEffect(() => {
//     //     const token = localStorage.getItem('token');
//     //     if (token && user) {
//     //         // Fetch addresses when component mounts
//     //         dispatch(fetchCustomerAddress()).then(() => {
//     //             // After fetching addresses, set the selected address
//     //             if (address_list && address_list.length > 0) {
//     //                 const selectedAddress = localStorage.getItem('selectedAddressId');
//     //                 const addressToUse = selectedAddress
//     //                     ? address_list.find(addr => addr.id.toString() === selectedAddress)
//     //                     : address_list[0];

//     //                 if (addressToUse) {
//     //                     const lat = parseFloat(addressToUse.latitude);
//     //                     const lng = parseFloat(addressToUse.longitude);

//     //                     if (!isNaN(lat) && !isNaN(lng)) {
//     //                         dispatch(updateLocationAsync({lat, lng}));
//     //                         dispatch(setLocationDetails({
//     //                             address: addressToUse.address,
//     //                             country: addressToUse.country || 'Qatar',
//     //                             city: addressToUse.city || 'Doha'
//     //                         }));
//     //                     }
//     //                 }
//     //             }
//     //         });
//     //     }
//     // }, [user, locationState.lat, locationState.lng]);

//     const handleAddressSelection = (addr: Address) => {
//         const lat = parseFloat(addr?.latitude);
//         const lng = parseFloat(addr?.longitude);
//         if (!isNaN(lat) && !isNaN(lng)) {
//             // Save selected address ID to localStorage
//             localStorage.setItem('selectedAddressId', addr.id.toString());

//             updateLocation(lat, lng);
//             setShowAddressList(false);
//             setIsModalOpen(false);
//         } else {
//             toast.error('Invalid location coordinates');
//         }
//     };
//     // Add this useEffect to sync location with Redux state
//     useEffect(() => {
//         setLocation({
//             lat: locationState.lat,
//             lng: locationState.lng
//         });
//     }, [locationState.lat, locationState.lng]);
//     // Update the handleModalOpen function
//     const handleModalOpen = () => {
//         setSearchInput(locationState.address);
//         setAddress(locationState.address);
//         setLocation({
//             lat: locationState.lat,
//             lng: locationState.lng
//         });
//         setIsModalOpen(true);
//         setShowAddressList(true);
//         const token = localStorage.getItem('token');
//         if (token && user) {
//             dispatch(fetchCustomerAddress())
//             // setAddresses(address_list);
//         }
//     };

//     useEffect(() => {
//         const token = localStorage.getItem('token');
//         if (token && user) {
//             dispatch(fetchCustomerAddress())
//         }
//     }, [user]);

//     // Get user's current location
//     const getUserLocation = () => {
//         if (navigator.geolocation) {
//             // navigator.geolocation.getCurrentPosition(
//             //     (position) => {
//             //         const {latitude, longitude} = position.coords;
//             //         updateLocation(latitude, longitude);
//             //     },
//             //     (error) => {
//             //         console.error("Error getting location:", error);
//             //         setAddress("Location access denied");
//             //     }
//             // );
//         }
//     };

//     // Update the fetchAddress function to also set the search input
//     const fetchAddress = async (lat: number, lng: number) => {
//         try {
//             if (!window.google) {
//                 console.error("Google Maps not loaded");
//                 return;
//             }
//             const geocoder = new window.google.maps.Geocoder();
//             geocoder.geocode(
//                 {location: {lat, lng}},
//                 (results, status) => {
//                     if (status === "OK" && results?.[0]) {
//                         const addressComponents = results[0].address_components;
//                         const countryComponent = addressComponents.find(
//                             component => component.types.includes('country')
//                         );
//                         const cityComponent = addressComponents.find(
//                             component => component.types.includes('locality')
//                         );

//                         // Update the search input with the new address
//                         setSearchInput(results[0].formatted_address);

//                         dispatch(setLocationDetails({
//                             address: results[0].formatted_address,
//                             country: countryComponent ? countryComponent.long_name : 'Qatar',
//                             city: cityComponent ? cityComponent.long_name : 'Doha'
//                         }));
//                     }
//                 }
//             );
//         } catch (error) {
//             console.error("Geocoding error:", error);
//             setSearchInput("Location not found");
//             dispatch(setLocationDetails({
//                 address: "Location not found",
//                 country: 'Qatar',
//                 city: 'Doha'
//             }));
//         }
//     };

//     // useEffect(() => {
//     //     if (user && address_list.length > 0) {
//     //         const defaultAddress = address_list[0]; // Get the first address as default
//     //         if (defaultAddress) {
//     //             const lat = parseFloat(defaultAddress.latitude);
//     //             const lng = parseFloat(defaultAddress.longitude);

//     //             if (!isNaN(lat) && !isNaN(lng)) {
//     //                 dispatch(updateLocationAsync({lat, lng}));
//     //                 dispatch(setLocationDetails({
//     //                     address: defaultAddress.address,
//     //                     country: defaultAddress.country || 'Qatar',
//     //                     city: defaultAddress.city || 'Doha'
//     //                 }));
//     //             }
//     //         }
//     //     }
//     // }, [user, address_list]);

//     // Update map & address when marker moves
//     const handleMarkerDrag = (event: google.maps.MapMouseEvent) => {
//         if (event.latLng) {
//             const lat = event.latLng.lat();
//             const lng = event.latLng.lng();
//             updateLocation(lat, lng);
//         }
//     };

//     // Handle when the map moves
//     const handleMapDragEnd = () => {
//         if (map) {
//             const center = map.getCenter();
//             if (center) {
//                 updateLocation(center.lat(), center.lng());
//             }
//         }
//     };

//     // Handle place selection
//     const onPlaceSelected = () => {
//         if (searchBox) {
//             //@ts-ignore
//             const place = searchBox.getPlace();
//             if (place.geometry) {
//                 const lat = place.geometry.location.lat();
//                 const lng = place.geometry.location.lng();
//                 setSearchInput(place.formatted_address);
//                 updateLocation(lat, lng);
//             }
//         }
//     };

//     // Update location and fetch address
//     const updateLocation = (lat: number, lng: number) => {
//         dispatch(updateLocationAsync({lat, lng})).then(() => {
//             fetchAddress(lat, lng);
//             if (map) {
//                 map.panTo({lat, lng});
//             }
//         });
//     };


//     useEffect(() => {
//         if (!website_data) {
//             dispatch(fetchWebsiteSetting());
//         }

//     }, [website_data]);
//     const handleModalClose = () => {
//         setIsModalOpen(false);
//         onClose?.();
//     };
//     return (
//         <>
//             {/* Location Display */}
//             {!isOpen && (
//                 <div className="bg-white w-full">
//                     <div className="container mx-auto">
//                         <div className="flex justify-between items-center">
//                             {/* Left side - Location Button */}
//                             <div className="py-2">
//                                 <button
//                                     onClick={handleModalOpen}
//                                     className="flex items-center gap-2 hover:bg-gray-50 px-3 py-2 rounded-full w-auto transition-all duration-200 group"
//                                 >
//                                     <div
//                                         className="flex items-center justify-center w-8 h-8 rounded-full bg-red-50 text-red-500 group-hover:bg-red-100">
//                                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20"
//                                              fill="currentColor">
//                                             <path fillRule="evenodd"
//                                                   d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
//                                                   clipRule="evenodd"/>
//                                         </svg>
//                                     </div>
//                                     <span className="text-sm font-medium text-gray-700 truncate max-w-[200px]">
//                                         {locationState.address}
//                                     </span>
//                                 </button>
//                             </div>

//                             {/* Right side - Category Buttons */}
//                             <div className="flex md:flex items-center gap-3 py-3 max-sm:hidden">
//                                 {groups.slice(0, 4).map((group, index) => (
//                                     <Link
//                                         href={`/group/${group?.name?.toLowerCase().replace(/ & |, |\s+/g, '-')}/${group?.id}`}
//                                         key={index}>
//                                         <button
//                                             className="btn btn-light text-dark lg:fw-medium rounded-pill">{group.name}</button>
//                                     </Link>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* Location Modal */}
//             <Transition appear show={isModalOpen} as={Fragment}>
//                 <Dialog as="div" className="relative z-[1000]" onClose={handleModalClose}>
//                     <div className="fixed  inset-0 bg-black/30" aria-hidden="true" />
//                     <div className="fixed inset-0 top-1 left-[10%]" style={{ width: "80%" }}>
//                         <div className="flex min-h-full items-center justify-center overflow-y-auto ">
//                             <Dialog.Panel
//                                 className="w-full  transform bg-white shadow-xl sm:rounded-xl sm:max-w-3xl max-h-screen overflow-y-auto"
//                             >
//                                     {/* Modal Header */}
//                                     <div className="p-3 sm:p-4 border-b">
//                                         <Dialog.Title className="text-base sm:text-lg font-semibold">
//                                             {showAddressList ? 'Select delivery location' : 'Choose delivery location'}
//                                         </Dialog.Title>
//                                     </div>

//                                     {showAddressList && user ? (
//                                         <div className="p-4 space-y-4">
//                                             <div className="max-h-[300px] overflow-y-auto space-y-4">
//                                                 {address_list.map((addr, index) => (
//                                                     <div key={index}
//                                                         className="p-4 border rounded-lg hover:border-red-500 cursor-pointer transition-all"
//                                                         // onClick={() => {
//                                                         //     const lat = parseFloat(addr?.latitude);
//                                                         //     const lng = parseFloat(addr?.longitude);
//                                                         //     if (!isNaN(lat) && !isNaN(lng)) {
//                                                         //         updateLocation(lat, lng);
//                                                         //         setShowAddressList(false);
//                                                         //         setIsModalOpen(false);
//                                                         //     } else {
//                                                         //         toast.error('Invalid location coordinates');
//                                                         //     }
//                                                         // }}
//                                                         onClick={() => handleAddressSelection(addr)}
//                                                     >
//                                                         <div className="flex items-start gap-3">
//                                                             <div className="p-2 bg-red-50 rounded-full">
//                                                                 {addr.type === 'House' ? '🏠' : addr.type === 'Office' ? '🏢' : '📍'}
//                                                             </div>
//                                                             <div className="flex-1">
//                                                                 <h3 className="font-medium text-gray-900">{addr.address_name}</h3>
//                                                                 <p className="text-sm text-gray-500 mt-1">{addr.address}</p>
//                                                                 <div className="mt-2 text-sm text-gray-600">
//                                                                     <span>Building: {addr.building_number}</span>
//                                                                     {addr.door_number &&
//                                                                         <span> • Door: {addr.door_number}</span>}
//                                                                 </div>
//                                                             </div>
//                                                         </div>
//                                                     </div>
//                                                 ))}
//                                             </div>

//                                             <button
//                                                 onClick={() => setShowAddressList(false)}
//                                                 className="w-full mt-4 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition-colors"
//                                             >
//                                                 Add New Address
//                                             </button>
//                                         </div>
//                                     ) : (
//                                         <>
//                                             <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">
//                                                 {/* Search Box & Locate Me */}
//                                                 <div className="w-full">
//                                                     <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
//                                                         <div className="w-full sm:w-3/4">
//                                                             <Autocomplete
//                                                                 onLoad={(ref) => setSearchBox(ref)}
//                                                                 onPlaceChanged={onPlaceSelected}
//                                                             >
//                                                                 <input
//                                                                     type="text"
//                                                                     placeholder="Search for area, street name..."
//                                                                     className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
//                                                                     value={searchInput}
//                                                                     onChange={(e) => setSearchInput(e.target.value)}
//                                                                 />
//                                                             </Autocomplete>
//                                                         </div>
//                                                         <div className="w-full sm:w-1/4">
//                                                             <button
//                                                                 onClick={getUserLocation}
//                                                                 className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm sm:text-base transition-colors flex items-center justify-center gap-2"
//                                                             >
//                                                                 <span className="text-base">📍</span>
//                                                                 <span>Locate Me</span>
//                                                             </button>
//                                                         </div>
//                                                     </div>
//                                                 </div>

//                                                 {/* Google Map */}
//                                                 <div className="rounded-lg sm:rounded-xl overflow-hidden shadow-lg border">
//                                                     {isLoaded ? (
//                                                         <GoogleMap
//                                                             mapContainerStyle={{
//                                                                 width: "100%",
//                                                                 height: "300px",
//                                                             }}
//                                                             center={{
//                                                                 lat: locationState.lat,
//                                                                 lng: locationState.lng
//                                                             }}
//                                                             zoom={15}
//                                                             options={{
//                                                                 zoomControl: true,
//                                                                 streetViewControl: false,
//                                                                 mapTypeControl: false,
//                                                                 fullscreenControl: false,
//                                                             }}
//                                                             onLoad={(mapInstance) => {
//                                                                 setMap(mapInstance);
//                                                                 mapInstance.panTo({
//                                                                     lat: locationState.lat,
//                                                                     lng: locationState.lng
//                                                                 });
//                                                             }}
//                                                             onDragEnd={handleMapDragEnd}
//                                                             onClick={handleMapClick}
//                                                         >
//                                                             <Marker
//                                                                 position={{
//                                                                     lat: locationState.lat,
//                                                                     lng: locationState.lng
//                                                                 }}
//                                                                 draggable={true}
//                                                                 onDragEnd={handleMarkerDrag}
//                                                                 // @ts-ignore
//                                                                 icon={markerIcon}
//                                                                 animation={window.google?.maps.Animation.DROP}
//                                                             />
//                                                         </GoogleMap>
//                                                     ) : (
//                                                         <div
//                                                             className="h-[300px] sm:h-[400px] flex items-center justify-center">
//                                                             <p className="text-center text-gray-500">Loading Google
//                                                                 Maps...</p>
//                                                         </div>
//                                                     )}
//                                                 </div>
//                                             </div>

//                                             <div className="p-3 sm:p-4 border-t bg-gray-50">
//                                                 {!showAddressForm ? (
//                                                     <div className="space-y-3">
//                                                         <button
//                                                             onClick={handleConfirmLocation}
//                                                             className="w-full bg-white border-2 border-red-500 text-red-500 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-medium transition-colors"
//                                                         >
//                                                             Confirm Location
//                                                         </button>
//                                                         {/* <button
//                                         onClick={() => setIsModalOpen(false)} 
//                                         className="w-full bg-red-500 hover:bg-red-600 text-white py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-medium transition-colors"
//                                     >
//                                         Confirm Location
//                                     </button> */}
//                                                     </div>
//                                                 ) : (
//                                                     <div className="space-y-4">
//                                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                                             <div>
//                                                                 <label
//                                                                     className="block text-sm font-medium text-gray-700 mb-1">Address
//                                                                     Name</label>
//                                                                 <input
//                                                                     type="text"
//                                                                     value={addressDetails.addressName}
//                                                                     onChange={(e) => setAddressDetails({
//                                                                         ...addressDetails,
//                                                                         addressName: e.target.value
//                                                                     })}
//                                                                     className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500"
//                                                                     placeholder="e.g. Home, Office"
//                                                                 />
//                                                             </div>
//                                                             <div>
//                                                                 <label
//                                                                     className="block text-sm font-medium text-gray-700 mb-1">Address
//                                                                     Type</label>
//                                                                 <select
//                                                                     value={addressDetails.addressType}
//                                                                     onChange={(e) => setAddressDetails({
//                                                                         ...addressDetails,
//                                                                         addressType: e.target.value
//                                                                     })}
//                                                                     className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500"
//                                                                 >
//                                                                     <option value="house">House</option>
//                                                                     <option value="office">Office</option>
//                                                                     <option value="other">Other</option>
//                                                                 </select>
//                                                             </div>
//                                                             <div>
//                                                                 <label
//                                                                     className="block text-sm font-medium text-gray-700 mb-1">Building
//                                                                     Number</label>
//                                                                 <input
//                                                                     type="text"
//                                                                     value={addressDetails.buildingNumber}
//                                                                     onChange={(e) => setAddressDetails({
//                                                                         ...addressDetails,
//                                                                         buildingNumber: e.target.value
//                                                                     })}
//                                                                     className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500"
//                                                                     placeholder="Building number"
//                                                                 />
//                                                             </div>
//                                                             <div>
//                                                                 <label
//                                                                     className="block text-sm font-medium text-gray-700 mb-1">Door
//                                                                     Number</label>
//                                                                 <input
//                                                                     type="text"
//                                                                     value={addressDetails.doorNumber}
//                                                                     onChange={(e) => setAddressDetails({
//                                                                         ...addressDetails,
//                                                                         doorNumber: e.target.value
//                                                                     })}
//                                                                     className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500"
//                                                                     placeholder="Name/Number on door"
//                                                                 />
//                                                             </div>
//                                                             <div>
//                                                                 <label
//                                                                     className="block text-sm font-medium text-gray-700 mb-1">Phone
//                                                                     Number</label>
//                                                                 <input
//                                                                     type="tel"
//                                                                     value={addressDetails.phoneNumber}
//                                                                     onChange={(e) => setAddressDetails({
//                                                                         ...addressDetails,
//                                                                         phoneNumber: e.target.value
//                                                                     })}
//                                                                     className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500"
//                                                                     placeholder="Contact number"
//                                                                 />
//                                                             </div>
//                                                         </div>
//                                                         <div>
//                                                             <label className="block text-sm font-medium text-gray-700 mb-1">Additional
//                                                                 Instructions</label>
//                                                             <textarea
//                                                                 value={addressDetails.instructions}
//                                                                 onChange={(e) => setAddressDetails({
//                                                                     ...addressDetails,
//                                                                     instructions: e.target.value
//                                                                 })}
//                                                                 className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500"
//                                                                 rows={3}
//                                                                 placeholder="Any special instructions for delivery"
//                                                             />
//                                                         </div>
//                                                         <div className="flex gap-3">
//                                                             <button
//                                                                 onClick={() => setShowAddressForm(false)}
//                                                                 className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
//                                                             >
//                                                                 Cancel
//                                                             </button>
//                                                             <button
//                                                                 onClick={handleSaveAddress}
//                                                                 className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
//                                                             >
//                                                                 Save Address
//                                                             </button>
//                                                         </div>
//                                                     </div>
//                                                 )}
//                                             </div>
//                                         </>
//                                     )}
                               
//                             </Dialog.Panel>
//                         </div>
//                     </div>
//                 </Dialog>
//             </Transition>
//         </>
//     );
// }
