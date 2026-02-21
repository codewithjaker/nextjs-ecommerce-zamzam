/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';
import { GoogleMap, Marker, StandaloneSearchBox, useJsApiLoader } from '@react-google-maps/api';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import { removeLocation, setLocationInRedux } from '@/store/slices/locationSlice';
import { motion, AnimatePresence } from 'framer-motion';

interface LocationState {
     lat: number;
     lng: number;
     country: string;
     address: string;
     city: string;
     name?: string;
     phone?: string;
}

const containerStyle = {
     width: '100%',
     height: '300px',
};

const defaultCenter = {
     lat: 23.8103,
     lng: 90.4125,
};

type Props = {
     deliveryInstruction?: string;
     setDeliveryInstruction?: (v: string) => void;
     show?:boolean
};

export default function SavedAddresses({
     deliveryInstruction: parentDeliveryInstruction,
     setDeliveryInstruction: parentSetDeliveryInstruction,
     show = true
}: Props) {
     const dispatch = useDispatch();
     const savedlocation: LocationState[] = useSelector((s: RootState) => s.location.myLocation || []);

     const [deliveryInstruction, setDeliveryInstructionLocal] = useState<string>(
          parentDeliveryInstruction || ''
     );

     // Keep parent and local in sync if parent provides setter
     useEffect(() => {
          if (parentDeliveryInstruction !== undefined) setDeliveryInstructionLocal(parentDeliveryInstruction);
          // eslint-disable-next-line react-hooks/exhaustive-deps
     }, [parentDeliveryInstruction]);

     const setDeliveryInstruction = (val: string) => {
          setDeliveryInstructionLocal(val);
          if (parentSetDeliveryInstruction) parentSetDeliveryInstruction(val);
     };

     const [modalOpen, setModalOpen] = useState(false);
     const [form, setForm] = useState({ name: '', phone: '', address: '' });
     const [location, setLocation] = useState<LocationState | null>(null);

     const { isLoaded } = useJsApiLoader({
          googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
          libraries: ['places'],
     });

     const searchBoxRef = useRef<google.maps.places.SearchBox | null>(null);

     const onLoadSearchBox = (ref: google.maps.places.SearchBox) => {
          searchBoxRef.current = ref;
     };

     const onPlacesChanged = () => {
          const places = searchBoxRef.current?.getPlaces();
          if (places && places.length > 0) {
               const place = places[0];
               const location = place.geometry?.location;
               if (location) {
                    const lat = location.lat();
                    const lng = location.lng();
                    setLocation({
                         lat,
                         lng,
                         country: place.address_components?.find(c => c.types.includes('country'))?.long_name || '',
                         city: place.address_components?.find(c => c.types.includes('locality'))?.long_name || '',
                         address: place.formatted_address || ''
                    });
                    setForm(prev => ({ ...prev, address: place.formatted_address || '' }));
               }
          }
     };

     const onMapClick = useCallback(async (e: google.maps.MapMouseEvent) => {
          if (!e.latLng) return;
          const lat = e.latLng.lat();
          const lng = e.latLng.lng();

          const geocoder = new window.google.maps.Geocoder();
          geocoder.geocode({ location: { lat, lng } }, (results, status) => {
               if (status === 'OK' && results && results[0]) {
                    const addressComponents = results[0].address_components;
                    const city = addressComponents.find((c) => c.types.includes('locality'))?.long_name;
                    const country = addressComponents.find((c) => c.types.includes('country'))?.long_name;
                    const formattedAddress = results[0].formatted_address || '';

                    const picked: LocationState = {
                         lat,
                         lng,
                         country: country || '',
                         city: city || '',
                         address: formattedAddress,
                    };

                    setLocation(picked);
                    setForm((prev) => ({ ...prev, address: formattedAddress }));
               }
          });
     }, []);

     const handleCurrentLocation = () => {
          if (navigator.geolocation) {
               navigator.geolocation.getCurrentPosition(
                    (position) => {
                         const lat = position.coords.latitude;
                         const lng = position.coords.longitude;

                         const geocoder = new window.google.maps.Geocoder();
                         geocoder.geocode({ location: { lat, lng } }, (results, status) => {
                              if (status === 'OK' && results && results[0]) {
                                   const addressComponents = results[0].address_components;
                                   const city = addressComponents.find((c) => c.types.includes('locality'))?.long_name;
                                   const country = addressComponents.find((c) => c.types.includes('country'))?.long_name;
                                   const formattedAddress = results[0].formatted_address || '';

                                   const picked: LocationState = {
                                        lat,
                                        lng,
                                        country: country || '',
                                        city: city || '',
                                        address: formattedAddress,
                                   };

                                   setLocation(picked);
                                   setForm((prev) => ({ ...prev, address: formattedAddress }));
                              } else {
                                   toast.error('Unable to reverse geocode your location');
                              }
                         });
                    },
                    () => {
                         toast.error('Location access denied');
                    }
               );
          } else {
               toast.error('Geolocation not supported');
          }
     };



     const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          const { name, value } = e.target;
          if (name === 'phone') {
               // allow only digits and plus sign
               const filtered = value.replace(/[^0-9+]/g, '');
               setForm((prev) => ({ ...prev, [name]: filtered }));
          } else {
               setForm((prev) => ({ ...prev, [name]: value }));
          }
     };

     const handleAddAddress = () => {
          if (!form.name.trim() || !form.phone.trim() || !form.address.trim() || !location) {
               toast.error('Please complete the form and pick a location');
               return;
          }

          const newAddress: LocationState = {
               name: form.name.trim(),
               phone: form.phone.trim(),
               ...location,
          };
          //@ts-ignore
          dispatch(setLocationInRedux(newAddress));
         

          // update dropdown selection to the newly added address
          setDeliveryInstruction(newAddress.address);

          // reset form
          setForm({ name: '', phone: '', address: '' });
          setLocation(null);
          setModalOpen(false);
     };

     const handleDelete = (addr: LocationState) => {
          Swal.fire({
               title: 'Delete address?',
               text: 'This action cannot be undone',
               icon: 'warning',
               showCancelButton: true,
               confirmButtonColor: '#d33',
               cancelButtonColor: '#3085d6',
               confirmButtonText: 'Yes, delete it!',
          }).then((result) => {
               if (result.isConfirmed) {
                    dispatch(removeLocation({ lat: addr.lat, lng: addr.lng }));
                    toast.success('Address deleted');
                    // if deleted address was selected, clear selection
                    if (deliveryInstruction === addr.address) setDeliveryInstruction('');
               }
          });
     };

     return (
          <section className="p-6 sm:p-10 bg-white rounded-xl shadow-md border">
               <div className="flex justify-between items-center mb-6">
                    {show ? <h2 className="md:text-2xl text-base font-bold text-gray-800">Saved Addresses</h2> : <h2 className="md:text-2xl text-base font-bold text-gray-800">Select Addresses</h2> }
                    
                    <button
                         onClick={() => setModalOpen(true)}
                         className="flex items-center gap-2 bg-yellow-600 text-white text-xs md:text-xl px-4 py-2 rounded-lg transition"
                    >
                         <FaPlus /> Add New
                    </button>
               </div>

               

               {/* Saved cards */}

               {
                    show && <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                         {savedlocation.map((addr, idx) => (
                              <div key={idx} className="border rounded-xl p-5 bg-gray-50 shadow hover:shadow-md transition relative">
                                   <div className="flex justify-between items-start">
                                        <div>
                                             <p className="text-gray-800 font-semibold">{addr.name}</p>
                                             <p className="text-gray-600 text-sm">{addr.phone}</p>
                                             <p className="text-gray-700 text-sm mt-1">{addr.address}</p>
                                             <p className="text-gray-500 text-xs mt-1">City: {addr.city || '—'}, Country: {addr.country || '—'}</p>
                                        </div>

                                        <div className="flex flex-col items-end gap-2">
                                             <button
                                                  onClick={() => setDeliveryInstruction(addr.address)}
                                                  className="px-3 py-1 text-xs bg-white border rounded hover:bg-green-50"
                                             >
                                                  Use
                                             </button>
                                             <button
                                                  onClick={() => handleDelete(addr)}
                                                  className="text-red-500 text-sm flex items-center gap-1 hover:text-red-700"
                                             >
                                                  <FaTrash /> Delete
                                             </button>
                                        </div>
                                   </div>
                              </div>
                         ))}
                    </div> 
               }
              

               {/* Modal */}
               <AnimatePresence>
                    {modalOpen && (
                         <motion.div
                              className="fixed inset-0 bg-black/40 flex items-center justify-center z-[500]"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                         >
                              <motion.div
                                   className="bg-white p-6 w-full max-w-md rounded-xl shadow-lg relative overflow-auto max-h-[90vh]"
                                   initial={{ y: 20, opacity: 0 }}
                                   animate={{ y: 0, opacity: 1 }}
                                   exit={{ y: 20, opacity: 0 }}
                              >
                                   <h3 className="text-xl font-bold mb-4 text-blue-600">Add New Address</h3>

                                   <input
                                        type="text"
                                        name="name"
                                        placeholder="Name"
                                        value={form.name}
                                        onChange={handleInputChange}
                                        className="w-full mb-3 p-2 border rounded-lg"
                                   />

                                   <input
                                        type="text"
                                        name="phone"
                                        placeholder="Phone Number"
                                        value={form.phone}
                                        onChange={handleInputChange}
                                        className="w-full mb-3 p-2 border rounded-lg"
                                   />

                                   <textarea
                                        name="address"
                                        rows={3}
                                        placeholder="Address (auto-filled from map)"
                                        value={form.address}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border rounded-lg mb-3"
                                   ></textarea>

                                   <div className="relative mb-4">
                                        {isLoaded ? (
                                             <>
                                                  <StandaloneSearchBox onLoad={onLoadSearchBox} onPlacesChanged={onPlacesChanged}>
                                                       <input
                                                            type="text"
                                                            placeholder="Search location..."
                                                            className="w-full p-2 border rounded-lg mb-3"
                                                       />
                                                  </StandaloneSearchBox>

                                                  <GoogleMap
                                                       mapContainerStyle={containerStyle}
                                                       center={location ?? defaultCenter}
                                                       zoom={location ? 15 : 10}
                                                       onClick={onMapClick}
                                                  >
                                                       {location && <Marker position={{ lat: location.lat, lng: location.lng }} />}
                                                  </GoogleMap>

                                                  <button
                                                       onClick={handleCurrentLocation}
                                                       className="absolute top-2 right-2 z-10 bg-blue-600 text-white text-xs px-3 py-1 rounded shadow hover:bg-blue-700"
                                                  >
                                                       📍 Use My Location
                                                  </button>
                                             </>
                                        ) : (
                                             <p>Loading map...</p>
                                        )}
                                   </div>

                                   <div className="flex justify-end gap-3 mt-4">
                                        <button
                                             onClick={() => {
                                                  setModalOpen(false);
                                                  setLocation(null);
                                             }}
                                             className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                                        >
                                             Cancel
                                        </button>
                                        <button onClick={handleAddAddress} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                                             Save
                                        </button>
                                   </div>
                              </motion.div>
                         </motion.div>
                    )}
               </AnimatePresence>
          </section>
     );
}
