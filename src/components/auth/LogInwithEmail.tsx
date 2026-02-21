/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/ban-ts-comment */
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { IoCallOutline, IoSearch, IoClose } from "react-icons/io5";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "@/store/slices/authSlice";
import { RootState, AppDispatch } from "@/store/store";
import { toast } from 'react-hot-toast';
import { useAuth } from "@/context/AuthContext";
import { useWebsiteSetting } from "@/context/WebsiteSettingContext";
import Image from "next/image";
import { fetchWebsiteSetting } from "@/store/slices/websiteSlice";

// Country interface
interface Country {
     id: number;
     name: string;
     phone_code: string;
     flag: string;
     countryCode?: string; // We'll extract this from flag URL
}

// Enhanced country interface with validation
interface EnhancedCountry extends Country {
     pattern?: RegExp;
     example?: string;
     length?: number;
}

// Base URL for flag images
const FLAG_BASE_URL = "https://backend.mustaqbalzamzam.com/api";

// Helper function to get complete flag URL
// Helper function to get complete flag URL
const getCompleteFlagUrl = (flagUrl: string): string => {
     // If it's already a complete URL, return as is
     if (flagUrl.startsWith('http')) {
          return flagUrl;
     }

     // If flag path starts with build/images, construct the full URL
     const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'https://backend.mustaqbalzamzam.com/api';

     // Handle both cases: with or without leading slash
     if (flagUrl.startsWith('/')) {
          return `${apiBaseUrl}${flagUrl}`;
     } else if (flagUrl.startsWith('build/')) {
          return `${apiBaseUrl}/${flagUrl}`;
     } else {
          return `${apiBaseUrl}/build/images/flags/${flagUrl}`;
     }
};



const extractCountryCode = (flagUrl: string): string => {
  
     const match1 = flagUrl.match(/flags\/([A-Z]{2})\./i);
     if (match1 && match1[1]) return match1[1].toUpperCase();

 
     const match2 = flagUrl.match(/\/([A-Z]{2})\.(png|jpg|jpeg|svg)$/i);
     if (match2 && match2[1]) return match2[1].toUpperCase();

 
     const match3 = flagUrl.match(/\/([A-Z]{2})\//i);
     if (match3 && match3[1]) return match3[1].toUpperCase();

    
     return 'US';
};

// Helper function to generate validation patterns based on country
const getCountryValidation = (countryCode: string, phoneCode: string) => {
     const patterns: Record<string, {
          pattern: RegExp;
          example: string;
          length: number;
     }> = {
          'AE': { // UAE
               pattern: /^(?:\+971|0)?(?:50|51|52|53|54|55|56|57|58|59)\d{7}$/,
               example: "501234567",
               length: 9
          },
          'BD': { // Bangladesh
               pattern: /^(?:\+880|0)?1[3-9]\d{8}$/,
               example: "1712345678",
               length: 10
          },
          'QA': { // Qatar
               pattern: /^(?:\+974|0)?(?:3[0-9]|5[0-9]|6[0-9]|7[0-9])\d{6}$/,
               example: "33123456",
               length: 8
          },
          'US': { // USA
               pattern: /^(?:\+1)?\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/,
               example: "2015550123",
               length: 10
          },
          'CA': { // Canada
               pattern: /^(?:\+1)?\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/,
               example: "2045550123",
               length: 10
          },
          'AU': { // Australia
               pattern: /^(?:\+61|0)?4\d{8}$/,
               example: "412345678",
               length: 9
          },
          'IN': { // India
               pattern: /^(?:\+91|0)?[6-9]\d{9}$/,
               example: "9876543210",
               length: 10
          },
          'GB': { // UK
               pattern: /^(?:\+44|0)?7\d{9}$/,
               example: "7123456789",
               length: 10
          },
          'SA': { // Saudi Arabia
               pattern: /^(?:\+966|0)?5\d{8}$/,
               example: "512345678",
               length: 9
          },
          'KW': { // Kuwait
               pattern: /^(?:\+965|0)?[569]\d{7}$/,
               example: "51234567",
               length: 8
          }
     };

     // Default pattern for unknown countries
     const defaultPattern = {
          pattern: /^[0-9]{8,15}$/, // Generic pattern
          example: "1234567890",
          length: 10
     };

     return patterns[countryCode] || defaultPattern;
};

// Helper function to validate phone number based on country
const validatePhoneNumber = (phone: string, country: EnhancedCountry) => {
     const validation = getCountryValidation(country.countryCode || 'US', country.phone_code);

     if (!validation) {
          return { isValid: false, message: "Invalid country configuration" };
     }

     // Clean the phone number (remove spaces, dashes, parentheses)
     let cleanedPhone = phone.replace(/[\s\-\(\)]/g, '');

     // Remove country code if present at the beginning
     const countryCodeDigits = country.phone_code.replace('+', '');
     if (cleanedPhone.startsWith(countryCodeDigits)) {
          cleanedPhone = cleanedPhone.substring(countryCodeDigits.length);
     }

     // Remove leading 0 if present
     if (cleanedPhone.startsWith('0')) {
          cleanedPhone = cleanedPhone.substring(1);
     }

     // Check if the cleaned phone matches the pattern
     const isValid = validation.pattern.test(cleanedPhone) || validation.pattern.test(phone);

     if (!isValid) {
          return {
               isValid: false,
               message: `Please enter a valid ${country.name} phone number (e.g., ${validation.example})`
          };
     }

     return { isValid: true, message: "" };
};

// Helper function to format phone number for display
const formatPhoneNumber = (phone: string, country: EnhancedCountry) => {
     let cleanedPhone = phone.replace(/\D/g, '');

     // Remove country code if present
     const countryCodeDigits = country.phone_code.replace('+', '');
     if (cleanedPhone.startsWith(countryCodeDigits)) {
          cleanedPhone = cleanedPhone.substring(countryCodeDigits.length);
     }

     // Remove leading 0 if present
     if (cleanedPhone.startsWith('0')) {
          cleanedPhone = cleanedPhone.substring(1);
     }

     return cleanedPhone;
};

const LoginModal = ({ onClose }: { onClose: () => void }) => {
     const { login } = useAuth();
     const { settings } = useWebsiteSetting();

     const loginForm = useForm();
     const registerForm = useForm();
     const forgotPasswordForm = useForm();
     const newPasswordForm = useForm();

     const dispatch = useDispatch<AppDispatch>();
     const { authresponse, error } = useSelector((state: RootState) => state.auth);

     const [currentModal, setCurrentModal] = useState<"login" | "register" | "forgot" | "otp" | "newPassword">("login");

     // Login modal states
     const [step, setStep] = useState("email"); // 'email', 'phone', 'otp'
     const [showPassword, setShowPassword] = useState(false);

     // Country states
     const [countries, setCountries] = useState<EnhancedCountry[]>([]);
     const [selectedCountry, setSelectedCountry] = useState<EnhancedCountry | null>(null);
     const [filteredCountries, setFilteredCountries] = useState<EnhancedCountry[]>([]);
     const [searchQuery, setSearchQuery] = useState("");
     const [isLoadingCountries, setIsLoadingCountries] = useState(true);

     const [phoneNumber, setPhoneNumber] = useState("");
     const [otp, setOtp] = useState("");
     const website_data = useSelector((state: RootState) => state.website_setting_zam_zam.website_data_zam_zam);

     // Dropdown states
     const [showCountryDropdown, setShowCountryDropdown] = useState(false);
     const [showRegisterCountryDropdown, setShowRegisterCountryDropdown] = useState(false);
     const countryDropdownRef = useRef<HTMLDivElement>(null);
     const registerCountryDropdownRef = useRef<HTMLDivElement>(null);

     // Fetch countries from API
     // Fetch countries from API
     const fetchCountries = useCallback(async () => {
          setIsLoadingCountries(true);
          try {
               const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/get_countries`);
               const result = await response.json();

               if (result.status_code === 100 && result.data) {
                    const enhancedCountries: EnhancedCountry[] = result.data.map((country: Country) => {
                         // Get complete flag URL
                         const completeFlagUrl = getCompleteFlagUrl(country.flag);
                         const countryCode = extractCountryCode(country.flag);
                         const validation = getCountryValidation(countryCode, country.phone_code);

                         return {
                              ...country,
                              flag: completeFlagUrl, // Use the complete URL
                              countryCode,
                              ...validation
                         };
                    });

                    setCountries(enhancedCountries);
                    setFilteredCountries(enhancedCountries);

                    // Set UAE as default country if available
                    const uaeCountry = enhancedCountries.find(c => c.countryCode === 'AE');
                    const defaultCountry = enhancedCountries.length > 0 ? enhancedCountries[0] : null;
                    setSelectedCountry(uaeCountry || defaultCountry);
               } else {
                    toast.error("Failed to load countries");
               }
          } catch (error) {
               console.error("Error fetching countries:", error);
               toast.error("Failed to load countries. Using default list.");

               // Fallback to default countries with correct URLs
               const fallbackCountries: EnhancedCountry[] = [
                    {
                         id: 4,
                         name: "Afghanistan",
                         phone_code: "+93",
                         flag: `${process.env.NEXT_PUBLIC_API_URL}/build/images/flags/AF.png`,
                         countryCode: "AF",
                         ...getCountryValidation('AF', '+93')
                    },
                    {
                         id: 784,
                         name: "United Arab Emirates",
                         phone_code: "+971",
                         flag: `${process.env.NEXT_PUBLIC_API_URL}/build/images/flags/AE.png`,
                         countryCode: "AE",
                         ...getCountryValidation('AE', '+971')
                    },
                    {
                         id: 50,
                         name: "Bangladesh",
                         phone_code: "+880",
                         flag: `${process.env.NEXT_PUBLIC_API_URL}/build/images/flags/BD.png`,
                         countryCode: "BD",
                         ...getCountryValidation('BD', '+880')
                    }
               ];

               setCountries(fallbackCountries);
               setFilteredCountries(fallbackCountries);
               setSelectedCountry(fallbackCountries[1]); // UAE as default
          } finally {
               setIsLoadingCountries(false);
          }
     }, []);

     useEffect(() => {
          if (!website_data) {
               dispatch(fetchWebsiteSetting());
          }
          fetchCountries();
     }, [dispatch, website_data, fetchCountries]);

     // Filter countries based on search query
     useEffect(() => {
          if (searchQuery.trim() === "") {
               setFilteredCountries(countries);
          } else {
               const filtered = countries.filter(country =>
                    country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    country.phone_code.includes(searchQuery) ||
                    country.countryCode?.toLowerCase().includes(searchQuery.toLowerCase())
               );
               setFilteredCountries(filtered);
          }
     }, [searchQuery, countries]);

     // Close dropdown when clicking outside
     useEffect(() => {
          const handleClickOutside = (event: MouseEvent) => {
               if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target as Node)) {
                    setShowCountryDropdown(false);
               }
               if (registerCountryDropdownRef.current && !registerCountryDropdownRef.current.contains(event.target as Node)) {
                    setShowRegisterCountryDropdown(false);
               }
          };

          document.addEventListener("mousedown", handleClickOutside);
          return () => {
               document.removeEventListener("mousedown", handleClickOutside);
          };
     }, []);

     // Registration modal states
     const [registerLoading, setRegisterLoading] = useState(false);

     // Forgot password modal states
     const [forgotPasswordLoading, setForgotPasswordLoading] = useState(false);

     // OTP modal states
     const [otpInputs, setOtpInputs] = useState(["", "", "", ""]);
     const [timeLeft, setTimeLeft] = useState(180); // 3 minutes in seconds
     const [canResendOtp, setCanResendOtp] = useState(false);
     const [otpLoading, setOtpLoading] = useState(false);
     const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

     // New password modal states
     const [newPasswordLoading, setNewPasswordLoading] = useState(false);

     // Shared states between modals
     const [userEmail, setUserEmail] = useState("");
     const [userOtp, setUserOtp] = useState("");

     // Initialize body scroll lock
     useEffect(() => {
          const scrollY = window.scrollY;
          document.body.style.position = 'fixed';
          document.body.style.top = `-${scrollY}px`;
          document.body.style.left = '0';
          document.body.style.right = '0';
          document.body.style.overflow = 'hidden';
          document.body.style.width = '100%';

          return () => {
               document.body.style.position = '';
               document.body.style.top = '';
               document.body.style.left = '';
               document.body.style.right = '';
               document.body.style.overflow = '';
               document.body.style.width = '';
               window.scrollTo(0, scrollY);
          };
     }, []);

     useEffect(() => {
          if (currentModal === "otp" && timeLeft > 0) {
               const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
               return () => clearTimeout(timer);
          } else if (currentModal === "otp" && timeLeft === 0) {
               setCanResendOtp(true);
          }
     }, [currentModal, timeLeft]);

     // Phone number input handler
     const handlePhoneInputChange = (value: string, form: any, fieldName: string = "phone") => {
          // Allow only digits
          let cleanedValue = value.replace(/\D/g, '');

          // Set the value in the form
          form.setValue(fieldName, cleanedValue);

          // Also update phoneNumber state if needed
          if (fieldName === "phone" && form === loginForm) {
               setPhoneNumber(cleanedValue);
          }

          return cleanedValue;
     };

     // Phone validation rules
     const getPhoneValidationRules = () => {
          if (!selectedCountry) {
               return {
                    required: "Phone number is required",
                    minLength: { value: 8, message: "Phone number must be at least 8 digits" },
                    maxLength: { value: 15, message: "Phone number is too long" }
               };
          }

          return {
               required: "Phone number is required",
               validate: (value: string) => {
                    const validation = validatePhoneNumber(value, selectedCountry);
                    if (!validation.isValid) {
                         return validation.message;
                    }
                    return true;
               },
               minLength: {
                    value: selectedCountry.length || 8,
                    message: `Phone number must be at least ${selectedCountry.length || 8} digits`
               },
               maxLength: {
                    value: 15,
                    message: "Phone number is too long"
               }
          };
     };

     // Handle country selection
     // Handle country selection
     const handleCountrySelect = (country: EnhancedCountry) => {
          // Create a new object with all properties
          const countryCopy = {
               ...country,
               flag: country.flag, // Ensure flag URL is fresh
               countryCode: country.countryCode
          };

          setSelectedCountry(countryCopy);
          setShowCountryDropdown(false);
          setShowRegisterCountryDropdown(false);
          setSearchQuery("");
          loginForm.clearErrors("phone");
          registerForm.clearErrors("phone");

          // Force a small re-render delay if needed
          setTimeout(() => {
               // This ensures React updates the UI
          }, 0);
     };

     // Clear search
     const clearSearch = () => {
          setSearchQuery("");
     };

     // Universal error handling function
     const handleLoginError = (errorResponse: any) => {
          const statusCode = errorResponse?.status_code;
          const errorMsg = errorResponse?.error || errorResponse?.msg;

          switch (statusCode) {
               case 401:
                    return "Incorrect email or password";
               case 403:
                    return "Access denied. Invalid credentials";
               case 404:
                    return step === "phone" ? "Phone number not found" : "Account not found";
               case 422:
                    return "Invalid input data";
               case 423:
                    return "Account is temporarily locked";
               case 429:
                    return "Too many attempts. Please try again later";
               case 434:
                    return "OTP verification required";
               case 100:
                    return "OTP sent successfully";
               default:
                    return errorMsg || "Login failed. Please try again.";
          }
     };

     const onSubmit: SubmitHandler<FieldValues> = async (data) => {
          try {
               // Format phone number before sending
               let formattedPhone = data.phone || "";

               // If phone login, validate phone number
               if (step === "phone" && selectedCountry) {
                    const validation = validatePhoneNumber(data.phone, selectedCountry);
                    if (!validation.isValid) {
                         toast.error(validation.message);
                         return;
                    }

                    // Format phone for API
                    formattedPhone = formatPhoneNumber(data.phone, selectedCountry);
                    setPhoneNumber(formattedPhone);
               }

               const response = dispatch(loginUser({
                    email: data.email,
                    password: data.password,
                    phone: step === "phone" ? formattedPhone : null,
                    ...(!data.email && selectedCountry && {
                         code: selectedCountry.phone_code,
                         country_code: selectedCountry.countryCode
                    }),
                    otp: null
               }));

               response.then((res) => {
                    if (res.payload) {
                         // Phone login - OTP required
                         if (step === "phone") {
                              if (res.payload?.status_code == 100 || res.payload?.status_code == 434) {
                                   setStep("otp");
                                   toast.success("OTP sent to your phone number");
                              } else {
                                   const errorMessage = handleLoginError(res.payload);
                                   if (res.payload?.status_code !== 100) {
                                        toast.error(errorMessage);
                                   }
                              }
                              return;
                         }

                         // Successful login - has access token
                         //@ts-ignore
                         if (res?.payload?.access_token) {
                              //@ts-ignore
                              login(res?.payload?.access_token, res?.payload?.user);
                              toast.success("Login successful");
                              onClose();
                              return;
                         }

                         // Handle ALL error cases for email/password login
                         // @ts-ignore
                         if (res.payload?.error || res.payload?.msg) {
                              const errorMessage = handleLoginError(res.payload);
                              toast.error(errorMessage);
                         }
                    }
               }).catch((err) => {
                    toast.error(err.message || "Network error. Please try again.");
               });
          } catch (err) {
               toast.error("Login failed. Please try again.");
          }
     };

     // OTP -> login
     const handleOtpSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          try {
               const response = await dispatch(loginUser({
                    email: null,
                    password: null,
                    phone: phoneNumber,
                    otp: otp,
                    code: selectedCountry?.phone_code,
                    country_code: selectedCountry?.countryCode,
               })).unwrap();

               //@ts-ignore
               if (response?.access_token) {
                    //@ts-ignore
                    login(response.access_token, response.user);
                    toast.success("Login successful");
                    onClose();
               } else {
                    const errorMessage = handleLoginError(response);
                    toast.error(errorMessage);
               }
          } catch (err: any) {
               const errorMessage = handleLoginError(err.payload || err);
               toast.error(errorMessage);
          }
     };

     // Registration
     const handleRegisterSubmit: SubmitHandler<FieldValues> = async (data) => {
          setRegisterLoading(true);
          try {
               if (!selectedCountry) {
                    toast.error("Please select a country");
                    setRegisterLoading(false);
                    return;
               }

               // Validate phone number before registration
               const phoneValidation = validatePhoneNumber(data.phone, selectedCountry);
               if (!phoneValidation.isValid) {
                    toast.error(phoneValidation.message);
                    setRegisterLoading(false);
                    return;
               }

               // Format phone number for API
               const formattedPhone = formatPhoneNumber(data.phone, selectedCountry);

               const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/customer/store`, {
                    method: 'POST',
                    headers: {
                         'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                         name: data.name,
                         email: data.email,
                         gender: data.gender,
                         phone: formattedPhone,
                         address: data.address,
                         password: data.password,
                         confirm_password: data.confirm_password,
                         country_code: selectedCountry?.countryCode,
                         code: selectedCountry?.phone_code,
                    }),
               });
               const result = await response.json();

               if (result.status_code == 100) {
                    toast.success("Registration successful! Please login.");
                    registerForm.reset();
                    login(result.access_token, result.user);
                    onClose();
               } else {
                    // Handle registration errors
                    const errorMsg = result.msg || result.error || result.status_message || "Registration failed";

                    // Specific error handling for registration
                    if (result.status_code === 422) {
                         if (result.errors?.email?.[0]) {
                              toast.error(`Email: ${result.errors.email[0]}`);
                         } else if (result.errors?.phone?.[0]) {
                              toast.error(`Phone: ${result.errors.phone[0]}`);
                         } else if (result.errors?.password?.[0]) {
                              toast.error(`Password: ${result.errors.password[0]}`);
                         } else {
                              toast.error(errorMsg);
                         }
                    } else {
                         toast.error(errorMsg);
                    }
               }
          } catch (error) {
               toast.error("Registration failed. Please try again.");
          } finally {
               setRegisterLoading(false);
          }
     };

     // Forgot password
     const handleForgotPasswordSubmit: SubmitHandler<FieldValues> = async (data) => {
          setForgotPasswordLoading(true);
          try {
               const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/customer/forget/pass`, {
                    method: 'POST',
                    headers: {
                         'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                         email: data.email
                    }),
               });
               const result = await response.json();

               if (result.status_code == 100) {
                    setUserEmail(data.email);
                    toast.success("OTP sent to your email!");
                    setCurrentModal("otp");
               } else {
                    const errorMsg = result.msg || result.error || "Failed to send OTP";

                    if (result.status_code === 404) {
                         toast.error("Email not found. Please check your email address.");
                    } else if (result.status_code === 429) {
                         toast.error("Too many attempts. Please try again later.");
                    } else {
                         toast.error(errorMsg);
                    }
               }
          } catch (error) {
               toast.error("Failed to send OTP. Please try again.");
          } finally {
               setForgotPasswordLoading(false);
          }
     };

     // Handle OTP input changes for forgot password
     const handleOtpInputChange = (value: string, index: number) => {
          if (!/^\d?$/.test(value)) return;

          const newOtpInputs = [...otpInputs];
          newOtpInputs[index] = value;
          setOtpInputs(newOtpInputs);

          if (value && index < 3) {
               otpInputRefs.current[index + 1]?.focus();
          }
     };

     // Handle OTP verification for forgot password
     const handleForgotPasswordOtpSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          const otpString = otpInputs.join("");

          if (otpString.length !== 4) {
               toast.error("Please enter complete OTP");
               return;
          }

          setOtpLoading(true);
          try {
               const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/customer/forget/pass`, {
                    method: 'POST',
                    headers: {
                         'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                         email: userEmail,
                         otp: otpString
                    }),
               });
               const result = await response.json();

               if (result.status_code == 100) {
                    setUserOtp(otpString);
                    toast.success("OTP verified successfully!");
                    setCurrentModal("newPassword");
               } else {
                    const errorMsg = result.msg || result.error || "Invalid OTP";

                    if (result.status_code === 401) {
                         toast.error("Invalid OTP. Please try again.");
                    } else if (result.status_code === 404) {
                         toast.error("OTP expired. Please request a new one.");
                    } else {
                         toast.error(errorMsg);
                    }
               }
          } catch (error) {
               toast.error("Invalid OTP. Please try again.");
          } finally {
               setOtpLoading(false);
          }
     };

     // Handle new password submission
     const handleNewPasswordSubmit: SubmitHandler<FieldValues> = async (data) => {
          setNewPasswordLoading(true);
          try {
               const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/customer/reset/password`, {
                    method: 'POST',
                    headers: {
                         'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                         email: userEmail,
                         otp: userOtp,
                         password: data.password,
                         password_confirmation: data.confirmPassword
                    }),
               });
               const result = await response.json();

               if (result.status_code == 100) {
                    toast.success("Password reset successfully!");
                    newPasswordForm.reset();
                    setStep("email");
                    setCurrentModal("login");
               } else {
                    const errorMsg = result.msg || result.error || 'Failed to reset password';

                    if (result.status_code === 401) {
                         toast.error("OTP expired. Please request a new one.");
                    } else if (result.status_code === 422) {
                         if (result.errors?.password?.[0]) {
                              toast.error(`Password: ${result.errors.password[0]}`);
                         } else {
                              toast.error("Invalid password. Please check requirements.");
                         }
                    } else {
                         toast.error(errorMsg);
                    }
               }
          } catch (error) {
               toast.error("Password reset failed. Please try again.");
          } finally {
               setNewPasswordLoading(false);
          }
     };

     const handleResendOtp = async () => {
          try {
               const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/customer/resend-otp`, {
                    method: 'POST',
                    headers: {
                         'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                         email: userEmail,
                    }),
               });

               const result = await response.json();

               if (result.status_code == 100) {
                    setTimeLeft(180);
                    setCanResendOtp(false);
                    setOtpInputs(["", "", "", ""]);
                    otpInputRefs.current[0]?.focus();
                    toast.success("OTP resent successfully!");
               } else {
                    const errorMsg = result.msg || result.error || "Failed to resend OTP";
                    toast.error(errorMsg);
               }
          } catch (error) {
               toast.error("Failed to resend OTP. Please try again.");
          }
     };

     // Format time for OTP countdown display
     const formatTime = (seconds: number) => {
          const mins = Math.floor(seconds / 60);
          const secs = seconds % 60;
          return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
     };

     // Handle key events for OTP inputs
     const handleOtpKeyDown = (e: React.KeyboardEvent, index: number) => {
          if (e.key === "Backspace" && !otpInputs[index] && index > 0) {
               otpInputRefs.current[index - 1]?.focus();
          }
     };

     // Reset all states when closing modals
     const handleCloseAll = () => {
          loginForm.reset();
          registerForm.reset();
          forgotPasswordForm.reset();
          newPasswordForm.reset();
          setCurrentModal("login");
          setStep("email");
          setShowPassword(false);
          setPhoneNumber("");
          setOtp("");
          setOtpInputs(["", "", "", ""]);
          setUserEmail("");
          setUserOtp("");
          onClose();
     };

     // Navigation functions
     const handleRegisterToLogin = () => {
          registerForm.reset();
          setStep("email");
          setShowPassword(false);
          setCurrentModal("login");
     };

     const handleForgotToLogin = () => {
          forgotPasswordForm.reset();
          setStep("email");
          setShowPassword(false);
          setCurrentModal("login");
     };

     const handleLoginToRegister = () => {
          loginForm.reset();
          setShowPassword(false);
          setCurrentModal("register");
     };

     const handleLoginToForgot = () => {
          loginForm.reset();
          setShowPassword(false);
          setCurrentModal("forgot");
     };

     const handleOtpToForgot = () => {
          setOtpInputs(["", "", "", ""]);
          setCurrentModal("forgot");
     };

     const handleNewPasswordToOtp = () => {
          newPasswordForm.reset();
          setShowPassword(false);
          setCurrentModal("otp");
     };

     // Base modal container styles
     const modalContainerClass = "fixed inset-0 z-50  flex items-start md:items-center  justify-center bg-black/50 p-2 sm:p-4 overflow-y-auto";
     const modalContentClass = "bg-white rounded-lg shadow-lg w-full max-w-[95vw]  sm:max-w-md mx-auto my-4 sm:my-8 relative";

     const logoUrl = website_data?.logo
          ? `${process.env.NEXT_PUBLIC_IMAGE_PATH}/${website_data.logo}`
          : '/';


  
     // Country Selector Component
     const renderCountrySelector = (
          isOpen: boolean,
          setIsOpen: (open: boolean) => void,
          dropdownRef: React.RefObject<HTMLDivElement>,
          form: any,
          fieldName: string = "phone"
     ) => {
          return (
               <div className="relative" ref={dropdownRef}>
                    <div className="flex border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-yellow-500">
                         <button
                              type="button"
                              className="flex items-center justify-between bg-gray-50 min-w-[140px] px-3 py-3 text-sm border-r border-gray-300 focus:outline-none hover:bg-gray-100 transition-colors"
                              onClick={() => setIsOpen(!isOpen)}
                         >
                              <div className="flex items-center gap-2">
                                   {selectedCountry?.flag && (
                                        <div className="w-6 h-4 flex-shrink-0 relative">
                                             <img
                                                  src={selectedCountry.flag}
                                                  alt={`${selectedCountry.name} flag`}
                                                  className="w-full h-full object-cover rounded-sm"
                                                  loading="eager"
                                                  key={selectedCountry.id}
                                                  onError={(e) => {
                                                       // Fallback to flagcdn if our image fails
                                                       const countryCode = selectedCountry.countryCode?.toLowerCase() || 'us';
                                                       e.currentTarget.src = `https://flagcdn.com/w40/${countryCode}.png`;
                                                  }}
                                             />
                                        </div>
                                   )}
                                   <span className="text-gray-700 font-medium">{selectedCountry?.phone_code}</span>
                              </div>
                              <span className="text-gray-500 ml-2">
                                   {isOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
                              </span>
                         </button>

                         <input
                              type="tel"
                              {...form.register(fieldName, getPhoneValidationRules())}
                              placeholder={selectedCountry?.example ? `e.g. ${selectedCountry.example}` : "Enter phone number"}
                              className="w-full p-3 outline-none text-sm sm:text-base"
                              onChange={(e) => handlePhoneInputChange(e.target.value, form, fieldName)}
                         />
                    </div>

                    {/* Enhanced Dropdown */}
                    {isOpen && (
                         <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg shadow-xl z-50 mt-1 max-h-80 overflow-hidden flex flex-col">
                              {/* Search Bar */}
                              <div className="p-3 border-b border-gray-200 bg-gray-50">
                                   <div className="relative">
                                        <IoSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                        <input
                                             type="text"
                                             placeholder="Search country..."
                                             value={searchQuery}
                                             onChange={(e) => setSearchQuery(e.target.value)}
                                             className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                                        />
                                        {searchQuery && (
                                             <button
                                                  onClick={clearSearch}
                                                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                             >
                                                  <IoClose size={18} />
                                             </button>
                                        )}
                                   </div>
                              </div>

                              {/* Loading State */}
                              {isLoadingCountries ? (
                                   <div className="flex items-center justify-center p-6">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-600"></div>
                                   </div>
                              ) : (
                                   <>
                                        {/* Country List */}
                                        <div className="overflow-y-auto flex-1 max-h-60">
                                             {filteredCountries.length === 0 ? (
                                                  <div className="p-4 text-center text-gray-500">
                                                       No countries found
                                                  </div>
                                             ) : (
                                                  filteredCountries.map((country) => (
                                                       <button
                                                            key={country.id}
                                                            type="button"
                                                            className={`flex items-center w-full px-4 py-3 text-sm hover:bg-gray-50 text-left border-b border-gray-100 last:border-b-0 ${selectedCountry?.id === country.id ? 'bg-yellow-50' : ''
                                                                 }`}
                                                            onClick={() => handleCountrySelect(country)}
                                                       >
                                                            <div className="flex items-center gap-3 w-full">
                                                                 <div className="w-8 h-6 flex-shrink-0 relative">
                                                                      <img
                                                                           src={country.flag}
                                                                           alt={`${country.name} flag`}
                                                                           className="w-full h-full object-cover rounded-sm"
                                                                           loading="lazy"
                                                                           key={country.id}
                                                                           onError={(e) => {
                                                                                // Fallback to flagcdn if image fails
                                                                                const countryCode = country.countryCode?.toLowerCase() || 'us';
                                                                                e.currentTarget.src = `https://flagcdn.com/w40/${countryCode}.png`;
                                                                           }}
                                                                      />
                                                                 </div>
                                                                 <div className="flex-1 min-w-0">
                                                                      <div className="flex justify-between items-center">
                                                                           <span className="font-medium text-gray-800 truncate">
                                                                                {country.name}
                                                                           </span>
                                                                           <span className="text-gray-600 font-medium ml-2">
                                                                                {country.phone_code}
                                                                           </span>
                                                                      </div>
                                                                      <div className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                                                                           <span className="bg-gray-100 px-2 py-0.5 rounded">
                                                                                {country.countryCode}
                                                                           </span>
                                                                           {country.example && (
                                                                                <span className="truncate">Example: {country.example}</span>
                                                                           )}
                                                                      </div>
                                                                 </div>
                                                            </div>
                                                       </button>
                                                  ))
                                             )}
                                        </div>

                                        {/* Country Count */}
                                        <div className="px-4 py-2 border-t border-gray-200 bg-gray-50 text-xs text-gray-500">
                                             {filteredCountries.length} of {countries.length} countries
                                        </div>
                                   </>
                              )}
                         </div>
                    )}
               </div>
          );
     };

     // Main Login Modal Component
     const renderLoginModal = () => (
          <div className={modalContainerClass}>
               <div
                    className={modalContentClass}
                    onClick={(e) => e.stopPropagation()}
               >
                    <button
                         className="absolute top-3 right-4 text-gray-600 hover:text-gray-800 text-xl z-10"
                         onClick={handleCloseAll}
                    >
                         ✖
                    </button>

                    <div className="p-4 sm:p-6">
                         <center>
                              <div>
                                   <Image
                                        alt="Zam_Zam"
                                        height={90}
                                        width={80}
                                        src={logoUrl}
                                        className=""
                                        priority // Add priority for logo
                                   />
                                   <h1 className="text-[13px] md:text-[14px] uppercase text-yellow-600 font-extrabold">
                                        {settings?.title || "MustaqBal Zamzam"}
                                   </h1>
                              </div>
                         </center>

                         <div className="w-full max-w-[400px] mx-auto">
                              {step === "email" && (
                                   <form onSubmit={loginForm.handleSubmit(onSubmit)} className="space-y-4 mt-4">
                                        <div>
                                             <label className="block text-gray-700 text-sm font-medium mb-1">Email</label>
                                             <input
                                                  type="email"
                                                  {...loginForm.register("email", {
                                                       required: "Email is required",
                                                       pattern: {
                                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                            message: "Invalid email address"
                                                       }
                                                  })}
                                                  placeholder="example@gmail.com"
                                                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm sm:text-base"
                                             />
                                             {loginForm.formState.errors.email && (
                                                  <p className="text-red-500 text-sm mt-1">
                                                       {/* @ts-ignore */}
                                                       {loginForm.formState.errors.email.message}
                                                  </p>
                                             )}
                                        </div>

                                        <div className="relative">
                                             <label className="block text-gray-700 text-sm font-medium mb-1">Password</label>
                                             <input
                                                  type={showPassword ? "text" : "password"}
                                                  placeholder="Enter your password"
                                                  {...loginForm.register("password", {
                                                       required: "Password is required",
                                                       minLength: {
                                                            value: 6,
                                                            message: "Password must be at least 6 characters"
                                                       }
                                                  })}
                                                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm sm:text-base pr-10"
                                             />
                                             <button
                                                  type="button"
                                                  className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
                                                  onClick={() => setShowPassword(!showPassword)}
                                             >
                                                  {showPassword ? <AiFillEye size={20} /> : <AiFillEyeInvisible size={20} />}
                                             </button>
                                             {loginForm.formState.errors.password && (
                                                  <p className="text-red-500 text-sm mt-1">
                                                       {/* @ts-ignore */}
                                                       {loginForm.formState.errors.password.message}
                                                  </p>
                                             )}
                                        </div>

                                        <button
                                             type="button"
                                             onClick={handleLoginToForgot}
                                             className="w-full text-end cursor-pointer text-blue-600 hover:underline text-sm"
                                        >
                                             Forgot Password
                                        </button>

                                        <button
                                             type="submit"
                                             className="w-full bg-yellow-600 text-white p-3 rounded-lg hover:bg-yellow-700 transition-colors font-medium text-sm sm:text-base"
                                        >
                                             Login
                                        </button>

                                        {/* <button
                                             type="button"
                                             onClick={() => setStep("phone")}
                                             className="w-full bg-gray-100 p-3 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center mt-2 text-sm sm:text-base"
                                        >
                                             <IoCallOutline className="mr-2" />
                                             <span>Login with Mobile Number</span>
                                        </button> */}

                                        <div className="mt-4 space-y-2 text-center">
                                             <button
                                                  type="button"
                                                  onClick={handleLoginToRegister}
                                                  className="w-full text-center text-blue-600 hover:underline text-sm sm:text-base"
                                             >
                                                  Don&apos;t have any account? Please register
                                             </button>
                                        </div>
                                   </form>
                              )}

                              {step === "phone" && (
                                   <form onSubmit={loginForm.handleSubmit(onSubmit)} className="space-y-4 mt-4">
                                        <div className="space-y-2">
                                             <label className="block text-gray-700 text-sm font-medium mb-1">
                                                  Country & Phone Number
                                             </label>

                                             {renderCountrySelector(showCountryDropdown, setShowCountryDropdown, countryDropdownRef, loginForm)}

                                             {loginForm.formState.errors.phone && (
                                                  <p className="text-red-500 text-sm mt-1">
                                                       {loginForm.formState.errors.phone.message?.toString()}
                                                  </p>
                                             )}
                                             {selectedCountry && (
                                                  <p className="text-xs text-gray-500">
                                                       Enter your {selectedCountry.name} phone number (example: {selectedCountry.example})
                                                  </p>
                                             )}
                                        </div>

                                        <button
                                             type="submit"
                                             className="w-full bg-yellow-600 text-white p-3 rounded-lg hover:bg-yellow-700 transition-colors font-medium text-sm sm:text-base"
                                        >
                                             Continue
                                        </button>

                                        <button
                                             type="button"
                                             onClick={() => setStep("email")}
                                             className="w-full text-center cursor-pointer text-gray-600 hover:underline text-sm sm:text-base"
                                        >
                                             Back to Email Login
                                        </button>
                                   </form>
                              )}

                              {step === "otp" && (
                                   <form onSubmit={handleOtpSubmit} className="space-y-4 mt-4">
                                        <div>
                                             <label className="block text-gray-700 text-sm font-medium mb-1">Enter OTP</label>
                                             <input
                                                  type="text"
                                                  value={otp}
                                                  onChange={(e) => setOtp(e.target.value)}
                                                  placeholder="Enter 6-digit OTP"
                                                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm sm:text-base"
                                                  maxLength={6}
                                             />
                                        </div>

                                        <button
                                             type="submit"
                                             className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition-colors font-medium text-sm sm:text-base"
                                        >
                                             Verify OTP
                                        </button>

                                        <button
                                             type="button"
                                             onClick={() => setStep("phone")}
                                             className="w-full text-center text-green-600 hover:underline text-sm sm:text-base"
                                        >
                                             Back to Phone Login
                                        </button>
                                   </form>
                              )}
                         </div>
                    </div>
               </div>
          </div>
     );

     // Registration Modal Component
     const renderRegisterModal = () => (
          <div className={modalContainerClass}>
               <div
                    className={modalContentClass}
                    onClick={(e) => e.stopPropagation()}
               >
                    <button
                         className="absolute top-3 right-4 text-gray-600 hover:text-gray-800 text-xl z-10"
                         onClick={handleCloseAll}
                    >
                         ✖
                    </button>

                    <div className="p-4 sm:p-6">
                         <h2 className="text-xl sm:text-2xl font-bold text-center mb-4 sm:mb-6">Create Account</h2>

                         <form onSubmit={registerForm.handleSubmit(handleRegisterSubmit)} className="space-y-3 sm:space-y-4 max-h-[70vh] overflow-y-auto px-2 ">
                              <div>
                                   <label className="block text-gray-700 text-sm font-medium mb-1">Full Name</label>
                                   <input
                                        type="text"
                                        {...registerForm.register("name", {
                                             required: "Name is required",
                                             minLength: { value: 2, message: "Name must be at least 2 characters" }
                                        })}
                                        placeholder="Enter your full name"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                                   />
                                   {registerForm.formState.errors.name && (
                                        <p className="text-red-500 text-sm mt-1">
                                             {/* @ts-ignore */}
                                             {registerForm.formState.errors.name.message}
                                        </p>
                                   )}
                              </div>

                              <div>
                                   <label className="block text-gray-700 text-sm font-medium mb-1">Address</label>
                                   <input
                                        type="text"
                                        {...registerForm.register("address", {
                                             required: "Address is required",
                                             minLength: { value: 10, message: "address must be at least 10 characters" }
                                        })}
                                        placeholder="Enter your full address"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                                   />
                                   {registerForm.formState.errors.address && (
                                        <p className="text-red-500 text-sm mt-1">
                                             {/* @ts-ignore */}
                                             {registerForm.formState.errors.address.message}
                                        </p>
                                   )}
                              </div>

                              <div>
                                   <label className="block text-gray-700 text-sm font-medium mb-1">Gender</label>
                                   <select
                                        {...registerForm.register("gender", { required: "Gender is required" })}
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                                   >
                                        <option value="">Select Gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                   </select>
                                   {registerForm.formState.errors.gender && (
                                        <p className="text-red-500 text-sm mt-1">
                                             {/* @ts-ignore */}
                                             {registerForm.formState.errors.gender.message}
                                        </p>
                                   )}
                              </div>

                              <div>
                                   <label className="block text-gray-700 text-sm font-medium mb-1">Email</label>
                                   <input
                                        type="email"
                                        {...registerForm.register("email", {
                                             required: "Email is required",
                                             pattern: {
                                                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                  message: "Invalid email address"
                                             }
                                        })}
                                        placeholder="example@gmail.com"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                                   />
                                   {registerForm.formState.errors.email && (
                                        <p className="text-red-500 text-sm mt-1">
                                             {/* @ts-ignore */}
                                             {registerForm.formState.errors.email.message}
                                        </p>
                                   )}
                              </div>

                              <div className="space-y-2">
                                   <label className="block text-gray-700 text-sm font-medium mb-1">Phone Number</label>

                                   {renderCountrySelector(showRegisterCountryDropdown, setShowRegisterCountryDropdown, registerCountryDropdownRef, registerForm)}

                                   {registerForm.formState.errors.phone && (
                                        <p className="text-red-500 text-sm mt-1">
                                             {registerForm.formState.errors.phone.message?.toString()}
                                        </p>
                                   )}
                                   {selectedCountry && (
                                        <p className="text-xs text-gray-500">
                                             {selectedCountry.name} phone number (example: {selectedCountry.example})
                                        </p>
                                   )}
                              </div>

                              <div className="relative">
                                   <label className="block text-gray-700 text-sm font-medium mb-1">Password</label>
                                   <input
                                        type={showPassword ? "text" : "password"}
                                        {...registerForm.register("password", {
                                             required: "Password is required",
                                             minLength: { value: 6, message: "Password must be at least 6 characters" }
                                        })}
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm pr-10"
                                   />
                                   <button
                                        type="button"
                                        className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
                                        onClick={() => setShowPassword(!showPassword)}
                                   >
                                        {showPassword ? <AiFillEye size={20} /> : <AiFillEyeInvisible size={20} />}
                                   </button>
                                   {registerForm.formState.errors.password && (
                                        <p className="text-red-500 text-sm mt-1">
                                             {/* @ts-ignore */}
                                             {registerForm.formState.errors.password.message}
                                        </p>
                                   )}
                              </div>

                              <div>
                                   <label className="block text-gray-700 text-sm font-medium mb-1">
                                        Confirm Password
                                   </label>
                                   <input
                                        type="password"
                                        {...registerForm.register("confirm_password", {
                                             required: "Confirm Password is required",
                                             validate: (value) =>
                                                  value === registerForm.watch("password") || "Passwords do not match",
                                             minLength: {
                                                  value: 6,
                                                  message: "Password must be at least 6 characters",
                                             },
                                        })}
                                        placeholder="Re-enter your password"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                                   />

                                   {registerForm.formState.errors.confirm_password && (
                                        <p className="text-red-500 text-sm mt-1">
                                             {registerForm.formState.errors.confirm_password.message?.toString()}
                                        </p>
                                   )}
                              </div>

                              <button
                                   type="submit"
                                   disabled={registerLoading}
                                   className="w-full cursor-pointer bg-yellow-600 text-white p-3 rounded-lg hover:bg-yellow-700 disabled:opacity-50 transition-colors font-medium text-sm sm:text-base"
                              >
                                   {registerLoading ? "Creating Account..." : "Register"}
                              </button>
                         </form>

                         <div className="mt-4 text-center">
                              <p className="text-gray-600 text-sm">
                                   Already have an account?{" "}
                                   <button
                                        type="button"
                                        onClick={handleRegisterToLogin}
                                        className="text-yellow-600 hover:underline font-medium"
                                   >
                                        Login here
                                   </button>
                              </p>
                         </div>
                    </div>
               </div>
          </div>
     );

     // Forgot Password Modal Component
     const renderForgotPasswordModal = () => (
          <div className={modalContainerClass}>
               <div
                    className={modalContentClass}
                    onClick={(e) => e.stopPropagation()}
               >
                    <button
                         className="absolute top-3 right-4 text-gray-600 hover:text-gray-800 text-xl z-10"
                         onClick={handleCloseAll}
                    >
                         ✖
                    </button>

                    <div className="p-4 sm:p-6">
                         <center>
                              <div>
                                   <Image
                                        alt="Zam_Zam"
                                        height={180}
                                        width={180}
                                        src={logoUrl}
                                        className="w-40 lg:w-48"
                                        priority
                                   />
                                   <h1 className="text-[13px] md:text-[18px] uppercase text-yellow-600 font-extrabold">
                                        {settings?.title || "MustaqBal Zamzam"}
                                   </h1>
                              </div>
                         </center>

                         <h2 className="text-xl sm:text-2xl font-bold text-center mb-2">Forgot Password</h2>
                         <p className="text-gray-600 text-center mb-4 sm:mb-6 text-sm">Enter your email to receive OTP</p>

                         <form onSubmit={forgotPasswordForm.handleSubmit(handleForgotPasswordSubmit)} className="space-y-4">
                              <div>
                                   <label className="block text-gray-700 text-sm font-medium mb-1">Email Address</label>
                                   <input
                                        type="email"
                                        {...forgotPasswordForm.register("email", {
                                             required: "Email is required",
                                             pattern: {
                                                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                  message: "Invalid email address"
                                             }
                                        })}
                                        placeholder="Enter your email"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm sm:text-base"
                                   />
                                   {forgotPasswordForm.formState.errors.email && (
                                        <p className="text-red-500 text-sm mt-1">
                                             {/* @ts-ignore */}
                                             {forgotPasswordForm.formState.errors.email.message}
                                        </p>
                                   )}
                              </div>

                              <button
                                   type="submit"
                                   disabled={forgotPasswordLoading}
                                   className="w-full bg-yellow-600 text-white p-3 rounded-lg hover:bg-yellow-700 disabled:opacity-50 transition-colors font-medium text-sm sm:text-base"
                              >
                                   {forgotPasswordLoading ? "Sending OTP..." : "Send OTP"}
                              </button>
                         </form>

                         <div className="mt-4 text-center">
                              <button
                                   type="button"
                                   onClick={handleForgotToLogin}
                                   className="text-yellow-600 hover:underline font-medium text-sm sm:text-base"
                              >
                                   Back to Login
                              </button>
                         </div>
                    </div>
               </div>
          </div>
     );

     // OTP Modal Component
     const renderOtpModal = () => (
          <div className={modalContainerClass}>
               <div
                    className={modalContentClass}
                    onClick={(e) => e.stopPropagation()}
               >
                    <button
                         className="absolute top-3 right-4 text-gray-600 hover:text-gray-800 text-xl z-10"
                         onClick={handleCloseAll}
                    >
                         ✖
                    </button>

                    <div className="p-4 sm:p-6">
                         <center>
                              <div>
                                   <Image
                                        alt="Zam_Zam"
                                        height={180}
                                        width={180}
                                        src={logoUrl}
                                        className="w-40 lg:w-48"
                                        priority
                                   />
                                   <h1 className="text-[13px] md:text-[18px] uppercase text-yellow-600 font-extrabold">
                                        {settings?.title || "MustaqBal Zamzam"}
                                   </h1>
                              </div>
                         </center>

                         <h2 className="text-xl sm:text-2xl font-bold text-center mb-2">Enter OTP</h2>
                         <p className="text-gray-600 text-center mb-2 text-sm">
                              We sent a code to <span className="font-medium">{userEmail}</span>
                         </p>

                         <div className="text-center mb-4 sm:mb-6">
                              <span className={`text-sm ${timeLeft < 60 ? 'text-red-500' : 'text-gray-600'}`}>
                                   Time remaining: {formatTime(timeLeft)}
                              </span>
                         </div>

                         <form onSubmit={handleForgotPasswordOtpSubmit} className="space-y-6">
                              <div className="flex justify-center space-x-2 sm:space-x-3">
                                   {otpInputs.map((digit, index) => (
                                        <input
                                             key={index}
                                             //@ts-ignore
                                             ref={(el) => otpInputRefs.current[index] = el}
                                             type="text"
                                             maxLength={1}
                                             value={digit}
                                             onChange={(e) => handleOtpInputChange(e.target.value, index)}
                                             onKeyDown={(e) => handleOtpKeyDown(e, index)}
                                             className="w-10 h-10 sm:w-12 sm:h-12 text-center border border-gray-300 rounded-lg text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                        />
                                   ))}
                              </div>

                              <button
                                   type="submit"
                                   disabled={otpLoading}
                                   className="w-full bg-yellow-600 text-white p-3 rounded-lg hover:bg-yellow-700 disabled:opacity-50 transition-colors font-medium text-sm sm:text-base"
                              >
                                   {otpLoading ? "Verifying..." : "Verify OTP"}
                              </button>
                         </form>

                         <div className="mt-4 text-center">
                              {canResendOtp ? (
                                   <button
                                        onClick={handleResendOtp}
                                        disabled={otpLoading}
                                        className="text-yellow-600 hover:underline font-medium text-sm sm:text-base"
                                   >
                                        Resend OTP
                                   </button>
                              ) : (
                                   <p className="text-gray-600 text-xs sm:text-sm">
                                        Didn&apos;t receive code? Wait for timer to finish
                                   </p>
                              )}
                         </div>

                         <div className="mt-4 text-center">
                              <button
                                   type="button"
                                   onClick={handleOtpToForgot}
                                   className="text-yellow-600 hover:underline font-medium text-sm sm:text-base"
                              >
                                   Back to Forgot Password
                              </button>
                         </div>
                    </div>
               </div>
          </div>
     );

     // New Password Modal Component
     const renderNewPasswordModal = () => (
          <div className={modalContainerClass}>
               <div
                    className={modalContentClass}
                    onClick={(e) => e.stopPropagation()}
               >
                    <button
                         className="absolute top-3 right-4 text-gray-600 hover:text-gray-800 text-xl z-10"
                         onClick={handleCloseAll}
                    >
                         ✖
                    </button>

                    <div className="p-4 sm:p-6">
                         <center>
                              <div>
                                   <Image
                                        alt="Zam_Zam"
                                        height={180}
                                        width={180}
                                        src={logoUrl}
                                        className="w-40 lg:w-48"
                                        priority
                                   />
                                   <h1 className="text-[13px] md:text-[18px] uppercase text-yellow-600 font-extrabold">
                                        {settings?.title || "MustaqBal Zamzam"}
                                   </h1>
                              </div>
                         </center>

                         <h2 className="text-xl sm:text-2xl font-bold text-center mb-2">Set New Password</h2>
                         <p className="text-gray-600 text-center mb-4 sm:mb-6 text-sm">Create your new password</p>

                         <form onSubmit={newPasswordForm.handleSubmit(handleNewPasswordSubmit)} className="space-y-4">
                              <div className="relative">
                                   <label className="block text-gray-700 text-sm font-medium mb-1">New Password</label>
                                   <input
                                        type={showPassword ? "text" : "password"}
                                        {...newPasswordForm.register("password", {
                                             required: "Password is required",
                                             minLength: { value: 6, message: "Password must be at least 6 characters" }
                                        })}
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm sm:text-base pr-10"
                                   />
                                   <button
                                        type="button"
                                        className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
                                        onClick={() => setShowPassword(!showPassword)}
                                   >
                                        {showPassword ? <AiFillEye size={20} /> : <AiFillEyeInvisible size={20} />}
                                   </button>
                                   {newPasswordForm.formState.errors.password && (
                                        <p className="text-red-500 text-sm mt-1">
                                             {/* @ts-ignore */}
                                             {newPasswordForm.formState.errors.password.message}
                                        </p>
                                   )}
                              </div>

                              <div className="relative">
                                   <label className="block text-gray-700 text-sm font-medium mb-1">Confirm Password</label>
                                   <input
                                        type={showPassword ? "text" : "password"}
                                        {...newPasswordForm.register("confirmPassword", {
                                             required: "Please confirm your password",
                                             validate: value => value === newPasswordForm.watch("password") || "Passwords do not match"
                                        })}
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm sm:text-base pr-10"
                                   />
                                   <button
                                        type="button"
                                        className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
                                        onClick={() => setShowPassword(!showPassword)}
                                   >
                                        {showPassword ? <AiFillEye size={20} /> : <AiFillEyeInvisible size={20} />}
                                   </button>
                                   {newPasswordForm.formState.errors.confirmPassword && (
                                        <p className="text-red-500 text-sm mt-1">
                                             {/* @ts-ignore */}
                                             {newPasswordForm.formState.errors.confirmPassword.message}
                                        </p>
                                   )}
                              </div>

                              <button
                                   type="submit"
                                   disabled={newPasswordLoading}
                                   className="w-full bg-yellow-600 text-white p-3 rounded-lg hover:bg-yellow-700 disabled:opacity-50 transition-colors font-medium text-sm sm:text-base"
                              >
                                   {newPasswordLoading ? "Resetting Password..." : "Reset Password"}
                              </button>
                         </form>

                         <div className="mt-4 text-center">
                              <button
                                   type="button"
                                   onClick={handleNewPasswordToOtp}
                                   className="text-yellow-600 hover:underline font-medium text-sm sm:text-base"
                              >
                                   Back to OTP Verification
                              </button>
                         </div>
                    </div>
               </div>
          </div>
     );

     return (
          <div className="md:mt-0 mt-16">
               {(() => {
                    switch (currentModal) {
                         case "register": return renderRegisterModal();
                         case "forgot": return renderForgotPasswordModal();
                         case "otp": return renderOtpModal();
                         case "newPassword": return renderNewPasswordModal();
                         default: return renderLoginModal();
                    }
               })()}
          </div>
     );
};

export default LoginModal;