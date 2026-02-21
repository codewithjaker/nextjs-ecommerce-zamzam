'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useRouter } from "next/navigation";
import { countries } from '@/data/allCountry';
interface RiderFormData {
     name: string;
     password: string;
     personalNumber: string;
     phone: string;
     nationality?: string;
     gender: string;
     language?: string;
     dateJoined: string;
     profileUrl?: string;
     nidNumber: string;
     nidExpiryDate: string;
     licenseExpiryDate: string;
     supplier?: string;
     nid?: FileList;
     passport?: FileList;
     drivingLicense?: FileList;
     workPermit?: FileList;
     contactedDocument?: FileList;
     vehicleType: string;
     vehicleRegNumber: string;
     vehicleCard?: FileList;
     secondmentNumber?: string;
     secondmentExpiryDate?: string;
     code: string;
     country_code:string
     type:number
}
const countryCodes = [
     { code: '+1', country_code: 'US', flag: '🇺🇸' },
     { code: '+44', country_code: 'UK', flag: '🇬🇧' },
     { code: '+971', country_code: 'AE', flag: '🇦🇪' },
     { code: '+91', country_code: 'IN', flag: '🇮🇳' },
     { code: '+880', country_code: 'BD', flag: '🇧🇩' },
     { code: '+92', country_code: 'PK', flag: '🇵🇰' },
     { code: '+86', country_code: 'CN', flag: '🇨🇳' },
     { code: '+81', country_code: 'JP', flag: '🇯🇵' },
     { code: '+82', country_code: 'KR', flag: '🇰🇷' },
     { code: '+65', country_code: 'SG', flag: '🇸🇬' },
   ];
export default function CreateRiderForm() {
     const [showView, setShowView] = useState<boolean>(false);
     const [companyPhoneCountryCode, setCompanyPhoneCountryCode] = useState('+971');
     const [isSubmitting, setIsSubmitting] = useState(false);
     const router = useRouter();
     const { register, handleSubmit, formState: { errors }, watch, reset } = useForm<RiderFormData>({
          defaultValues: {
               dateJoined: new Date().toISOString().split('T')[0],
               nidExpiryDate: new Date().toISOString().split('T')[0],
               licenseExpiryDate: new Date().toISOString().split('T')[0],
               secondmentExpiryDate: new Date().toISOString().split('T')[0],
               password: '',
          }
     });

     const onSubmit: SubmitHandler<RiderFormData> = async (data) => {
          setIsSubmitting(true);
          
          try {
               // Create FormData for file uploads
               const rider_type = 3;
               const formData = new FormData();
               const countryObj = countryCodes.find((c) => c.code === companyPhoneCountryCode);
               // Append text fields with Laravel backend field names
               formData.append('name', data.name);
               formData.append('personal_number', data.personalNumber);
               formData.append('phone', data.phone);
               // formData.append('nationality', data.nationality || '');
               formData.append('gender', data.gender);
               formData.append('language', data.language || '');
               formData.append('date_joined', data.dateJoined);
               // formData.append('profile_url', data.profileUrl || '');
               formData.append('nid_number', data.nidNumber);
               formData.append('nid_expiry_date', data.nidExpiryDate);
               formData.append('license_expiry_date', data.licenseExpiryDate);
               formData.append('supplier', data.supplier || '');
               formData.append('vehicle_type', data.vehicleType);
               formData.append('vehicle_reg_number', data.vehicleRegNumber);
               formData.append('secondment_number', data.secondmentNumber || '');
               formData.append('secondment_expiry_date', data.secondmentExpiryDate || '');
               formData.append('password', data.password.toString());
               formData.append('code', companyPhoneCountryCode);
               formData.append('country_code', countryObj?.country_code ?? '');
               formData.append('type', rider_type);
               
               // Append files if they exist
               if (data.nid?.[0]) formData.append('nid', data.nid[0]);
               if (data.passport?.[0]) formData.append('passport', data.passport[0]);
               if (data.drivingLicense?.[0]) formData.append('driving_license', data.drivingLicense[0]);
               if (data.workPermit?.[0]) formData.append('work_permit', data.workPermit[0]);
               if (data.contactedDocument?.[0]) formData.append('contacted_document', data.contactedDocument[0]);
               if (data.vehicleCard?.[0]) formData.append('vehicle_card', data.vehicleCard[0]);

               // Make API call
               const token = localStorage.getItem('token');
               const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/registration`, {
                    method: 'POST',
                    headers: {
                         'Accept': 'application/json',
                         'Authorization': token ?? '', // Uncomment if needed
                    },
                    body: formData,
               });
               const result = await response.json();
               if (result.status_code != 100) {
                    toast.error(result.status_message);
               }else{
                    console.log('Success:', result);
                    toast.success('Rider created successfully!');
                    reset();
                    router.push('/')
               }
             
               
          } catch (error) {
               console.error('Error:', error);
               alert('Failed to create rider. Please try again.');
          } finally {
               setIsSubmitting(false);
          }
     };

     const formData = watch();

     return (
          <div className="min-h-screen bg-gray-50 p-6">
               <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-8">
                         <h1 className="text-3xl font-bold text-gray-800">Create Rider</h1>
                         <button
                              type="button"
                              onClick={() => setShowView(true)}
                              className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition-colors"
                         >
                              Preview Data
                         </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-sm">
                         {/* Personal Information */}
                         <div className="border-b border-gray-200 p-6">
                              <h2 className="text-lg font-semibold text-gray-700 mb-6 pb-2 border-b-2 border-yellow-500">
                                   Personal Information
                              </h2>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                   {/* Name */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                             {...register('name', { required: 'Name is required' })}
                                             type="text"
                                             placeholder="Enter rider name"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                        />
                                        {errors.name && (
                                             <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
                                        )}
                                   </div>

                                   {/* Personal Number */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Mobile Number <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                             {...register('personalNumber', { required: 'Personal number is required' })}
                                             type="text"
                                             placeholder="Enter your number"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                        />
                                        {errors.personalNumber && (
                                             <p className="mt-1 text-sm text-red-500">{errors.personalNumber.message}</p>
                                        )}
                                   </div>

                                   {/* Phone Number */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Phone Number <span className="text-red-500">*</span>
                                        </label>
                                        <div className="flex gap-2">
                                        <select
                                        value={companyPhoneCountryCode}
                                        onChange={(e) => setCompanyPhoneCountryCode(e.target.value)}
                                        className="w-24 px-2 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                                        >
                                        {countryCodes.map((c) => (
                                             <option key={c.code} value={c.code}>
                                             {c.flag} {c.code}
                                             </option>
                                        ))}
                                        </select>
                                        <input
                                             {...register('phone', { required: 'Phone number is required' })}
                                             type="tel"
                                             placeholder="Without Country Code Entry your phone number"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                        />
                                        {errors.phone && (
                                             <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>
                                        )}
                                   </div>
                                   </div>

                                   {/* Nationality */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Nationality
                                        </label>
                                        <select
                                             {...register('nationality')}
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none appearance-none bg-white"
                                        >
                                             <option value="">-- Select Nationality --</option>
                                             {countries.map((country, idx) => <option key={idx} value={country}>{country}</option>)}
                                   
                                        </select>
                                   </div>

                                   {/* Gender */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Gender <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                             {...register('gender', { required: 'Gender is required' })}
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none appearance-none bg-white"
                                        >
                                             <option value="">-- Select Gender --</option>
                                             <option value="1">Male</option>
                                             <option value="2">Female</option>
                                             <option value="3">Other</option>
                                        </select>
                                        {errors.gender && (
                                             <p className="mt-1 text-sm text-red-500">{errors.gender.message}</p>
                                        )}
                                   </div>

                                   {/* Spoken English Level (Language) */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Spoken English Level
                                        </label>
                                        <select
                                             {...register('language')}
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none appearance-none bg-white"
                                        >
                                             <option value="">-- Select Level --</option>
                                             <option value="beginner">Beginner</option>
                                             <option value="intermediate">Intermediate</option>
                                             <option value="advanced">Advanced</option>
                                             <option value="fluent">Fluent</option>
                                        </select>
                                   </div>

                                   {/* Date Joined */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Application Date  <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                             {...register('dateJoined', { required: 'Date joined is required' })}
                                             type="date"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                        />
                                        {errors.dateJoined && (
                                             <p className="mt-1 text-sm text-red-500">{errors.dateJoined.message}</p>
                                        )}
                                   </div>

                                   {/* Profile Photo URL */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Profile Photo URL
                                        </label>
                                        <input
                                             {...register('profileUrl')}
                                             type="file"
                                            
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                        />
                                   </div>
                              </div>
                         </div>

                         {/* Documents & Credentials */}
                         <div className="border-b border-gray-200 p-6">
                              <h2 className="text-lg font-semibold text-gray-700 mb-6 pb-2 border-b-2 border-yellow-500">
                                   Documents & Credentials
                              </h2>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                   {/* NID Number */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             NID Number <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                             {...register('nidNumber', { required: 'The NID number field is required.' })}
                                             type="text"
                                             placeholder="Enter NID number"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                        />
                                        {errors.nidNumber && (
                                             <p className="mt-1 text-sm text-red-500">{errors.nidNumber.message}</p>
                                        )}
                                   </div>

                                   {/* NID Expiry Date */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             NID Expiry Date <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                             {...register('nidExpiryDate', { required: 'NID expiry date is required' })}
                                             type="date"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                        />
                                        {errors.nidExpiryDate && (
                                             <p className="mt-1 text-sm text-red-500">{errors.nidExpiryDate.message}</p>
                                        )}
                                   </div>

                                   {/* License Expiry Date */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             License Expiry Date <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                             {...register('licenseExpiryDate', { required: 'License expiry date is required' })}
                                             type="date"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                        />
                                        {errors.licenseExpiryDate && (
                                             <p className="mt-1 text-sm text-red-500">{errors.licenseExpiryDate.message}</p>
                                        )}
                                   </div>

                                   {/* Supplier */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Supplier
                                        </label>
                                        <input
                                             {...register('supplier')}
                                             type="text"
                                             placeholder="Enter supplier name"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                        />
                                   </div>
                              </div>

                              {/* File Uploads */}
                              <h3 className="text-md font-semibold text-gray-700 mb-4 pb-2 border-b-2 border-yellow-500">
                                   File Uploads
                              </h3>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                   {/* NID Document */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             NID Document
                                        </label>
                                        <input
                                             {...register('nid')}
                                             type="file"
                                             accept="image/*,application/pdf"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                                        />
                                   </div>

                                   {/* Passport */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Passport
                                        </label>
                                        <input
                                             {...register('passport')}
                                             type="file"
                                             accept="image/*,application/pdf"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                                        />
                                   </div>

                                   {/* Driver's License */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Driving License
                                        </label>
                                        <input
                                             {...register('drivingLicense')}
                                             type="file"
                                             accept="image/*,application/pdf"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                                        />
                                   </div>

                                   {/* Work Permit */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Work Permit
                                        </label>
                                        <input
                                             {...register('workPermit')}
                                             type="file"
                                             accept="image/*,application/pdf"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                                        />
                                   </div>

                                   {/* Contract Document */}
                                   <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Contract Document
                                        </label>
                                        <input
                                             {...register('contactedDocument')}
                                             type="file"
                                             accept="image/*,application/pdf"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                                        />
                                   </div>
                              </div>
                         </div>

                         {/* Vehicle & Fees */}
                         <div className="p-6">
                              <h2 className="text-lg font-semibold text-gray-700 mb-6 pb-2 border-b-2 border-yellow-500">
                                   Vehicle & Fees
                              </h2>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                   {/* Vehicle Type */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Vehicle Type <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                             {...register('vehicleType', { required: 'Vehicle type is required' })}
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none appearance-none bg-white"
                                        >
                                             <option value="">-- Select Vehicle Type --</option>
                                             <option value="motorcycle">Motorcycle</option>
                                             <option value="scooter">Scooter</option>
                                             <option value="bicycle">Bicycle</option>
                                             <option value="car">Car</option>
                                        </select>
                                        {errors.vehicleType && (
                                             <p className="mt-1 text-sm text-red-500">{errors.vehicleType.message}</p>
                                        )}
                                   </div>

                                   {/* Vehicle Registration Number */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Vehicle Registration Number <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                             {...register('vehicleRegNumber', { required: 'Vehicle registration number is required' })}
                                             type="text"
                                             placeholder="DHK-MA-1234"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                        />
                                        {errors.vehicleRegNumber && (
                                             <p className="mt-1 text-sm text-red-500">{errors.vehicleRegNumber.message}</p>
                                        )}
                                   </div>

                                   {/* Vehicle Card */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             Vehicle Card
                                        </label>
                                        <input
                                             {...register('vehicleCard')}
                                             type="file"
                                             accept="image/*,application/pdf"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                                        />
                                   </div>

                                   {/* Secondment Number */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             work permit Number
                                        </label>
                                        <input
                                             {...register('secondmentNumber')}
                                             type="text"
                                             placeholder="Enter secondment number"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                        />
                                   </div>

                                   {/* Secondment Expiry Date */}
                                   <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                             work permit Expiry Date
                                        </label>
                                        <input
                                             {...register('secondmentExpiryDate')}
                                             type="date"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                        />
                                   </div>

                                   {/* password */}
                                   {/* <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Password <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                             {...register('password', { 
                                                  required: 'password is required',
                                                  min: { value: 8, message: 'password must be min 8 digit' }
                                             })}
                                             type="text"
                                             step="8"
                                             placeholder="password"
                                             className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                        />
                                        {errors.password && (
                                             <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
                                        )}
                                   </div> */}
                              </div>
                         </div>

                         {/* Submit Button */}
                         <div className="bg-gray-50 px-6 py-4 rounded-b-lg flex gap-4">
                              <button
                                   type="submit"
                                   disabled={isSubmitting}
                                   className="px-8 py-3 bg-yellow-600 text-white font-semibold rounded-md hover:bg-yellow-700 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                   {isSubmitting ? 'Creating...' : 'Apply'}
                              </button>
                              <button
                                   type="button"
                                   onClick={() => reset()}
                                   className="px-8 py-3 bg-gray-200 text-gray-700 font-semibold rounded-md hover:bg-gray-300 transition-colors"
                              >
                                   Reset Form
                              </button>
                         </div>
                    </form>

                    {/* View Modal */}
                    {showView && (
                         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                              <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6">
                                   <div className="flex justify-between items-center mb-4">
                                        <h2 className="text-2xl font-bold text-gray-800">Form Data Preview</h2>
                                        <button
                                             type="button"
                                             onClick={() => setShowView(false)}
                                             className="text-gray-500 hover:text-gray-700"
                                        >
                                             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                             </svg>
                                        </button>
                                   </div>
                                   <pre className="bg-gray-100 p-4 rounded-md overflow-x-auto text-sm">
                                        {JSON.stringify(formData, null, 2)}
                                   </pre>
                              </div>
                         </div>
                    )}
               </div>
          </div>
     );
}