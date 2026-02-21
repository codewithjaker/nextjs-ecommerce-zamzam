// app/contact/page.tsx
'use client';

import { useState, useCallback, useRef, JSX, useEffect } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { GoArrowRight } from 'react-icons/go';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

interface Branch {
     id: number;
     name: string;
     adress: string;
     phone: string;
     email: string;
     lat: number;
     lng: number;
     map_address: string;
}

interface BranchResponse {
     id: number;
     shop_id: string;
     name: string;
     name_bn: string | null;
     adress: string;
     type: number;
     email: string;
     lat: number;
     lng: number;
     map_address: string;
     status: string;
     create_by: number;
     deleted_at: string | null;
     created_at: string;
     updated_at: string;
     branch_code: string | null;
     phone: string;
     main_license: string | null;
     dcci_no: string | null;
     reg_no: string | null;
}

interface ApiResponse {
     status_code: number;
     status_description: string;
     data: BranchResponse[];
}

interface ContactInfo {
     label: string;
     value: string;
     href: string;
     icon: JSX.Element;
}

export interface WebSettings {
     id: number;
     banner: string;
     business_hours: string;
     email: string;
     created_at: string;
     emergency_number: string | null;
     favicon: string;
     logo: string;
     main_line_number: string;
     meta_description: string | null;
     meta_title: string | null;
     rider_section_logo: string;
     seller_center_logo: string;
     support_number: string;
     tax: number;
     title: string;
     toll_free_number: string | null;
     updated_at: string;
}

// Map container style
const mapContainerStyle = {
     width: '100%',
     height: '400px',
     borderRadius: '12px'
};

// Default center for Dubai
const defaultCenter = {
     lat: 25.2048,
     lng: 55.2708
};

// Pagination constants
const BRANCHES_PER_PAGE = 4;

const ContactPage = () => {
     const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
     const [branches, setBranches] = useState<Branch[]>([]);
     const [isLoading, setIsLoading] = useState(true);
     const [error, setError] = useState<string | null>(null);
     const mapRef = useRef<google.maps.Map | null>(null);
     const [, setMapLoaded] = useState(false);
     const [contact, setContactData] = useState<WebSettings | null>(null);
     const [businessHours, setBusinessHours] = useState<{ day: string; time: string }[]>([]);
     
     // Pagination state
     const [currentPage, setCurrentPage] = useState(1);
     const [totalPages, setTotalPages] = useState(1);

     // Parse business hours from API response
     const parseBusinessHours = (businessHoursString: string): { day: string; time: string }[] => {
          if (!businessHoursString) {
               return [
                    { day: 'Sunday - Thursday', time: '8:00 AM - 6:00 PM' },
                    { day: 'Friday', time: '9:00 AM - 12:00 PM' },
                    { day: 'Saturday', time: 'Closed' }
               ];
          }

          try {
               // Remove any special characters and normalize
               const normalizedString = businessHoursString
                    .replace(/ /g, ' ') // Replace special space with regular space
                    .replace(/–/g, '-') // Replace en dash with hyphen
                    .trim();
               
               // Split by new lines or commas
               const lines = normalizedString.split(/,\r\n|\r\n|\n|,(?=\s*\w)/);
               
               const hoursArray = lines
                    .map(line => {
                         // Split by tab or multiple spaces
                         const parts = line.split(/\t|\s{2,}/);
                         
                         if (parts.length >= 2) {
                              const day = parts[0].trim();
                              const time = parts.slice(1).join(' ').trim();
                              
                              if (day && time && time !== 'Closed' && time !== 'N/A') {
                                   return {
                                        day: day,
                                        time: time
                                   };
                              }
                         }
                         
                         // If no tab, try to split by first occurrence of time pattern
                         const timeMatch = line.match(/(\d{1,2}:\d{2}\s*(?:AM|PM)|Closed|N\/A)/i);
                         if (timeMatch) {
                              const timeIndex = line.indexOf(timeMatch[0]);
                              const day = line.substring(0, timeIndex).trim();
                              const time = line.substring(timeIndex).trim();
                              
                              if (day && time) {
                                   return { day, time };
                              }
                         }
                         
                         return null;
                    })
                    .filter((item): item is { day: string; time: string } => item !== null);
               
               // If we have valid hours, return them
               if (hoursArray.length > 0) {
                    return hoursArray;
               }
               
               // Fallback to default if parsing fails
               return [
                    { day: 'Sunday - Thursday', time: '8:00 AM - 6:00 PM' },
                    { day: 'Friday', time: '9:00 AM - 12:00 PM' },
                    { day: 'Saturday', time: 'Closed' }
               ];
          } catch (error) {
               console.error('Error parsing business hours:', error);
               return [
                    { day: 'Sunday - Thursday', time: '8:00 AM - 6:00 PM' },
                    { day: 'Friday', time: '9:00 AM - 12:00 PM' },
                    { day: 'Saturday', time: 'Closed' }
               ];
          }
     };

     // Parse emails from API response
     const parseEmails = (emailString: string): { label: string; email: string }[] => {
          if (!emailString) return [];
          
          const emails = emailString.split(',').map(email => email.trim());
          const emailLabels = ['info', 'support', 'complain'];
          
          return emails.map((email, index) => ({
               label: emailLabels[index] || `email${index + 1}`,
               email: email
          }));
     };

     // Fetch web settings
     useEffect(() => {
          const fetchWebSettings = async () => {
               try {
                    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/web_settings`);
                    const data = await response.json();
                    if (data.data) {
                         setContactData(data.data);
                         
                         // Parse business hours immediately
                         const parsedHours = parseBusinessHours(data.data.business_hours);
                         setBusinessHours(parsedHours);
                    }
               } catch (error) {
                    console.error('Error fetching web settings:', error);
               }
          };

          fetchWebSettings();
     }, []);

     // Fetch branches from API
     useEffect(() => {
          const fetchBranches = async () => {
               try {
                    setIsLoading(true);
                    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/branch/list`);
                    const data: ApiResponse = await response.json();

                    if (data.status_code === 100 && data.data) {
                         // Transform API data to match our Branch interface
                         const transformedBranches: Branch[] = data.data.map(branch => ({
                              id: branch.id,
                              name: branch.name,
                              adress: branch.adress,
                              phone: branch.phone,
                              email: branch.email,
                              lat: parseFloat(branch.lat.toString()),
                              lng: parseFloat(branch.lng.toString()),
                              map_address: branch.map_address
                         }));
                         setBranches(transformedBranches);
                         
                         // Calculate total pages
                         const totalPagesCount = Math.ceil(transformedBranches.length / BRANCHES_PER_PAGE);
                         setTotalPages(totalPagesCount);

                         // Set first branch as selected by default
                         if (transformedBranches.length > 0) {
                              setSelectedBranch(transformedBranches[0]);
                         }
                    } else {
                         setError('Failed to fetch branches');
                    }
               } catch (err) {
                    setError('Error fetching branches');
                    console.error('Error fetching branches:', err);
               } finally {
                    setIsLoading(false);
               }
          };

          fetchBranches();
     }, []);

     // Calculate current branches to display
     const getCurrentBranches = () => {
          const startIndex = (currentPage - 1) * BRANCHES_PER_PAGE;
          const endIndex = startIndex + BRANCHES_PER_PAGE;
          return branches.slice(startIndex, endIndex);
     };

     // Handle page change
     const handlePageChange = (page: number) => {
          if (page < 1 || page > totalPages) return;
          setCurrentPage(page);
          // Reset selected branch when page changes
          const startIndex = (page - 1) * BRANCHES_PER_PAGE;
          setSelectedBranch(branches[startIndex]);
          
          // Center map on first branch of the page
          if (mapRef.current && branches[startIndex]) {
               const location = { lat: branches[startIndex].lat, lng: branches[startIndex].lng };
               mapRef.current.panTo(location);
               mapRef.current.setZoom(15);
          }
     };

     // Get contact info based on API data
     const getContactInfo = (): ContactInfo[] => {
          const info: ContactInfo[] = [];
          
          if (contact?.support_number) {
               info.push({
                    label: 'Support Number',
                    value: contact.support_number,
                    href: `tel:${contact.support_number.replace(/\D/g, '')}`,
                    icon: (
                         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                         </svg>
                    )
               });
          }
          
          if (contact?.main_line_number) {
               info.push({
                    label: 'Main Line',
                    value: contact.main_line_number,
                    href: `tel:${contact.main_line_number.replace(/\D/g, '')}`,
                    icon: (
                         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                         </svg>
                    )
               });
          }
          
          return info;
     };

     const onMapLoad = useCallback((map: google.maps.Map) => {
          mapRef.current = map;
          setMapLoaded(true);
     }, []);

     const onMapUnmount = useCallback(() => {
          mapRef.current = null;
          setMapLoaded(false);
     }, []);

     const handleBranchClick = (branch: Branch): void => {
          setSelectedBranch(branch);
          // Center map on selected branch
          if (mapRef.current) {
               const location = { lat: branch.lat, lng: branch.lng };
               mapRef.current.panTo(location);
               mapRef.current.setZoom(15);
          }
     };

     const handleMarkerClick = (branch: Branch): void => {
          setSelectedBranch(branch);
     };

     const handleViewMap = (e: React.MouseEvent, branch: Branch): void => {
          e.stopPropagation();
          setSelectedBranch(branch);
          if (mapRef.current) {
               const location = { lat: branch.lat, lng: branch.lng };
               mapRef.current.panTo(location);
               mapRef.current.setZoom(15);
          }
     };

     // Fallback function for opening Google Maps in new tab
     const openGoogleMaps = (branch: Branch): void => {
          const { lat, lng } = branch;
          window.open(`https://www.google.com/maps?q=${lat},${lng}`, '_blank');
     };

     // Loading state
     if (isLoading) {
          return (
               <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 py-12 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto text-center">
                         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                         <p className="mt-4 text-gray-600">Loading branches...</p>
                    </div>
               </div>
          );
     }

     // Error state
     if (error) {
          return (
               <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 py-12 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto text-center">
                         <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                              <p className="text-red-600">{error}</p>
                              <button
                                   onClick={() => window.location.reload()}
                                   className="mt-2 bg-blue-600 text-white px-4 py-2 rounded"
                              >
                                   Retry
                              </button>
                         </div>
                    </div>
               </div>
          );
     }

     // Get current branches for display
     const currentBranches = getCurrentBranches();
     const showPagination = branches.length > BRANCHES_PER_PAGE;

     // Get contact info and email list
     const contactInfo = getContactInfo();
     const emailList = contact ? parseEmails(contact.email) : [];

     return (
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 py-12 px-4 sm:px-6 lg:px-8">
               <div className="max-w-7xl mx-auto">
                    {/* Header Section */}
                    <div className="text-center mb-16">
                         <h1 className="text-4xl font-bold text-gray-900 mb-4">
                              Contact Us
                         </h1>
                         <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                              Get in touch with {contact?.title || 'Mustaqbal Zamzam'}. We&apos;re here to help you with any questions or concerns.
                         </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                         {/* Left Side - Contact Information */}
                         <div className="lg:col-span-1 bg-white rounded-2xl shadow-lg p-8">
                              <div className="space-y-8">
                                   {/* Company Info */}
                                   <div>
                                        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                                             {contact?.title || 'Mustaqbal Zamzam'}
                                        </h2>
                                        <p className="text-gray-600 mb-6">
                                             Leading business solutions provider in the UAE, committed to excellence and customer satisfaction.
                                        </p>
                                   </div>

                                   {/* Contact Numbers */}
                                   {contactInfo.length > 0 && (
                                        <div>
                                             <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                                  <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                  </svg>
                                                  Phone Numbers
                                             </h3>
                                             <div className="space-y-3">
                                                  {contactInfo.map((info, index) => (
                                                       <div key={index} className="flex items-center space-x-3">
                                                            {info.icon}
                                                            <div>
                                                                 <div className="text-sm text-gray-500">{info.label}</div>
                                                                 <a
                                                                      href={info.href}
                                                                      className="text-gray-600 hover:text-blue-600 transition-colors duration-200 font-medium"
                                                                 >
                                                                      {info.value}
                                                                 </a>
                                                            </div>
                                                       </div>
                                                  ))}
                                                  {contact?.toll_free_number && (
                                                       <div className="flex items-center space-x-3">
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                            </svg>
                                                            <div>
                                                                 <div className="text-sm text-gray-500">Toll Free</div>
                                                                 <a
                                                                      href={`tel:${contact.toll_free_number.replace(/\D/g, '')}`}
                                                                      className="text-gray-600 hover:text-blue-600 transition-colors duration-200 font-medium"
                                                                 >
                                                                      {contact.toll_free_number}
                                                                 </a>
                                                            </div>
                                                       </div>
                                                  )}
                                             </div>
                                        </div>
                                   )}

                                   {/* Email Addresses */}
                                   <div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                             <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                             </svg>
                                             Email Addresses
                                        </h3>
                                        <div className="space-y-2">
                                             {emailList.length > 0 ? (
                                                  emailList.map((item, index) => (
                                                       <div key={index} className="text-gray-600">
                                                            <a
                                                                 href={`mailto:${item.email}`}
                                                                 className="hover:text-blue-600 transition-colors duration-200 block text-sm capitalize"
                                                            >
                                                                 <span className="font-medium">{item.label}:</span> {item.email}
                                                            </a>
                                                       </div>
                                                  ))
                                             ) : (
                                                  <div className="space-y-2">
                                                       <div className="text-gray-600">
                                                            <span className="block text-sm text-gray-400">Info: @coming soon</span>
                                                       </div>
                                                       <div className="text-gray-600">
                                                            <span className="block text-sm text-gray-400">Support: @coming soon</span>
                                                       </div>
                                                       <div className="text-gray-600">
                                                            <span className="block text-sm text-gray-400">Complain: @coming soon</span>
                                                       </div>
                                                  </div>
                                             )}
                                        </div>
                                   </div>

                                   {/* Business Hours - Dynamic */}
                                   <div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                             <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                             </svg>
                                             Business Hours
                                        </h3>
                                        <div className="space-y-3 text-gray-600">
                                             {businessHours.length > 0 ? (
                                                  businessHours.map((schedule, index) => (
                                                       <div key={index} className="flex justify-between items-center">
                                                            <span className="text-sm capitalize">{schedule.day}</span>
                                                            <span className="text-sm font-medium">{schedule.time}</span>
                                                       </div>
                                                  ))
                                             ) : (
                                                  <>
                                                       <div className="flex justify-between items-center">
                                                            <span className="text-sm">Sunday - Thursday</span>
                                                            <span className="text-sm font-medium">8:00 AM - 6:00 PM</span>
                                                       </div>
                                                       <div className="flex justify-between items-center">
                                                            <span className="text-sm">Friday</span>
                                                            <span className="text-sm font-medium">9:00 AM - 12:00 PM</span>
                                                       </div>
                                                       <div className="flex justify-between items-center">
                                                            <span className="text-sm">Saturday</span>
                                                            <span className="text-sm font-medium">Closed</span>
                                                       </div>
                                                  </>
                                             )}
                                        </div>
                                   </div>
                              </div>
                         </div>

                         {/* Right Side - Branches and Map */}
                         <div className="lg:col-span-2 space-y-8">
                              {/* Interactive Map */}
                              <div className="bg-white rounded-2xl shadow-lg p-6">
                                   <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                                        Our Locations in UAE
                                   </h2>

                                   <LoadScript
                                        googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}
                                   >
                                        <GoogleMap
                                             mapContainerStyle={mapContainerStyle}
                                             center={defaultCenter}
                                             zoom={10}
                                             onLoad={onMapLoad}
                                             onUnmount={onMapUnmount}
                                             options={{
                                                  styles: [
                                                       {
                                                            featureType: "poi",
                                                            elementType: "labels",
                                                            stylers: [{ visibility: "off" }]
                                                       }
                                                  ],
                                                  disableDefaultUI: false,
                                                  zoomControl: true,
                                                  streetViewControl: true,
                                                  mapTypeControl: false,
                                                  fullscreenControl: true
                                             }}
                                        >
                                             {/* Markers for all branches */}
                                             {branches.map((branch) => (
                                                  <Marker
                                                       key={branch.id}
                                                       position={{ lat: branch.lat, lng: branch.lng }}
                                                       onClick={() => handleMarkerClick(branch)}
                                                  />
                                             ))}

                                             {/* InfoWindow for selected branch */}
                                             {selectedBranch && (
                                                  <InfoWindow
                                                       position={{ lat: selectedBranch.lat, lng: selectedBranch.lng }}
                                                       onCloseClick={() => setSelectedBranch(null)}
                                                  >
                                                       <div className="p-2 max-w-xs">
                                                            <h3 className="font-semibold text-gray-900 mb-1">
                                                                 {selectedBranch.name}
                                                            </h3>
                                                            <p className="text-sm text-gray-600 mb-2">
                                                                 {selectedBranch.map_address || selectedBranch.adress}
                                                            </p>
                                                            <div className="space-y-1 text-xs text-gray-500">
                                                                 <div>📞 {selectedBranch.phone}</div>
                                                                 <div>✉️ {selectedBranch.email}</div>
                                                            </div>
                                                            <button
                                                                 onClick={() => openGoogleMaps(selectedBranch)}
                                                                 className="mt-2 flex items-center gap-1 bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700 transition-colors"
                                                            >
                                                                 Open in Maps <GoArrowRight />
                                                            </button>
                                                       </div>
                                                  </InfoWindow>
                                             )}
                                        </GoogleMap>
                                   </LoadScript>

                                   {!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY && (
                                        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                             <p className="text-yellow-800 text-sm">
                                                  ⚠️ Google Maps API key is missing. Please add <code>NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> to your environment variables.
                                             </p>
                                        </div>
                                   )}
                              </div>

                              {/* Branches List with Pagination */}
                              <div className="bg-white rounded-2xl shadow-lg p-8">
                                   <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-2xl font-semibold text-gray-900">
                                             Our Branches ({branches.length})
                                        </h2>
                                        {showPagination && (
                                             <div className="text-sm text-gray-600">
                                                  Showing {Math.min(currentPage * BRANCHES_PER_PAGE, branches.length)} of {branches.length} branches
                                             </div>
                                        )}
                                   </div>
                                   
                                   {branches.length === 0 ? (
                                        <div className="text-center py-8">
                                             <p className="text-gray-500">No branches found</p>
                                        </div>
                                   ) : (
                                        <div>
                                             {/* Branches Grid */}
                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                                  {currentBranches.map((branch: Branch) => (
                                                       <div
                                                            key={branch.id}
                                                            className={`border rounded-lg p-6 hover:shadow-md transition-all duration-200 cursor-pointer ${selectedBranch?.id === branch.id
                                                                 ? 'border-blue-500 bg-blue-50'
                                                                 : 'border-gray-200'
                                                                 }`}
                                                            onClick={() => handleBranchClick(branch)}
                                                       >
                                                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                                                 {branch.name}
                                                            </h3>
                                                            <p className="text-gray-600 mb-3 text-sm leading-relaxed">
                                                                 {branch.map_address || branch.adress}
                                                            </p>
                                                            <div className="space-y-1 text-sm text-gray-600">
                                                                 <div>
                                                                      <a
                                                                           href={`tel:${branch.phone}`}
                                                                           className="hover:text-blue-600 transition-colors duration-200"
                                                                      >
                                                                           📞 {branch.phone}
                                                                      </a>
                                                                 </div>
                                                                 <div>
                                                                      <a
                                                                           href={`mailto:${branch.email}`}
                                                                           className="hover:text-blue-600 transition-colors duration-200"
                                                                      >
                                                                           ✉️ {branch.email}
                                                                      </a>
                                                                 </div>
                                                            </div>
                                                            <button
                                                                 onClick={(e: React.MouseEvent) => handleViewMap(e, branch)}
                                                                 className="mt-4 bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors duration-200 text-sm font-medium"
                                                            >
                                                                 View on Map
                                                            </button>
                                                       </div>
                                                  ))}
                                             </div>

                                             {/* Pagination Controls - Show only if more than 4 branches */}
                                             {showPagination && (
                                                  <div className="flex items-center justify-center space-x-4 pt-6 border-t border-gray-200">
                                                       <button
                                                            onClick={() => handlePageChange(currentPage - 1)}
                                                            disabled={currentPage === 1}
                                                            className={`p-2 rounded-full ${currentPage === 1
                                                                 ? 'text-gray-400 cursor-not-allowed'
                                                                 : 'text-gray-600 hover:bg-gray-100'
                                                                 }`}
                                                       >
                                                            <FiChevronLeft className="w-5 h-5" />
                                                       </button>

                                                       <div className="flex items-center space-x-2">
                                                            {[...Array(totalPages)].map((_, index) => {
                                                                 const pageNumber = index + 1;
                                                                 // Show only first, last, current, and adjacent pages
                                                                 if (
                                                                      pageNumber === 1 ||
                                                                      pageNumber === totalPages ||
                                                                      (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                                                                 ) {
                                                                      return (
                                                                           <button
                                                                                key={pageNumber}
                                                                                onClick={() => handlePageChange(pageNumber)}
                                                                                className={`w-10 h-10 flex items-center justify-center rounded-full ${currentPage === pageNumber
                                                                                     ? 'bg-yellow-600 text-white'
                                                                                     : 'text-gray-600 hover:bg-gray-100'
                                                                                     }`}
                                                                           >
                                                                                {pageNumber}
                                                                           </button>
                                                                      );
                                                                 } else if (
                                                                      pageNumber === currentPage - 2 ||
                                                                      pageNumber === currentPage + 2
                                                                 ) {
                                                                      return (
                                                                           <span key={pageNumber} className="text-gray-400">
                                                                                ...
                                                                           </span>
                                                                      );
                                                                 }
                                                                 return null;
                                                            })}
                                                       </div>

                                                       <button
                                                            onClick={() => handlePageChange(currentPage + 1)}
                                                            disabled={currentPage === totalPages}
                                                            className={`p-2 rounded-full ${currentPage === totalPages
                                                                 ? 'text-gray-400 cursor-not-allowed'
                                                                 : 'text-gray-600 hover:bg-gray-100'
                                                                 }`}
                                                       >
                                                            <FiChevronRight className="w-5 h-5" />
                                                       </button>
                                                  </div>
                                             )}
                                        </div>
                                   )}
                              </div>
                         </div>
                    </div>

                    {/* Emergency Contact */}
                    {contact?.emergency_number && (
                         <div className="mt-12 bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
                              <div className="flex items-center justify-center mb-2">
                                   <svg className="w-6 h-6 text-red-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                   </svg>
                                   <h3 className="text-xl font-semibold text-red-800">
                                        Emergency Contact
                                   </h3>
                              </div>
                              <p className="text-red-600 mb-4">
                                   For urgent matters outside business hours
                              </p>
                              <a
                                   href={`tel:${contact.emergency_number.replace(/\D/g, '')}`}
                                   className="text-2xl font-bold text-red-700 hover:text-red-800 transition-colors duration-200"
                              >
                                   {contact.emergency_number}
                              </a>
                         </div>
                    )}
               </div>
          </div>
     );
};

export default ContactPage;