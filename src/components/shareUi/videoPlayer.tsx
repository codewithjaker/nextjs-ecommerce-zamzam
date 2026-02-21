/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client';

import { useState, useRef, useEffect } from 'react';
import { FaPlay, FaRedo, FaExclamationTriangle, FaVideo, FaTiktok, FaInstagram, FaFacebook } from 'react-icons/fa';
import dynamic from 'next/dynamic';

// Dynamically import ReactPlayer to prevent SSR issues
const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });
const Player: any = ReactPlayer;

interface UniversalVideoProps {
  videoUrl: string;
  title?: string;
  description?: string;
  className?: string;
  thumbnailUrl?: string;
  autoPlay?: boolean;
  controls?: boolean;
  height?: string;
}

const UniversalVideoPlayer: React.FC<UniversalVideoProps> = ({
  videoUrl,
  title = "Product Video",
  description = "This is a product details video",
  className = "",
  thumbnailUrl,
  autoPlay = false,
  controls = true,
  height = "500px"
}) => {
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [showPlayer, setShowPlayer] = useState(autoPlay);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const playerRef = useRef<any>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Reset state when videoUrl changes
  useEffect(() => {
    if (mounted) {
      setIsLoading(true);
      setHasError(false);
      setIsPlaying(autoPlay);
      setShowPlayer(autoPlay);
    }
  }, [videoUrl, autoPlay, mounted]);

  const supportedPlatforms = [
    'youtube.com', 'youtu.be', 'vimeo.com', 'dailymotion.com',
    'twitch.tv', 'facebook.com', 'wistia.com', 'soundcloud.com',
    'mixcloud.com', 'vidyard.com', 'wista.com', 'tiktok.com',
    'instagram.com', 'fb.watch', 'fb.com', 'twitter.com', 'x.com',
    'linkedin.com'
  ];

  const getPlatformName = () => {
    if (!videoUrl || videoUrl === "/") return 'Video';
    try {
      const url = new URL(videoUrl);
      if (url.hostname.includes('youtube') || url.hostname.includes('youtu.be')) return 'YouTube';
      if (url.hostname.includes('vimeo')) return 'Vimeo';
      if (url.hostname.includes('facebook') || url.hostname.includes('fb.')) return 'Facebook';
      if (url.hostname.includes('tiktok')) return 'TikTok';
      if (url.hostname.includes('instagram')) return 'Instagram';
      if (url.hostname.includes('twitter') || url.hostname.includes('x.com')) return 'Twitter';
      return 'Video';
    } catch {
      return 'Video';
    }
  };

  const isEmbedPlatform = () => {
    try {
      const url = new URL(videoUrl);
      return (
        url.hostname.includes('tiktok.com') ||
        url.hostname.includes('instagram.com') ||
        (url.hostname.includes('youtube.com') && url.pathname.includes('/shorts/'))
      );
    } catch {
      return false;
    }
  };

  const getEmbedUrl = () => {
    try {
      if (videoUrl.includes('youtube.com/shorts/')) {
        const videoId = videoUrl.split('/shorts/')[1]?.split('?')[0];
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`;
      }

      const url = new URL(videoUrl);
      if (url.hostname.includes('tiktok.com')) {
        const videoId = url.pathname.split('/').filter(Boolean).pop();
        return `https://www.tiktok.com/embed/v2/${videoId}`;
      }
      if (url.hostname.includes('instagram.com')) {
        const path = url.pathname;
        if (path.includes('/reel/') || path.includes('/p/')) {
          const id = path.split('/').filter(Boolean).pop();
          const type = path.includes('/reel/') ? 'reel' : 'p';
          return `https://www.instagram.com/${type}/${id}/embed/`;
        }
      }
      return videoUrl;
    } catch {
      return videoUrl;
    }
  };

  const handleReady = () => {
    setIsLoading(false);
    setHasError(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  const handlePreviewClick = () => {
    setShowPlayer(true);
    setIsPlaying(true);
  };

  if (!mounted) return <div style={{ height }} className="bg-gray-100 rounded-xl" />;

  if (!videoUrl || videoUrl === "/") {
    return (
      <div className={`bg-white rounded-2xl p-6 border border-gray-100 shadow-sm ${className}`}>
        <div className="flex items-center gap-2 mb-4">
          <FaVideo className="text-red-500" />
          <h3 className="font-semibold">{title}</h3>
        </div>
        <div style={{ height }} className="bg-gray-100 rounded-xl flex items-center justify-center">
          <p className="text-gray-500 text-sm">No video available</p>
        </div>
      </div>
    );
  }

  const platformName = getPlatformName();
  const isEmbed = isEmbedPlatform();

  return (
    <div className={`bg-white rounded-2xl p-4 sm:p-6 border border-gray-100 shadow-sm ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-3">
        {platformName === 'TikTok' ? <FaTiktok /> : platformName === 'Instagram' ? <FaInstagram /> : platformName === 'Facebook' ? <FaFacebook /> : <FaVideo className="text-red-500" />}
        {title}
      </h3>

      <div className="relative w-full bg-gray-900 rounded-xl overflow-hidden" style={{ height }}>
        {!showPlayer ? (
          <div
            className="absolute inset-0 flex items-center justify-center cursor-pointer group bg-gradient-to-br from-gray-800 to-black"
            onClick={handlePreviewClick}
          >
            {thumbnailUrl && <img src={thumbnailUrl} alt={title} className="absolute inset-0 w-full h-full object-cover opacity-60" />}
            <div className="relative z-10 text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform shadow-xl">
                <FaPlay className="text-white text-xl ml-1" />
              </div>
              <p className="text-white font-medium">Watch {platformName} Video</p>
            </div>
          </div>
        ) : (
          <>
            {isLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900 z-10">
                <div className="w-10 h-10 border-2 border-red-500 border-t-transparent rounded-full animate-spin mb-3"></div>
                <p className="text-white text-xs">Initializing {platformName}...</p>
              </div>
            )}

            {hasError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900 z-10 p-6 text-center">
                <FaExclamationTriangle className="text-red-500 text-3xl mb-3" />
                <p className="text-white text-sm mb-4">Failed to load video</p>
                <button onClick={() => { setIsLoading(true); setHasError(false); }} className="bg-white px-4 py-2 rounded-lg text-sm font-medium">Retry</button>
              </div>
            )}

            {isEmbed ? (
              <iframe
                src={getEmbedUrl()}
                className="w-full h-full border-0"
                allowFullScreen
                onLoad={() => setIsLoading(false)}
              />
            ) : (
              <Player
                url={videoUrl}
                width="100%"
                height="100%"
                playing={isPlaying}
                controls={controls}
                muted={true} // Helps with autoplay and browser restrictions
                onReady={handleReady}
                onError={handleError}
                onStart={handleReady} // Also mark as ready when playback actually starts
                fallback={<div className="text-white text-xs">Loading player...</div>}
                config={{
                  youtube: {
                    playerVars: {
                      autoplay: isPlaying ? 1 : 0,
                      modestbranding: 1,
                      rel: 0
                    }
                  },
                  facebook: {
                    appId: '1309697205772819'
                  }
                } as any}
              />
            )}
          </>
        )}
      </div>

      {description && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
          {description}
        </div>
      )}
    </div>
  );
};

export default UniversalVideoPlayer;