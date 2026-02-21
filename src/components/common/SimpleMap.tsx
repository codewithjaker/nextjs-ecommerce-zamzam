/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useCallback, useRef } from "react";
import {
     GoogleMap,
     Marker,
     StandaloneSearchBox,
     useJsApiLoader,
} from "@react-google-maps/api";

interface Location {
     lat: number;
     lng: number;
     address: string;
     street?: string;
     city?: string;
     state?: string;
     country?: string;
     postalCode?: string;
}

interface WorkingMapProps {
     onLocationSelect: (location: Location) => void;
}

const containerStyle = {
     width: "100%",
     height: "350px",
};

const defaultCenter = {
     lat: 25.2048, // Dubai
     lng: 55.2708,
};

export default function WorkingMap({ onLocationSelect }: WorkingMapProps) {
     const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
     const [loadingLocation, setLoadingLocation] = useState(false);

     const searchBoxRef = useRef<google.maps.places.SearchBox | null>(null);

     const { isLoaded, loadError } = useJsApiLoader({
          googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
          libraries: ["places"],
     });

     const onLoadSearchBox = (ref: google.maps.places.SearchBox) => {
          searchBoxRef.current = ref;
     };

     const extractAddressParts = (result: google.maps.GeocoderResult) => {
          const components = result.address_components;
          const get = (type: string) =>
              components.find((c) => c.types.includes(type))?.long_name || "";

          return {
               street: get("route"),
               city: get("locality") || get("sublocality"),
               state: get("administrative_area_level_1"),
               country: get("country"),
               postalCode: get("postal_code"),
               address: result.formatted_address,
          };
     };

     const onPlacesChanged = () => {
          const places = searchBoxRef.current?.getPlaces();
          if (places && places.length > 0) {
               const place = places[0];
               const location = place.geometry?.location;
               if (location) {
                    const lat = location.lat();
                    const lng = location.lng();
                    const details = extractAddressParts(place as any);
                    const loc = { lat, lng, ...details };
                    setSelectedLocation(loc);
                    onLocationSelect(loc);
               }
          }
     };

     const geocodeLatLng = (lat: number, lng: number) => {
          const geocoder = new window.google.maps.Geocoder();
          geocoder.geocode({ location: { lat, lng } }, (results:any, status:any) => {
               if (status === "OK" && results && results[0]) {
                    const details = extractAddressParts(results[0]);
                    const loc = { lat, lng, ...details };
                    setSelectedLocation(loc);
                    onLocationSelect(loc);
               }
          });
     };

     const onMapClick = useCallback(
         (e: google.maps.MapMouseEvent) => {
              if (!e.latLng) return;
              const lat = e.latLng.lat();
              const lng = e.latLng.lng();
              geocodeLatLng(lat, lng);
         },
         [onLocationSelect]
     );

     const handleUseMyLocation = () => {
          if (!navigator.geolocation) {
               alert("Geolocation is not supported by your browser");
               return;
          }
          setLoadingLocation(true);

          navigator.geolocation.getCurrentPosition(
              (pos) => {
                   const lat = pos.coords.latitude;
                   const lng = pos.coords.longitude;
                   setLoadingLocation(false);
                   geocodeLatLng(lat, lng);
              },
              () => {
                   setLoadingLocation(false);
                   alert("Unable to retrieve your location");
              }
          );
     };

     if (loadError) return <p className="text-red-500">Error loading map</p>;
     if (!isLoaded) return <p>Loading map...</p>;

     return (
         <div className="space-y-3">
              <div className="flex items-center gap-2">
                   <StandaloneSearchBox
                       onLoad={onLoadSearchBox}
                       onPlacesChanged={onPlacesChanged}
                   >
                        <input
                            type="text"
                            placeholder="Search a place in UAE..."
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
                        />
                   </StandaloneSearchBox>
                   <button
                       onClick={handleUseMyLocation}
                       disabled={loadingLocation}
                       className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                   >
                        {loadingLocation ? "Locating..." : "Use My Location"}
                   </button>
              </div>

              <GoogleMap
                  mapContainerStyle={containerStyle}
                  center={
                       selectedLocation
                           ? { lat: selectedLocation.lat, lng: selectedLocation.lng }
                           : defaultCenter
                  }
                  zoom={10}
                  onClick={onMapClick}
              >
                   {selectedLocation && (
                       <Marker
                           position={{
                                lat: selectedLocation.lat,
                                lng: selectedLocation.lng,
                           }}
                           draggable
                           onDragEnd={(e) => {
                                if (e.latLng) {
                                     const lat = e.latLng.lat();
                                     const lng = e.latLng.lng();
                                     geocodeLatLng(lat, lng);
                                }
                           }}
                       />
                   )}
              </GoogleMap>
         </div>
     );
}
