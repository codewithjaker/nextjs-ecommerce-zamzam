import React, { useState, useRef, useEffect } from 'react';
import {
    FaFacebookF,
    FaTwitter,
    FaWhatsapp,
    FaLinkedinIn,
    FaCopy,
    FaCheck,
    FaShareAlt
} from 'react-icons/fa';

interface ShareProductButtonsProps {
    productUrl: string;
    productName: string;
    className?: string;
}

const ShareProductButtons: React.FC<ShareProductButtonsProps> = ({
    productUrl,
    productName,
    className = ''
}) => {
    const [copied, setCopied] = useState(false);
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    // Click outside handler
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                showMenu &&
                menuRef.current &&
                buttonRef.current &&
                !menuRef.current.contains(event.target as Node) &&
                !buttonRef.current.contains(event.target as Node)
            ) {
                setShowMenu(false);
            }
        };

        // Escape key handler
        const handleEscapeKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && showMenu) {
                setShowMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscapeKey);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscapeKey);
        };
    }, [showMenu]);

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(productUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const shareLinks = [
        {
            name: 'Facebook',
            icon: FaFacebookF,
            url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}`,
            color: 'bg-blue-600'
        },
        {
            name: 'Twitter',
            icon: FaTwitter,
            url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(productName)}&url=${encodeURIComponent(productUrl)}`,
            color: 'bg-sky-500'
        },
        {
            name: 'WhatsApp',
            icon: FaWhatsapp,
            url: `https://api.whatsapp.com/send?text=${encodeURIComponent(productName + ' ' + productUrl)}`,
            color: 'bg-green-500'
        },
        {
            name: 'LinkedIn',
            icon: FaLinkedinIn,
            url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(productUrl)}`,
            color: 'bg-blue-700'
        }
    ];

    const isLocalhost = productUrl.includes('localhost') || productUrl.includes('127.0.0.1') || productUrl.includes('.test');

    return (
        <div className={`relative ${className}`}>
            <button
                ref={buttonRef}
                onClick={() => setShowMenu(!showMenu)}
                className="p-3 rounded-lg border-2 border-gray-200 text-gray-500 hover:text-blue-600 hover:border-blue-600 hover:bg-blue-50 transition-all duration-300"
                title="Share Product"
                aria-expanded={showMenu}
                aria-haspopup="true"
            >
                <FaShareAlt className="text-xl" />
            </button>

            {showMenu && (
                <div
                    ref={menuRef}
                    className="absolute top-full right-0 mt-2 p-4 bg-white rounded-xl shadow-xl border border-gray-100 min-w-[280px] z-50 animate-fadeIn"
                    role="dialog"
                    aria-label="Share options"
                >
                    <div className="flex justify-between items-center mb-3 pb-3 border-b border-gray-100">
                        <span className="font-semibold text-gray-800">Share this product</span>
                        <button
                            onClick={() => setShowMenu(false)}
                            className="text-gray-400 hover:text-gray-600 text-sm"
                            aria-label="Close share menu"
                        >
                            Close
                        </button>
                    </div>

                    {isLocalhost && (
                        <div className="mb-3 p-2 bg-yellow-50 text-yellow-700 text-xs rounded border border-yellow-100">
                            Create share links require a public URL. Facebook/LinkedIn cannot open localhost links.
                        </div>
                    )}

                    <div className="grid grid-cols-4 gap-2 mb-4">
                        {shareLinks.map((platform) => (
                            <a
                                key={platform.name}
                                href={platform.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex items-center justify-center w-10 h-10 rounded-full text-white transition-transform hover:scale-110 ${platform.color}`}
                                title={`Share on ${platform.name}`}
                                onClick={() => setShowMenu(false)}
                            >
                                <platform.icon className="text-sm" />
                            </a>
                        ))}
                    </div>

                    <div className="relative">
                        <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg border border-gray-200">
                            <input
                                type="text"
                                readOnly
                                value={productUrl}
                                className="bg-transparent border-none focus:ring-0 text-xs text-gray-500 w-full truncate"
                            />
                            <button
                                onClick={handleCopyLink}
                                className={`flex items-center justify-center p-1.5 rounded-md transition-all ${copied
                                    ? 'bg-green-500 text-white'
                                    : 'bg-white text-gray-600 hover:text-blue-600 shadow-sm'
                                    }`}
                                title="Copy Link"
                            >
                                {copied ? <FaCheck className="text-xs" /> : <FaCopy className="text-xs" />}
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.2s ease-out;
                }
            `}</style>
        </div>
    );
};

export default ShareProductButtons;