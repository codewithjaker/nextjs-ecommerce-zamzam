/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */

'use client';

import React, { useEffect, useState } from 'react';
import { FaUserEdit, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaTimes } from 'react-icons/fa';
import { useAuth } from '@/context/AuthContext';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store/store';
import toast from 'react-hot-toast';
import { updateProfileUser } from '@/store/slices/authSlice';

export default function CustomerProfile() {
     const { user, loading, setUser } = useAuth();
     const dispatch = useDispatch<AppDispatch>()
     const [isModalOpen, setIsModalOpen] = useState(false);
     const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
     const [profile, setProfile] = useState({
          name: '',
          email: '',
          phone: '',
          address: '',
          username: '',
     });

     useEffect(() => {
          if (user) {
               setProfile({
                    name: user.name || '',
                    email: user.email || '',
                    phone: user.phone || '',
                    address: user.address || '',
                    username: user.name || '',
               });
          }
     }, [user, loading]);

     const [passwordForm, setPasswordForm] = useState({
          oldPassword: '',
          newPassword: '',
     });

     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const { name, value } = e.target;
          setProfile(prev => ({
               ...prev,
               [name]: value
          }));
     };

     const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const { name, value } = e.target;
          setPasswordForm(prev => ({
               ...prev,
               [name]: value
          }));
     };

     const handleSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          const id = toast.loading("loading...");

          try {
               const response = await dispatch(updateProfileUser({
                    name: profile.name,
                    email: profile.email,
                    phone: profile.phone,
                    address: profile.address,
               }));

               //@ts-ignore
               const updatedUser = response?.payload.user;

               if (updatedUser) {
                    localStorage.setItem("user", JSON.stringify(updatedUser));

                    // 👇 এখানে সাথে সাথে AuthContext এর user update করো
                    setUser(updatedUser);

                    // 👇 লোকাল profile state update করো (refresh ছাড়া UI তে reflect হবে)
                    setProfile({
                         name: updatedUser.name || "",
                         email: updatedUser.email || "",
                         phone: updatedUser.phone || "",
                         address: updatedUser.address || "",
                         username: updatedUser.name || "",
                    });
               }

               toast.success("Profile update successfully", { id });
               setIsModalOpen(false);

          } catch (error: any) {
               toast.error(error.message, { id });
          }
     };


     const handlePasswordSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          try {

               const response = await dispatch(updateProfileUser({
                    new_password: passwordForm.newPassword,
                    current_password: passwordForm.oldPassword
               }))
               //@ts-ignore
               if(response?.payload?.status == '100'){
                    localStorage.setItem("user", JSON.stringify(response?.payload.user));
                    setIsPasswordModalOpen(false);
                    setPasswordForm({ oldPassword: '', newPassword: '' });
                    toast.success(response?.payload?.error)
               }
               if(response?.payload?.status == '401'){
                    toast.error(response?.payload?.error)
               }
          } catch (error: any) {
               toast.error(error.message);
          }
     };

     return (
          <section className="w-full p-4 sm:p-8 bg-white shadow-md rounded-lg border">
               {/* Profile Header */}
               <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
                    <div className="text-center sm:text-left">
                         <h2 className="text-2xl font-bold text-gray-800">{profile.name}</h2>
                         <p className="text-gray-500">Premium Customer</p>
                    </div>
               </div>

               {/* Info Cards */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <ProfileCard icon={<FaEnvelope />} title="Email" value={profile.email || "N/A"} />
                    <ProfileCard icon={<FaPhoneAlt />} title="Phone" value={profile.phone || "N/A"} />
                    <ProfileCard icon={<FaMapMarkerAlt />} title="Address" value={profile.address || "N/A"} />
                    <ProfileCard icon={<FaUserEdit />} title="Username" value={profile.username || "N/A"} />
               </div>

               {/* Edit Profile Button */}
               <div className="mt-10 flex flex-col sm:flex-row justify-end gap-4">
                    <button
                         onClick={() => setIsPasswordModalOpen(true)}
                         className="bg-yellow-600 text-white px-5 py-3 sm:py-2 rounded-lg cursor-pointer transition hover:bg-blue-700 w-full sm:w-auto"
                    >
                         Change Password
                    </button>
                    <button
                         onClick={() => setIsModalOpen(true)}
                         className="bg-yellow-600 text-white px-5 py-3 sm:py-2 rounded-lg cursor-pointer transition hover:bg-yellow-700 w-full sm:w-auto"
                    >
                         Edit Profile
                    </button>
               </div>

               {/* Profile Edit Modal */}
               {isModalOpen && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                         <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto relative shadow-lg">
                              {/* Modal Header */}
                              <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
                                   <h2 className="text-xl font-semibold text-blue-600">Edit Profile</h2>
                                   <button
                                        onClick={() => setIsModalOpen(false)}
                                        className="text-gray-500 hover:text-gray-700 text-xl"
                                   >
                                        <FaTimes />
                                   </button>
                              </div>

                              {/* Modal Body */}
                              <div className="p-6">
                                   <form onSubmit={handleSubmit} className="grid gap-4">
                                        <div className="flex flex-col">
                                             <label htmlFor="name" className="text-gray-700 mb-1 font-medium">Full Name</label>
                                             <input
                                                  type="text"
                                                  id="name"
                                                  name="name"
                                                  value={profile.name}
                                                  onChange={handleChange}
                                                  className="px-3 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                             />
                                        </div>
                                        <div className="flex flex-col">
                                             <label htmlFor="email" className="text-gray-700 mb-1 font-medium">Email</label>
                                             <input
                                                  type="email"
                                                  id="email"
                                                  name="email"
                                                  value={profile.email}
                                                  onChange={handleChange}
                                                  className="px-3 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                             />
                                        </div>
                                        <div className="flex flex-col">
                                             <label htmlFor="phone" className="text-gray-700 mb-1 font-medium">Phone</label>
                                             <input
                                                  type="text"
                                                  id="phone"
                                                  name="phone"
                                                  value={profile.phone}
                                                  onChange={handleChange}
                                                  className="px-3 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                             />
                                        </div>
                                        <div className="flex flex-col">
                                             <label htmlFor="address" className="text-gray-700 mb-1 font-medium">Address</label>
                                             <input
                                                  type="text"
                                                  id="address"
                                                  name="address"
                                                  value={profile.address}
                                                  onChange={handleChange}
                                                  className="px-3 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                             />
                                        </div>

                                        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6 pt-4 border-t">
                                             <button
                                                  type="button"
                                                  onClick={() => setIsModalOpen(false)}
                                                  className="px-6 py-3 bg-gray-200 rounded cursor-pointer hover:bg-gray-300 w-full sm:w-auto"
                                             >
                                                  Cancel
                                             </button>
                                             <button
                                                  type="submit"
                                                  className="px-6 py-3 bg-[#00b795] cursor-pointer text-white rounded hover:bg-[#00a085] w-full sm:w-auto"
                                             >
                                                  Save Changes
                                             </button>
                                        </div>
                                   </form>
                              </div>
                         </div>
                    </div>
               )}

               {/* Password Change Modal */}
               {isPasswordModalOpen && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                         <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto relative shadow-lg">
                              {/* Modal Header */}
                              <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
                                   <h2 className="text-xl font-semibold text-blue-600">Change Password</h2>
                                   <button
                                        onClick={() => setIsPasswordModalOpen(false)}
                                        className="text-gray-500 hover:text-gray-700 text-xl"
                                   >
                                        <FaTimes />
                                   </button>
                              </div>

                              {/* Modal Body */}
                              <div className="p-6">
                                   <form onSubmit={handlePasswordSubmit} className="grid gap-4">
                                        <div className="flex flex-col">
                                             <label htmlFor="oldPassword" className="text-gray-700 mb-1 font-medium">Old Password</label>
                                             <input
                                                  type="password"
                                                  id="oldPassword"
                                                  name="oldPassword"
                                                  value={passwordForm.oldPassword}
                                                  onChange={handlePasswordChange}
                                                  className="px-3 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                  required
                                             />
                                        </div>
                                        <div className="flex flex-col">
                                             <label htmlFor="newPassword" className="text-gray-700 mb-1 font-medium">New Password</label>
                                             <input
                                                  type="password"
                                                  id="newPassword"
                                                  name="newPassword"
                                                  value={passwordForm.newPassword}
                                                  onChange={handlePasswordChange}
                                                  className="px-3 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                  required
                                                  minLength={6}
                                             />
                                        </div>

                                        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6 pt-4 border-t">
                                             <button
                                                  type="button"
                                                  onClick={() => setIsPasswordModalOpen(false)}
                                                  className="px-6 py-3 bg-gray-200 rounded cursor-pointer hover:bg-gray-300 w-full sm:w-auto"
                                             >
                                                  Cancel
                                             </button>
                                             <button
                                                  type="submit"
                                                  className="px-6 py-3 bg-blue-600 cursor-pointer text-white rounded hover:bg-blue-700 w-full sm:w-auto"
                                             >
                                                  Change Password
                                             </button>
                                        </div>
                                   </form>
                              </div>
                         </div>
                    </div>
               )}
          </section>
     );
}

interface ProfileCardProps {
     icon: React.ReactNode;
     title: string;
     value: string;
}

const ProfileCard = ({ icon, title, value }: ProfileCardProps) => (
     <div className="flex items-start p-4 border rounded-lg shadow-sm hover:shadow-md transition">
          <div className="text-yellow-500 text-xl mr-4 mt-1">{icon}</div>
          <div className="flex-1">
               <h4 className="text-gray-600 font-semibold text-sm sm:text-base">{title}</h4>
               <p className="text-gray-800 text-sm sm:text-base break-words">{value}</p>
          </div>
     </div>
);   