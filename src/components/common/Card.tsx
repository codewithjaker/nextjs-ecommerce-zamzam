/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Product } from "@/types/home";
import { GrCart } from "react-icons/gr";
import { FiEye, FiYoutube, FiVolume2, FiVolumeX } from "react-icons/fi";
import ProductImage from "./ProductImage";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  updateQuantity,
  removeFromCart,
} from "@/store/slices/cartSlice";
import { useState, useEffect, useRef } from "react";
import { RootState } from "@/store/store";
import ProductDetailsModal from "./ModalProduct";

const Card = ({ item }: { item: Product }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const cartItem = cartItems.find((i) => i.id == item.id);

  // UI States
  const [isInCart, setIsInCart] = useState(!!cartItem);
  const [quantity, setQuantity] = useState(cartItem?.quantity || 1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mainImage, setMainImage] = useState<string>("");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [showSoundIcon, setShowSoundIcon] = useState(false);

  // Refs
  const videoRef = useRef<HTMLIFrameElement>(null);
  const soundIconTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // --- Robust YouTube ID Extractor ---
  const getYoutubeId = (url: string | undefined) => {
    if (!url) return null;
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const videoId = getYoutubeId((item as any)?.product_detail?.video_url);

  // Video URL with NO suggestions (rel=0, playlist loop)
  const embedUrl = videoId
    ? `https://www.youtube.com/embed/${videoId}?enablejsapi=1&controls=0&autoplay=1&mute=1&loop=1&playlist=${videoId}&playsinline=1&rel=0&modestbranding=1&showinfo=0&iv_load_policy=3&disablekb=1&cc_load_policy=0`
    : null;

  // Initialize Main Image
  useEffect(() => {
    if (item?.product_images?.length) {
      const variants = item?.variants || [];
      const lowestVariantId =
        variants.length > 0
          ? variants.reduce((min, curr) =>
              Number(curr.sale_price) < Number(min.sale_price) ? curr : min,
            ).id
          : null;

      const variantImage = lowestVariantId
        ? item.product_images.find(
            (img) => String(img.product_variant_id) === String(lowestVariantId),
          )?.path
        : null;

      setMainImage(
        variantImage ||
          item.product_images.find((img) => img?.attribute_value_id === null)
            ?.path ||
          item.product_images[0].path,
      );
    }
  }, [item]);

  // Sync with Cart State
  useEffect(() => {
    const currentCartItem = cartItems.find((i) => i.id == item.id);
    if (currentCartItem) {
      setIsInCart(true);
      setQuantity(currentCartItem.quantity);
    } else {
      setIsInCart(false);
      setQuantity(1);
    }
  }, [cartItems, item.id]);

  // Handle sound icon visibility
  useEffect(() => {
    if (isVideoPlaying && embedUrl && !videoError) {
      // Show sound icon briefly when video starts playing
      setShowSoundIcon(true);

      // Hide sound icon after 3 seconds
      if (soundIconTimeoutRef.current) {
        clearTimeout(soundIconTimeoutRef.current);
      }

      soundIconTimeoutRef.current = setTimeout(() => {
        setShowSoundIcon(false);
      }, 3000);
    } else {
      setShowSoundIcon(false);
      if (soundIconTimeoutRef.current) {
        clearTimeout(soundIconTimeoutRef.current);
      }
    }

    return () => {
      if (soundIconTimeoutRef.current) {
        clearTimeout(soundIconTimeoutRef.current);
      }
    };
  }, [isVideoPlaying, embedUrl, videoError]);

  // Handle mouse move to show sound icon temporarily
  const handleVideoAreaMouseMove = () => {
    if (isVideoPlaying && embedUrl && !videoError) {
      setShowSoundIcon(true);

      // Hide again after 3 seconds of inactivity
      if (soundIconTimeoutRef.current) {
        clearTimeout(soundIconTimeoutRef.current);
      }

      soundIconTimeoutRef.current = setTimeout(() => {
        setShowSoundIcon(false);
      }, 3000);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (item?.variants?.length && item.variants.length > 0) {
      const productSlug =
        item?.name
          ?.toLowerCase()
          ?.replace(/[^a-z0-9]+/g, "-")
          ?.replace(/^-+|-+$/g, "") || "";
      window.location.href = `/details?title=${productSlug}&pId=${item?.id}&slug=${item?.product_detail?.slug}`;
      return;
    }

    const cartProduct = {
      id: item.id,
      name: item.name,
      quantity: 1,
      price: item?.product_detail?.sale_price,
      regular_price: item?.product_detail?.regular_price,
      currency_code: item?.product_detail?.currency_code,
      product_images: item.product_images,
      brand: item.brand,
      product_detail: item.product_detail,
      shop: item.shop,
      sale_price: item?.product_detail?.sale_price,
      selectedAttributes: [],
    };

    dispatch(addToCart(cartProduct));
    setIsInCart(true);
    setQuantity(1);
  };

  const handleUpdateQuantity = (amount: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newQuantity = quantity + amount;

    if (newQuantity >= 1) {
      setQuantity(newQuantity);
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: newQuantity,
          selectedAttributes: [],
        }),
      );
    } else if (newQuantity === 0) {
      dispatch(removeFromCart({ id: item.id, selectedAttributes: [] }));
      setIsInCart(false);
      setQuantity(1);
    }
  };

  // Toggle mute/unmute
  const toggleMute = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsMuted(!isMuted);

    // Show sound icon briefly when toggling
    setShowSoundIcon(true);

    if (soundIconTimeoutRef.current) {
      clearTimeout(soundIconTimeoutRef.current);
    }

    soundIconTimeoutRef.current = setTimeout(() => {
      setShowSoundIcon(false);
    }, 3000);
  };

  // Update video URL with mute status
  const videoUrlWithMute = videoId
    ? `https://www.youtube.com/embed/${videoId}?enablejsapi=1&controls=0&autoplay=1&mute=${isMuted ? 1 : 0}&loop=1&playlist=${videoId}&playsinline=1&rel=0&modestbranding=1&showinfo=0&iv_load_policy=3&disablekb=1&cc_load_policy=0`
    : null;

  // Defined strictly outside the JSX to prevent parsing errors
  const productSlug =
    item?.name
      ?.toLowerCase()
      ?.replace(/[^a-z0-9]+/g, "-")
      ?.replace(/^-+|-+$/g, "")
      ?.replace(/ & |, |\s+/g, "-") || "";

  const isOutOfStock = item?.stock?.length === 0;

  const variants = item?.variants || [];

  const lowestVariant =
    variants.length > 0
      ? variants.reduce((min, curr) =>
          Number(curr.sale_price) < Number(min.sale_price) ? curr : min,
        )
      : null;

  const currency = item?.product_detail?.currency_code;

  const salePrice =
    lowestVariant?.sale_price || item?.product_detail?.sale_price;

  const regularPrice =
    lowestVariant?.regular_price || item?.product_detail?.regular_price;

  const variantDetails = lowestVariant?.attribute_values
    ? lowestVariant.attribute_values.map((av: any) => av.value).join(", ")
    : null;
  return (
    <>
      {/* Mobile Layout - Horizontal Card */}
     

      {/* Mobile Layout - Horizontal Card */}
      <div className="md:hidden group bg-white rounded-2xl shadow-sm border border-gray-100 p-3 flex flex-col items-center justify-center h-full gap-3 w-full">
        {/* Image */}
        <Link
          href={`/details?title=${productSlug}&pId=${item?.id}&slug=${item?.product_detail?.slug}`}
          className="block w-28 h-28 flex-shrink-0"
        >
          <div className="relative w-full h-full rounded-lg bg-gray-50 overflow-hidden">
            <ProductImage
              product={mainImage}
              width={150}
              height={150}
              className="w-full h-full object-contain"
            />
          </div>
        </Link>

        {/* Content */}
        <div className="flex flex-col flex-1 justify-between min-w-0">
          <div>
            <h2 className="text-sm font-medium text-gray-900 line-clamp-2 leading-tight">
              {item?.name}
            </h2>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-base font-bold text-rose-600">
                {currency} {salePrice}
              </span>
              {salePrice !== regularPrice && (
                <span className="text-xs text-gray-400 line-through">
                  {currency} {regularPrice}
                </span>
              )}
            </div>
          </div>

          {/* Action - FIXED THIS SECTION */}
          <div className="mt-2">
            {isOutOfStock ? (
              <p className="text-xs text-gray-400">Out of Stock</p>
            ) : item?.variants?.length && item.variants.length > 0 ? (
              // FIX: Redirect to details page for products with variants
              <Link
                href={`/details?title=${productSlug}&pId=${item?.id}&slug=${item?.product_detail?.slug}`}
                className="block w-full text-center bg-yellow-500 hover:bg-yellow-600 text-white text-xs font-semibold py-2 rounded-full shadow-sm transition-colors"
              >
                View Options
              </Link>
            ) : !isInCart ? (
              <button
                onClick={handleAddToCart}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white text-xs font-semibold py-2 rounded-full shadow-sm transition-colors"
              >
                Add to Cart
              </button>
            ) : (
              <div className="flex items-center justify-between bg-gray-50 rounded-full px-2 py-1 border border-gray-200">
                <button
                  onClick={(e) => handleUpdateQuantity(-1, e)}
                  className="w-6 h-6 flex items-center justify-center bg-white rounded-full shadow text-gray-600 font-bold"
                >
                  -
                </button>
                <span className="text-sm font-bold text-gray-800">
                  {quantity}
                </span>
                <button
                  onClick={(e) => handleUpdateQuantity(1, e)}
                  className="w-6 h-6 flex items-center justify-center bg-yellow-500 text-white rounded-full shadow text-sm"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

  

      {/* Desktop Layout - Temu Style */}
      <div
        className="hidden md:flex flex-col group bg-white rounded-xl border border-gray-200 hover:border-rose-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 w-full h-full relative overflow-hidden"
        onMouseEnter={() => {
          setIsVideoPlaying(true);
          setVideoError(false);
        }}
        onMouseLeave={() => {
          setIsVideoPlaying(false);
          setShowSoundIcon(false);
        }}
      >
        {/* Media Container */}
        <Link
          href={`/details?title=${productSlug}&pId=${item?.id}&slug=${item?.product_detail?.slug}`}
          className="block relative w-full aspect-[4/5] bg-gray-50 overflow-hidden rounded-t-xl"
          onMouseMove={handleVideoAreaMouseMove}
        >
          {/* Video Overlay (Plays on Hover) */}
          {isVideoPlaying && videoUrlWithMute && !videoError && (
            <div className="absolute inset-0 z-20 bg-black flex items-center justify-center youtube-cover">
              <iframe
                ref={videoRef}
                src={videoUrlWithMute}
                className="w-full h-full object-cover pointer-events-none"
                allow="autoplay; encrypted-media; accelerometer; gyroscope; picture-in-picture"
                title="Product Video"
                onError={() => setVideoError(true)}
              />

              {/* Mute Toggle - Hidden when video is playing, shows briefly on interaction */}
              <button
                onClick={toggleMute}
                onMouseEnter={() => setShowSoundIcon(true)}
                className={`absolute bottom-3 right-3 z-30 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full transition-all duration-300 backdrop-blur-sm ${
                  showSoundIcon
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-90 pointer-events-none"
                }`}
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <FiVolumeX size={16} /> : <FiVolume2 size={16} />}
              </button>
            </div>
          )}

          {/* Main Image */}
          {/* Only show if video is NOT playing OR if there is no video */}
          {(!isVideoPlaying || !videoUrlWithMute || videoError) && (
            <div className="w-full h-full transition-opacity duration-300">
              <ProductImage
                product={mainImage}
                width={300}
                height={375}
                className="w-full h-full object-contain p-4 mix-blend-multiply"
              />
            </div>
          )}

          {/* Hover Actions (Top Right) */}
          <div className="absolute top-2 right-2 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsModalOpen(true);
              }}
              className="bg-white/90 backdrop-blur p-2 rounded-full shadow-md text-gray-600 hover:text-rose-600 hover:scale-110 transition"
              title="Quick View"
            >
              <FiEye size={16} />
            </button>
          </div>

          {/* Thumbnail Strip (Bottom Left) */}
          {(item?.product_images && item.product_images.length > 1) ||
          videoId ? (
            <div className="absolute bottom-2 left-2 z-10 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {/* Image Thumbnails */}
              {item?.product_images?.slice(0, 3).map((img, idx) => (
                <div
                  key={idx}
                  onMouseEnter={(e) => {
                    e.stopPropagation();
                    setIsVideoPlaying(false);
                    setMainImage(img.path);
                    setShowSoundIcon(false);
                  }}
                  className={`w-10 h-10 rounded-lg border-2 overflow-hidden cursor-pointer transition-all ${mainImage === img.path ? "border-rose-500 shadow-md" : "border-gray-200 hover:border-gray-400"}`}
                >
                  <ProductImage
                    product={img.path}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              {/* Video Thumbnail Icon */}
              {videoId && (
                <div
                  onMouseEnter={(e) => {
                    e.stopPropagation();
                    setIsVideoPlaying(true);
                    setShowSoundIcon(true);
                  }}
                  className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center cursor-pointer transition-all bg-gray-900/10 ${isVideoPlaying ? "border-rose-500 bg-rose-50 text-rose-600" : "border-gray-200 text-gray-400 hover:border-rose-400"}`}
                  title="Play Video"
                >
                  <FiYoutube size={18} />
                </div>
              )}
            </div>
          ) : null}
        </Link>

        {/* Content Section */}
        <div className="p-3 flex flex-col flex-1">
          {/* Price */}
          <div className="flex items-end gap-2 mb-1">
            <span className="text-xl font-bold text-rose-600">
              {currency} {salePrice}
            </span>

            {regularPrice && salePrice !== regularPrice && (
              <span className="text-sm text-gray-400 line-through mb-1">
                {currency} {regularPrice}
              </span>
            )}
          </div>

          {/* Title */}
          <Link
            href={`/details?title=${productSlug}&pId=${item?.id}&slug=${item?.product_detail?.slug}`}
            className="text-sm text-gray-800 font-medium line-clamp-2 h-5 leading-tight hover:text-rose-600 transition-colors "
          >
            {item?.name}
          </Link>
          {/*{variantDetails && (*/}
          {/*    <p className="text-[10px] text-gray-500 mt-0.5 line-clamp-1 italic mb-1">*/}
          {/*        {variantDetails}*/}
          {/*    </p>*/}
          {/*)}*/}

          {/* Add to Cart Button */}
          <div className="mt-auto pt-2 border-t border-gray-50">
            {isOutOfStock ? (
              <button
                disabled
                className="w-full py-2 rounded-lg bg-gray-100 text-gray-400 text-sm font-semibold cursor-not-allowed"
              >
                Out of Stock
              </button>
            ) : item?.variants?.length && item.variants.length > 0 ? (
              <Link
                href={`/details?title=${productSlug}&pId=${item.id}&slug=${item?.product_detail?.slug}`}
                className="block w-full text-center py-2 rounded-lg border-2 border-rose-500 text-rose-600 text-sm font-bold hover:bg-rose-50 transition-colors"
              >
                View Options
              </Link>
            ) : !isInCart ? (
              <button
                onClick={handleAddToCart}
                className="w-full py-2 rounded-lg bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-sm font-bold shadow-lg shadow-rose-200 hover:shadow-xl cursor-pointer hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
              >
                <GrCart className="text-base" />
                Add to Cart
              </button>
            ) : (
              <div className="flex items-center justify-between w-full bg-gray-50 border border-gray-200 rounded-lg p-1">
                <button
                  onClick={(e) => handleUpdateQuantity(-1, e)}
                  className="w-8 h-8 flex items-center justify-center bg-white rounded shadow-sm text-gray-600 hover:text-rose-600 font-bold"
                >
                  −
                </button>
                <span className="text-gray-900 font-bold">{quantity}</span>
                <button
                  onClick={(e) => handleUpdateQuantity(1, e)}
                  className="w-8 h-8 flex items-center justify-center bg-rose-500 text-white rounded shadow-sm hover:bg-rose-600 font-bold"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Modal */}
      {isModalOpen && (
        <ProductDetailsModal
          //@ts-ignore
          product={item}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
};

export default Card;
