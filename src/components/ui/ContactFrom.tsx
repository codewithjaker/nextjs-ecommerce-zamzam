"use client"

import React, { useState } from 'react';

const ContactForm = () => {
     const [formData, setFormData] = useState({
          firstName: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
     });

     // eslint-disable-next-line @typescript-eslint/no-explicit-any
     const handleChange = (e:any) => {
          const { name, value } = e.target;
          setFormData(prev => ({
               ...prev,
               [name]: value
          }));
     };

     const handleSubmit = (e:React.FormEvent) => {
          e.preventDefault();
        
          console.log('Form submitted:', formData);
          
     };

     return (
          <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
               <h1 className="text-2xl font-bold text-gray-800 mb-4">Contact form</h1>
               <p className="text-gray-600 mb-6">Drop Us a Line<br />Your email address will not be published. Required fields are marked.*</p>

               <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                         <div className="col-span-1">
                              <label htmlFor="firstName" className="block text-gray-700 mb-1">First Name*</label>
                              <input
                                   type="text"
                                   id="firstName"
                                   name="firstName"
                                   value={formData.firstName}
                                   onChange={handleChange}
                                   required
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                         </div>

                         <div className="col-span-1">
                              <label htmlFor="email" className="block text-gray-700 mb-1">Your Email*</label>
                              <input
                                   type="email"
                                   id="email"
                                   name="email"
                                   value={formData.email}
                                   onChange={handleChange}
                                   required
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                         </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                         <div className="col-span-1">
                              <label htmlFor="phone" className="block text-gray-700 mb-1">Your Phone</label>
                              <input
                                   type="tel"
                                   id="phone"
                                   name="phone"
                                   value={formData.phone}
                                   onChange={handleChange}
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                         </div>

                         <div className="col-span-1">
                              <label htmlFor="subject" className="block text-gray-700 mb-1">Subject</label>
                              <input
                                   type="text"
                                   id="subject"
                                   name="subject"
                                   value={formData.subject}
                                   onChange={handleChange}
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                         </div>
                    </div>

                    <div className="mb-4">
                         <label htmlFor="message" className="block text-gray-700 mb-1">Message*</label>
                         <textarea
                              id="message"
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              required
                              rows={4}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                         ></textarea>
                    </div>

                    <button
                         type="submit"
                         className="w-full bg-green-800 text-white py-2 px-4 rounded-md  transition duration-200 focus:outline-none  "
                    >
                         Send message
                    </button>
               </form>
          </div>
     );
};

export default ContactForm;