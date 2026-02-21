'use client';
import { storeSeller } from '@/store/slices/homeSlice';
import { AppDispatch, RootState } from '@/store/store';
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FaUser, FaBuilding, FaPhone, FaMapMarkerAlt, FaEnvelope, FaImage, FaUpload, FaMapPin, FaCrosshairs, FaStore, FaCheckCircle } from 'react-icons/fa';
import { MdPassword } from 'react-icons/md';
import { useDispatch, useSelector } from 'react-redux';

// Country codes data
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

export default function SellerRegistrationForm() {

  const dispatch = useDispatch<AppDispatch>();
  const [logoPreview, setLogoPreview] = useState('');
  const [bannerPreview, setBannerPreview] = useState('');
  const [logoFile, setLogoFile] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);
  const [phoneCountryCode, setPhoneCountryCode] = useState('+971');
  const [companyPhoneCountryCode, setCompanyPhoneCountryCode] = useState('+971');
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const {loadingStates,error,status_code} = useSelector((state: RootState) => state.data);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      address: "Dubai, United Arab Emirates"
    }
  });

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setLogoPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBannerFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setBannerPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data) => {
    const formData = new FormData();
    
    // Append text fields
    const countryObj = countryCodes.find((c) => c.code === phoneCountryCode);
    formData.append('name', data.name);
    formData.append('company_name', data.company_name);
    formData.append('phone', data.phone);
    if (data.company_phone) {
      formData.append('company_phone', companyPhoneCountryCode + data.company_phone);
    }
    formData.append('password', data.password);
    formData.append('confirm_password', data.confirm_password);
    formData.append('email', data.email);
    formData.append('address', data.address);
    formData.append('country_code', countryObj?.country_code ?? '');
    formData.append('code', phoneCountryCode);
    formData.append('longitude', data.longitude);
    formData.append('type', 2);

    // Append files
    if (logoFile) {
      formData.append('logo', logoFile, logoFile.name);
    }
    if (bannerFile) {
      formData.append('banner', bannerFile, bannerFile.name);
    }

    // // Log FormData contents
    // for (let [key, value] of formData.entries()) {
    //   console.log(key, value);
    // }

    // Simulate API call
    try {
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
           toast.success('Seller created successfully!');
           router.push('/');
      }
      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 3000);
    } catch (error) {
      console.error('Submission error:', error);
    }
  };

  useEffect(() => {
    console.log(status_code,'status_code');
    
   if(loadingStates.createSeller && status_code == 100){
    toast.success('Seller created successfully');
    router.push('/');
   }
   if(error){
    toast.error(error);
   }
  }, [loadingStates,error,status_code]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl mb-4 shadow-lg">
            <FaStore className="text-white text-3xl" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-600 to-yellow-600 bg-clip-text text-transparent mb-3">
            Register Your Vendor
          </h1>
          <p className="text-xl text-gray-600">Join our marketplace and grow your business</p>
        </div>

        {/* Success Message */}
        {submitSuccess && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded-lg shadow-md animate-fade-in">
            <div className="flex items-center">
              <FaCheckCircle className="text-green-500 text-2xl mr-3" />
              <div>
                <p className="font-semibold text-green-800">Registration Successful!</p>
                <p className="text-green-700 text-sm">Your seller has been registered successfully.</p>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          <form onSubmit={handleSubmit(onSubmit)} className="p-8 lg:p-12">
            <div className="grid  gap-10">
              {/* Left Column */}
              <div className="space-y-6">
                {/* Seller Name */}
                <div className="group">
                  <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                    <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center mr-2">
                      <FaUser className="text-pink-600" />
                    </div>
                    Seller Name *
                  </label>
                  <input
                    type="text"
                    {...register('name', { required: 'Seller name is required' })}
                    className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all duration-200 hover:border-gray-300"
                    placeholder="Enter your seller name"
                  />
                  {errors.name && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <span className="mr-1">⚠️</span> {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Company Name */}
                <div className="group">
                  <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-2">
                      <FaBuilding className="text-purple-600" />
                    </div>
                    Company / Shop Name *
                  </label>
                  <input
                    type="text"
                    {...register('company_name', { required: 'Company name is required' })}
                    className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all duration-200 hover:border-gray-300"
                    placeholder="Enter company name"
                  />
                  {errors.company_name && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <span className="mr-1">⚠️</span> {errors.company_name.message}
                    </p>
                  )}
                </div>

                {/* Phone Numbers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-2">
                        <FaPhone className="text-blue-600" />
                      </div>
                      Phone *
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={phoneCountryCode}
                        onChange={(e) => setPhoneCountryCode(e.target.value)}
                        className="w-24 px-2 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                      >
                        {countryCodes.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.flag} {c.code}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        {...register('phone', { 
                          required: 'Phone is required',
                          pattern: { value: /^[0-9]{7,15}$/, message: 'Invalid phone' }
                        })}
                        className="flex-1 px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                        placeholder="123456789"
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-2 text-sm text-red-600 flex items-center">
                        <span className="mr-1">⚠️</span> {errors.phone.message}
                      </p>
                    )}
                  </div>
                  {/* <div>
                    <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-2">
                        <FaPhone className="text-blue-600" />
                      </div>
                      Company Phone
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={companyPhoneCountryCode}
                        onChange={(e) => setCompanyPhoneCountryCode(e.target.value)}
                        className="w-24 px-2 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                      >
                        {countryCodes.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.flag} {c.code}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        {...register('phone', {
                          pattern: { value: /^[0-9]{7,15}$/, message: 'Invalid phone' }
                        })}
                        className="flex-1 px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                        placeholder="123456789"
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-2 text-sm text-red-600">{errors.phone.message}</p>
                    )}
                  </div> */}

                  {/* <div>
                    <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-2">
                        <MdPassword className="text-blue-600" />
                      </div>
                      Password
                    </label>
                    <div className="flex gap-2">
                    
                      <input
                        type="password"
                        {...register('password', {
                         pattern: { 
                           value: /^[0-9]{8}$/, 
                           message: 'Password must be exactly 8 digits' 
                         }
                       })}
                        className="flex-1 px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                        placeholder="password"
                      />
                    </div>
                    {errors.password && (
                      <p className="mt-2 text-sm text-red-600">{errors.password.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-2">
                        <MdPassword className="text-blue-600" />
                      </div>
                      Password
                    </label>
                    <div className="flex gap-2">
                    
                      <input
                        type="password"
                        {...register('confirm_password', {
                         pattern: { 
                           value: /^[0-9]{8}$/, 
                           message: 'confirmation password must be exactly 8 digits' 
                         }
                       })}
                        className="flex-1 px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                        placeholder="confirmation password"
                      />
                    </div>
                    {errors.confirm_password && (
                      <p className="mt-2 text-sm text-red-600">{errors.confirm_password.message}</p>
                    )}
                  </div> */}
                </div>
                

                {/* Email */}
                <div>
                  <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-2">
                      <FaEnvelope className="text-green-600" />
                    </div>
                    Email *
                  </label>
                  <input
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
                    })}
                    className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <span className="mr-1">⚠️</span> {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Address */}
                <div>
                  <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mr-2">
                      <FaMapMarkerAlt className="text-orange-600" />
                    </div>
                    Address *
                  </label>
                  <textarea
                    {...register('address', { required: 'Address is required' })}
                    className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 resize-none"
                    placeholder="Seller address"
                    // value={selectedLocation?.address || ''}
                    // readOnly
                    rows={3}
                  />
                  {errors.address && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <span className="mr-1">⚠️</span> {errors.address.message}
                    </p>
                  )}
                </div>

                {/* File Uploads */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
                  <div>
                    <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                      <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center mr-2">
                        <FaImage className="text-indigo-600" />
                      </div>
                      Seller Logo *
                    </label>
                    <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-pink-400 transition-all cursor-pointer group">
                      <input
                        type="file"
                        onChange={handleLogoChange}
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      {logoPreview ? (
                        <img src={logoPreview} alt="Logo" className="mx-auto h-24 w-24 object-cover rounded-lg shadow-md" />
                      ) : (
                        <div>
                          <FaUpload className="mx-auto h-10 w-10 text-gray-400 group-hover:text-pink-500 transition-colors mb-2" />
                          <p className="text-sm text-gray-600">Click to upload logo</p>
                          <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</p>
                        </div>
                      )}
                    </div>
                  </div>

              
                  <div>
                    <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                      <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center mr-2">
                        <FaImage className="text-indigo-600" />
                      </div>
                      Seller Banner *
                    </label>
                    <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-pink-400 transition-all cursor-pointer group">
                      <input
                        type="file"
                        onChange={handleBannerChange}
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      {bannerPreview ? (
                        <img src={bannerPreview} alt="Banner" className="mx-auto h-24 w-full object-cover rounded-lg shadow-md" />
                      ) : (
                        <div>
                          <FaUpload className="mx-auto h-10 w-10 text-gray-400 group-hover:text-pink-500 transition-colors mb-2" />
                          <p className="text-sm text-gray-600">Click to upload banner</p>
                          <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

     
             
            </div>

            {/* Submit Button */}
            <div className="mt-10 pt-8 border-t-2 border-gray-100">
                              <button
                                   type="submit"
                                   disabled={submitSuccess}
                                   className="px-8 py-3 bg-yellow-600 text-white font-semibold rounded-md hover:bg-yellow-700 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                   {submitSuccess ? 'Creating...' : 'Apply'}
                              </button>
              <p className="text-center text-sm text-gray-500 mt-4">
                By registering, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </form>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center">
          <p className="text-gray-600">
            Need help? <a href="#" className="text-yellow-600 font-semibold hover:underline">Contact Support</a>
          </p>
        </div>
      </div>
    </div>
  );
}