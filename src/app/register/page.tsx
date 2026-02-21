'use client';

import Link from 'next/link';
import { useState } from 'react';

const RegisterForm = () => {
     const [role, setRole] = useState('vendor');
     const [agree, setAgree] = useState(false);

     return (
          <div className="min-h-screen flex items-center justify-center px-4 bg-white">
               <div className="w-full max-w-lg bg-white shadow-md rounded-lg p-8">
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Create an Account</h2>
                    <Link  href={"/login"} className="text-sm text-gray-500 mb-6">
                         Already have an account?{' '}
                         <span className="text-green-600 cursor-pointer">Login</span>
                    </Link>

                    <form className="space-y-4">
                         <input
                              type="text"
                              placeholder="Username"
                              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                         />
                         <input
                              type="email"
                              placeholder="Email"
                              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                         />
                         <input
                              type="password"
                              placeholder="Password"
                              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                         />
                         <input
                              type="password"
                              placeholder="Confirm password"
                              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                         />

                         {/* Role Selection */}
                         <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                   <input
                                        type="radio"
                                        name="role"
                                        value="customer"
                                        checked={role === 'customer'}
                                        onChange={() => setRole('customer')}
                                   />
                                   <span className="text-sm font-medium text-gray-700">I am a customer</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                   <input
                                        type="radio"
                                        name="role"
                                        value="vendor"
                                        checked={role === 'vendor'}
                                        onChange={() => setRole('vendor')}
                                   />
                                   <span className="text-sm font-medium text-gray-700">I am a vendor</span>
                              </label>
                         </div>

                         {/* Terms */}
                         <div className="flex items-center space-x-2 mt-2">
                              <input
                                   type="checkbox"
                                   checked={agree}
                                   onChange={() => setAgree(!agree)}
                                   className="form-checkbox"
                              />
                              <span className="text-sm text-gray-600">
                                   I agree to terms & Policy.{' '}
                                   <span className="text-green-600 cursor-pointer">Learn more</span>
                              </span>
                         </div>

                         <button
                              type="submit"
                              className="w-full bg-green-600 text-white py-3 rounded-md mt-4 hover:bg-green-700 transition"
                         >
                              Submit & Register
                         </button>
                    </form>
               </div>
          </div>
     );
};

export default RegisterForm;
