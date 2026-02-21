/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { Group } from '@/types/home';
import Image from 'next/image';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { useState, useEffect } from 'react';
import {
    FaFacebook,
    FaInstagram,
    FaYoutube,
    FaLinkedin,
    FaTiktok,
    FaTwitter,
    FaGlobe
} from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { fetchWebsiteSetting } from '@/store/slices/websiteSlice';


// Define social link type
interface SocialLink {
    id: number;
    media_name: string;
    icon_name: string;
    link: string;
    created_at: string;
    updated_at: string;
}

export default function Footer() {
    const dispatch = useDispatch<AppDispatch>();
    const website_data = useSelector((state: RootState) => state.website_setting_zam_zam.website_data_zam_zam);
    const { groups } = useSelector((state: RootState) => state.data as unknown as {
        groups: Group[];
        products: [];
        loading: boolean;
        error: string | null;
    });

    const [cachedGroups, setCachedGroups] = useState<Group[]>([]);
    const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const cached = localStorage.getItem('footerGroups');
        if (cached) {
            setCachedGroups(JSON.parse(cached));
        }
    }, []);

    useEffect(() => {
        if (groups?.length > 0) {
            localStorage.setItem('footerGroups', JSON.stringify(groups));
            setCachedGroups(groups);
        }
    }, [groups]);

    useEffect(() => {
        if (!website_data) {
            dispatch(fetchWebsiteSetting());
        }
    }, [dispatch, website_data]);

    // Fetch social links from API
    useEffect(() => {
        const fetchSocialLinks = async () => {
            try {
                setLoading(true);
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/social_link`);
                const data = await response.json();

                if (data.status_code === 100 && data.data) {
                    setSocialLinks(data.data);
       
                    localStorage.setItem('socialLinks', JSON.stringify(data.data));
                }
            } catch (error) {
                console.error('Error fetching social links:', error);
        
                const cached = localStorage.getItem('socialLinks');
                if (cached) {
                    setSocialLinks(JSON.parse(cached));
                }
            } finally {
                setLoading(false);
            }
        };

        fetchSocialLinks();
    }, []);

    const logoUrl = website_data?.logo
        ? `${process.env.NEXT_PUBLIC_IMAGE_PATH}/${website_data.logo}`
        : '/';

    
    const getSocialIcon = (iconName: string) => {
        const iconMap: { [key: string]: React.ComponentType<any> } = {
            'fab fa-facebook-f': FaFacebook,
            'fab fa-instagram': FaInstagram,
            'fab fa-youtube': FaYoutube,
            'fab fa-linkedin-in': FaLinkedin,
            'fab fa-tiktok': FaTiktok,
            'fab fa-twitter': FaTwitter,
            'fab fa-x-twitter': FaTwitter,
        };

        const IconComponent = iconMap[iconName] || FaGlobe;
        return <IconComponent />;
    };

    // Function to get hover color based on media name
    const getHoverColor = (mediaName: string) => {
        const colorMap: { [key: string]: string } = {
            'Facebook': 'hover:text-blue-600',
            'Instagram': 'hover:text-pink-500',
            'Youtube': 'hover:text-red-500',
            'LinkedIn': 'hover:text-blue-800',
            'Linkedin': 'hover:text-blue-800',
            'TikTok': 'hover:text-black',
            'Tiktok': 'hover:text-black',
            'Twitter': 'hover:text-sky-500',
            'X': 'hover:text-sky-500',
        };

        return colorMap[mediaName] || 'hover:text-gray-700';
    };

    // Function to format URL
    const formatUrl = (url: string) => {
        if (!url) return '#';
        if (url.startsWith('http://') || url.startsWith('https://')) {
            return url;
        }
        return `https://${url}`;
    };

    return (
        <footer className="bg-black !text-white py-8 md:py-12 mt-8 md:mt-16">
            <div className="max-w-[98%] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Footer Content */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12">
                    {/* Category Groups - 4 columns on desktop/tablet */}
                    {(groups?.length ? groups : cachedGroups)?.slice(0, 4).map((group, index) => (
                        <div key={index} className="text-left">
                            <h5 className="text-lg font-semibold text-white border-b border-gray-300 pb-3 mb-4">
                                {group.name}
                            </h5>
                            <ul className="space-y-2 text-sm text-white">
                                {group.categories?.slice(0, 6).map((category, idx) => (
                                    <li key={idx} className="hover:translate-x-1 transition-transform duration-200">
                                        <Link
                                            href={`/items?title=${category?.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-+/g, '-').replace(/ & |, |\s+/g, '-')}&cId=${category.id}`}
                                            className="block  py-1 transition-colors duration-200"
                                        >
                                            • {category.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* App Download Section - 1 column on desktop/tablet */}
                    <div className="text-left col-span-2 md:col-span-1">
                        <h5 className="text-lg font-semibold text-gray-900 mb-4">
                            <Link href={'/'} className='flex justify-center md:justify-start'>
                                <div>
                                    <Image
                                        alt="Zam_Zam"
                                        height={180}
                                        width={180}
                                        src={logoUrl}
                                        className="w-40 lg:w-48"
                                    />
                                    <h1 className="text-[13px] md:text-[18px] uppercase text-white font-extrabold">
                                        {"MustaqBal Zamzam"}
                                    </h1>
                                </div>
                            </Link>
                        </h5>
                        <p className="text-sm text-white text-center md:text-start mb-4 mt-2">
                            Download our app for better experience
                        </p>
                        <div className="flex flex-row justify-center md:justify-start md:flex-col lg:flex-row gap-3 mt-4">
                            <Link href="#" className="transform hover:scale-105 transition-transform duration-200">
                                <Image
                                    src="https://ui.247dlv.com/images/app_store.svg"
                                    width={135}
                                    height={40}
                                    alt="App Store"
                                    className="h-10 w-auto"
                                />
                            </Link>
                            <Link href="https://play.google.com/store/apps/details?id=com.sbitbd.zamzam&hl=en" className="transform hover:scale-105 transition-transform duration-200">
                                <Image
                                    src="https://ui.247dlv.com/images/play_store.svg"
                                    width={135}
                                    height={40}
                                    alt="Google Play"
                                    className="h-10 w-auto"
                                />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <hr className="my-8 md:my-2 border-gray-300" />

                {/* Bottom Section */}
                <div className="text-center text-xs md:text-sm text-white">
                    {/* Links */}
                    <div className="flex flex-row justify-center items-center gap-2 md:gap-6 mb-4">
                        {/* <span>&copy; 2025 SBIT</span>
                        <Link
                            href="https://www.sbit.com.bd"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline hover:text-primary transition-colors duration-200"
                        >
                            Skill Based IT
                        </Link> */}
                        {/* <Link
                            href="/create-rider"
                            className="hover:underline hover:text-primary transition-colors duration-200"
                        >
                            Become a rider
                        </Link> */}
                        <Link
                            href="/create-seller"
                            className="hover:underline transition-colors duration-200"
                        >
                            Become a seller
                        </Link>
                    </div>

                    <div className="flex flex-col md:flex-row  justify-center items-center gap-3 md:gap-2 mb-6">
                        <div className='space-x-2 flex'>
                            <Link
                                href="/termPolicy"
                                className="hover:underline  transition-colors duration-200"
                            >
                                Privacy policy
                            </Link>
                            <div>
                                {"||   "}
                            </div>

                            <Link
                                href="/terms_condition"
                                className="hover:underline  transition-colors duration-200"
                            >
                                Terms & condition
                            </Link>
                            <div>
                                {"||   "}
                            </div>
                            <Link
                                href="/refundPolicy"
                                className="hover:underline  transition-colors duration-200"
                            >
                                Refund Policy
                            </Link>
                            
                           
                        </div>
                        <div className='space-x-2 flex'>
                            <div>
                                {"||   "}
                            </div>
                            <Link
                                href="/faq"
                                className="hover:underline  transition-colors duration-200"
                            >
                                FAQ
                            </Link>
                            <div>
                                {"||   "}
                            </div>
                            <Link
                                href="/about_us"
                                className="hover:underline  transition-colors duration-200"
                            >
                                About Us
                            </Link>
                           
                            <div>
                                {"||   "}
                            </div>
                            <Link
                                href="/contact"
                                className="hover:underline h transition-colors duration-200"
                            >
                                Contact
                            </Link>
                       </div>
                    </div>

                    {/* Dynamic Social Media Icons */}
                    <div className="flex justify-center gap-6 text-2xl text-white  border-gray-300 md:mb-0 mb-2">
                        {loading ? (
                            // Loading skeleton
                            <div className="flex gap-6">
                                {[...Array(4)].map((_, index) => (
                                    <div
                                        key={index}
                                        className="w-6 h-6 bg-gray-300 rounded-full animate-pulse"
                                    />
                                ))}
                            </div>
                        ) : socialLinks.length > 0 ? (
                            // Dynamic social links
                            socialLinks.map((social) => (
                                <Link
                                    key={social.id}
                                    href={formatUrl(social.link)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`transform hover:scale-110 transition-all duration-200 ${getHoverColor(social.media_name)}`}
                                    title={social.media_name}
                                >
                                    {getSocialIcon(social.icon_name)}
                                </Link>
                            ))
                        ) : (
                            // Fallback static social links if no data
                            <>
                                <Link
                                    href="#"
                                    className="hover:text-pink-500 transform hover:scale-110 transition-all duration-200"
                                >
                                    <FaInstagram />
                                </Link>
                                <Link
                                    href="#"
                                    className="hover:text-blue-600 transform hover:scale-110 transition-all duration-200"
                                >
                                    <FaFacebook />
                                </Link>
                                <Link
                                    href="#"
                                    className="hover:text-sky-500 transform hover:scale-110 transition-all duration-200"
                                >
                                    <FaTwitter />
                                </Link>
                                <Link
                                    href="#"
                                    className="hover:text-red-500 transform hover:scale-110 transition-all duration-200"
                                >
                                    <FaYoutube />
                                </Link>
                                
                            </>
                        )}
                    </div>
                   
                </div>
            </div>
        </footer>
    );
}
