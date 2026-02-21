/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, {
  useState,
  useEffect,
  Suspense,
  useCallback,
  useRef,
} from "react";
import { useSearchParams } from "next/navigation";
import { FiAlertTriangle, FiCpu, FiSmartphone, FiX } from "react-icons/fi";
import { IoStorefrontOutline } from "react-icons/io5";
import { CiDeliveryTruck } from "react-icons/ci";

import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import {
  fetchRelatedProducts,
  fetchSingleProduct,
} from "@/store/slices/homeSlice";
import ProductImage from "@/components/common/ProductImage";
import { addToCart } from "@/store/slices/cartSlice";

import toast from "react-hot-toast";
import Magnifier from "@/components/common/ImageMagnifier";
import Card from "@/components/common/Card";
import {
  FaBolt,
  FaEnvelope,
  FaGlobe,
  FaMapMarkerAlt,
  FaPhone,
  FaPhoneAlt,
  FaPlay,
  FaPlayCircle,
  FaShoppingBag,
} from "react-icons/fa";
import { viewCard } from "@/store/slices/viewSlice";
import { ProductWhatsApp } from "@/components/common/ShareProduct";
import UniversalVideoPlayer from "@/components/shareUi/videoPlayer";
import { Product } from "@/types";
import ShareProductButtons from "./ShareProductButtons";
import { createPortal } from "react-dom";

const ProductDetailsSkeleton = () => (
  <div className="container mx-auto md:px-8 md:py-12">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex flex-col-reverse gap-[15px] md:gap-4 md:flex-row animate-pulse">
        <div className="w-full md:w-[80%] h-[400px] bg-gray-200 rounded-lg"></div>
      </div>

      <div className="space-y-6">
        <div>
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-6 bg-gray-200 rounded w-1/2"></div>
        </div>

        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="flex gap-4">
              <div className="w-20 h-8 bg-gray-200 rounded"></div>
              <div className="flex-1 h-8 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="h-24 bg-gray-200 rounded-lg"></div>
          <div className="h-24 bg-gray-200 rounded-lg"></div>
        </div>

        <div className="flex gap-4">
          <div className="w-44 h-14 bg-gray-200 rounded-lg"></div>
          <div className="flex-1 h-14 bg-gray-200 rounded-lg"></div>
        </div>

        <div className="h-32 bg-gray-200 rounded-2xl"></div>
      </div>
    </div>

    <div className="mt-8">
      <div className="h-24 bg-gray-200 rounded-lg mb-6"></div>
      <div className="h-12 bg-gray-200 rounded w-3/4"></div>
    </div>
  </div>
);

const ProductDetailsContent = ({
  singleProduct,
  onClose,
}: {
  singleProduct: any;
  onClose: () => void;
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const locationState = useSelector((state: RootState) => state.location);
  const modalRef = useRef<HTMLDivElement>(null);
  const [currentStock, setCurrentStock] = useState<number>(0);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const [selectedAttributes, setSelectedAttributes] = useState<
    {
      id: number;
      value: string;
      name: string;
      variantId?: number;
    }[]
  >([]);
  const [isInCart, setIsInCart] = useState(false);
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const sameShop = useSelector((state: RootState) => state.cart.sameShop);
  const [selectedVariantImages, setSelectedVariantImages] = useState<any[]>([]);

  const checkStock = (variant?: any) => {
    if (!singleProduct) return 0;

    if (variant) {
      const variantStock = singleProduct.stock?.find(
        (s: { variant_id: any; product_id: any }) =>
          s.variant_id == variant.id && s.product_id == variant.product_id,
      );

      return variantStock?.available_quantity || 0;
    }

    // If no variant, return the main product stock
    const mainStock = singleProduct.stock?.find(
      (s: { variant_id: any; product_id: any }) =>
        !s.variant_id && s.product_id == singleProduct.id,
    );
    return mainStock?.available_quantity || 0;
  };

  useEffect(() => {
    if (selectedVariant == null) {
      setCurrentStock(0);
    }
  }, [selectedVariant]);

  // Add this useEffect to check cart status
  useEffect(() => {
    if (!singleProduct || !cartItems) return;

    const cartItem = cartItems.find((item) => {
      if (!item || !item.id) return false;

      const sameProduct = item.id == singleProduct.id;

      if (!selectedAttributes.length) return sameProduct;

      const currentAttributesKey = selectedAttributes
        .map((attr) => `${attr?.id}-${attr?.value}`)
        .filter(Boolean)
        .sort()
        .join("_");

      const itemAttributesKey = item.selectedAttributes
        ?.map((attr) => `${attr?.id}-${attr?.value}`)
        .filter(Boolean)
        .sort()
        .join("_");

      return sameProduct && currentAttributesKey == itemAttributesKey;
    });

    if (cartItem) {
      setIsInCart(true);
      setQuantity(cartItem.quantity || 1);
    } else {
      setIsInCart(false);
      setQuantity(1);
    }
  }, [singleProduct, cartItems, selectedAttributes]);

  const handleAttributeSelect = (attr: any) => {
    if (attr?.attribute_values) {
      const newAttribute = {
        id: attr.attribute_values.id,
        value: attr.attribute_values.value,
        name: attr.attribute_values.attributes?.name || "Attribute",
      };

      const updatedAttributes = [
        ...selectedAttributes.filter((a) => a.name !== newAttribute.name),
        newAttribute,
      ];

      if (singleProduct?.variants) {
        const matchingVariant = singleProduct.variants.find(
          (variant: { attribute_values: any[] }) => {
            const variantAttrs = variant?.attribute_values?.map((av) => ({
              id: av.id,
              value: av.value,
              name: av?.attributes?.name,
            }));

            return (
              updatedAttributes.every((attr) =>
                variantAttrs?.some(
                  (va) => va.name == attr.name && va.value == attr.value,
                ),
              ) && variantAttrs?.length == updatedAttributes.length
            );
          },
        );
        setSelectedVariant(matchingVariant || null);
        setCurrentStock(checkStock(matchingVariant || null));

        const attributesWithVariantId = updatedAttributes.map((attr) => ({
          ...attr,
          variantId: matchingVariant?.id,
        }));

        setSelectedAttributes(attributesWithVariantId);

        if (newAttribute.name.toLowerCase() == "color") {
          setSelectedColor(newAttribute.value);
        }
      }
    }
  };

  const getVariantImages = (variantId: number | null) => {
    return (
      singleProduct?.product_images?.filter(
        (img: any) => img.product_variant_id == variantId,
      ) || []
    );
  };

  const handleAddToCart = () => {
    if (!singleProduct) return;
    if (isInCart) return;

    const hasAttributes =
      singleProduct?.variants && singleProduct.variants.length > 0;

    if (hasAttributes && !selectedVariant) {
      toast.error("Please select all product options");
      return;
    }

    if (currentStock <= 0) {
      toast.error("Product is out of stock");
      return;
    }

    if (quantity > currentStock) {
      toast.error(`Only ${currentStock} items available`);
      return;
    }

    const cartItemKey = hasAttributes
      ? `${singleProduct.id}_${selectedAttributes
          .map((attr) => `${attr.id}-${attr.value}-${attr.variantId}`)
          .sort()
          .join("_")}`
      : `${singleProduct.id}`;

    dispatch(
      addToCart({
        ...singleProduct,
        quantity: quantity,
        selectedAttributes: selectedAttributes,
        selectedVariantId: selectedVariant?.id,
        cartItemKey,
        product_detail: {
          ...(singleProduct?.product_detail || {}),
          sale_price: selectedVariant
            ? selectedVariant.sale_price
            : singleProduct?.product_detail?.sale_price,
          regular_price: selectedVariant
            ? selectedVariant.regular_price
            : singleProduct?.product_detail?.regular_price,
        },
      }),
    );
    setIsInCart(true);
  };

  // Update quantity handlers
  const incrementQuantity = () => {
    const newQuantity = quantity + 1;
    setQuantity(newQuantity);
    if (singleProduct && isInCart) {
      dispatch(
        addToCart({
          ...singleProduct,
          quantity: newQuantity,
          selectedAttributes: selectedAttributes,
          selectedVariantId: selectedVariant?.id,
        }),
      );
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      const newQuantity = quantity - 1;
      setQuantity(newQuantity);
      if (singleProduct && isInCart) {
        dispatch(
          addToCart({
            ...singleProduct,
            quantity: newQuantity,
            selectedAttributes: selectedAttributes,
            selectedVariantId: selectedVariant?.id,
          }),
        );
      }
    }
  };

  useEffect(() => {
    if (!singleProduct?.product_images) return;

    let vImages: any[] = [];

    // Priority 1: Use images of the fully matched variant
    if (selectedVariant) {
      vImages = singleProduct.product_images.filter(
        (img: any) =>
          String(img.product_variant_id) === String(selectedVariant.id),
      );
    }

    // Priority 2: If no variant images or no full match, use images of the selected attributes (e.g. Color)
    if (vImages.length === 0 && selectedAttributes.length > 0) {
      for (const attr of selectedAttributes) {
        const attrImages = singleProduct.product_images.filter(
          (img: any) => String(img.attribute_value_id) === String(attr.id),
        );
        if (attrImages.length > 0) {
          vImages = attrImages;
          break;
        }
      }
    }

    setSelectedVariantImages(vImages);

    // Logic to show selected variant/attribute image on the main display
    if (vImages.length > 0) {
      const baseImages =
        singleProduct.product_images.filter(
          (img: any) => !img.product_variant_id,
        ) || [];
      const allGalleryImages = [...baseImages, ...vImages];
      const firstImgPath = vImages[0].path;
      const newIndex = allGalleryImages.findIndex(
        (img) => img.path === firstImgPath,
      );

      if (newIndex !== -1) {
        setSelectedImage(newIndex);
      }
    }
  }, [selectedVariant, selectedAttributes, singleProduct]);

  useEffect(() => {
    if (singleProduct?.variants && singleProduct.variants.length > 0) {
      const lowestVariant = singleProduct.variants.reduce(
        (min: any, curr: any) =>
          Number(curr.sale_price) < Number(min.sale_price) ? curr : min,
      );

      setSelectedVariant(lowestVariant);
      setCurrentStock(checkStock(lowestVariant));

      const attributes = lowestVariant?.attribute_values?.map((av: any) => ({
        id: av.id,
        value: av.value,
        name: av.attributes.name,
        variantId: lowestVariant.id,
      }));

      setSelectedAttributes(attributes);

      const colorAttribute = attributes.find(
        (attr: { name: string }) => attr.name.toLowerCase() == "color",
      );
      if (colorAttribute) {
        setSelectedColor(colorAttribute.value);
      }
    } else {
      setCurrentStock(checkStock());
    }
  }, [singleProduct]);

  const [showFull, setShowFull] = useState(false);
  const [plainText, setPlainText] = useState("");
  const [shortText, setShortText] = useState("");

  const characterLimit = 300;

  useEffect(() => {
    if (singleProduct?.product_detail?.key_features) {
      const tempElement = document.createElement("div");
      tempElement.innerHTML = singleProduct.product_detail.key_features;
      const textContent =
        tempElement.textContent || tempElement.innerText || "";
      setPlainText(textContent);
      setShortText(textContent.slice(0, characterLimit));
    }
  }, [singleProduct]);

  const getCurrentProductLink = () => {
    if (!singleProduct) return "";

    const baseUrl = window.location.origin;
    const productSlug =
      singleProduct.slug ||
      singleProduct.name?.toLowerCase().replace(/\s+/g, "-");
    const productId = singleProduct.id;

    return `${baseUrl}/details?title=${productSlug}&pId=${productId}&slug=${productSlug}`;
  };

  useEffect(() => {
    if (singleProduct && singleProduct.id) {
      //@ts-ignore
      dispatch(viewCard(singleProduct));
    }
  }, [dispatch, singleProduct]);

  if (!singleProduct) {
    return <ProductDetailsSkeleton />;
  }

  // Add outside click handler
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div
        ref={modalRef}
        className="bg-white rounded-3xl max-w-[90%] max-h-[90vh] overflow-y-auto w-full shadow-2xl my-8"
      >
        {/* Header with close button */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 md:p-6 flex justify-between items-center z-10 rounded-t-3xl">
          <h2 className="text-lg md:text-xl font-bold text-gray-800 line-clamp-1">
            {singleProduct?.name}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
          >
            <FiX className="w-5 h-5 md:w-6 md:h-6 text-gray-600" />
          </button>
        </div>

        <div className="p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Left - Image Gallery */}
            <div>
              <div className="flex flex-col-reverse items-center">
                {/* Thumbnails */}
                <div className="w-full mt-4">
                  <div className="flex gap-2 flex-wrap items-center justify-center">
                    {[
                      ...(singleProduct?.product_images?.filter(
                        (image: any) => !image.product_variant_id,
                      ) || []),
                      ...selectedVariantImages,
                    ].map((image: any, index: number) => (
                      <div
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`relative flex-shrink-0 w-14 h-14 md:w-16 md:h-16 border-2 rounded-lg overflow-hidden transition-all duration-200 hover:opacity-80 cursor-pointer ${
                          selectedImage == index
                            ? "border-blue-500 shadow-md ring-2 ring-blue-200"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <ProductImage
                          product={image?.path}
                          width={64}
                          height={64}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Main Image */}
                <div className="w-full bg-gray-50 rounded-2xl p-4">
                  <div className="relative w-full md:max-w-[500px] mx-auto rounded-lg">
                    <ProductImage
                      product={
                        [
                          ...(singleProduct?.product_images?.filter(
                            (image: any) => !image.product_variant_id,
                          ) || []),
                          ...selectedVariantImages,
                        ][selectedImage]?.path || ""
                      }
                      width={400}
                      height={400}
                      className="w-full h-full object-contain md:hidden"
                    />
                    <div className="hidden md:!block rounded">
                      <Magnifier
                        src={
                          [
                            ...(singleProduct?.product_images?.filter(
                              (image: any) => !image.product_variant_id,
                            ) || []),
                            ...selectedVariantImages,
                          ][selectedImage]?.path || ""
                        }
                        width={520}
                        height={450}
                        zoomLevel={1.6}
                        magnifierSize={170}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Details */}
            <div className="flex flex-col p-3">
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-gray-800">
                  {singleProduct?.name}
                </h1>

                <div>
                  {singleProduct?.product_detail?.key_features && (
                    <div>
                      <h4 className="pb-2 mt-4 text-pink-500 font-bold">
                        Key Features
                      </h4>
                      <div
                        className="text-sm text-gray-600"
                        dangerouslySetInnerHTML={{
                          __html: singleProduct.product_detail.key_features,
                        }}
                      ></div>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <h5 className="font-bold text-lg">Price:</h5>
                  <span className="text-2xl md:text-3xl font-bold text-blue-600">
                    {selectedVariant && singleProduct?.variants?.length > 0
                      ? selectedVariant.sale_price
                      : singleProduct?.product_detail?.sale_price}{" "}
                    {singleProduct?.product_detail?.currency_code || "AED"}
                  </span>

                  {selectedVariant && singleProduct?.variants?.length > 0
                    ? Number(selectedVariant.discount_price) > 0 &&
                      Number(selectedVariant.discount_price) !==
                        Number(selectedVariant.sale_price) && (
                        <span className="text-lg text-gray-400 line-through">
                          {selectedVariant.regular_price}{" "}
                          {singleProduct?.product_detail?.currency_code ||
                            "AED"}
                        </span>
                      )
                    : Number(singleProduct?.product_detail?.regular_price) >
                        0 &&
                      Number(singleProduct?.product_detail?.regular_price) !==
                        Number(singleProduct?.product_detail?.sale_price) && (
                        <span className="text-lg text-gray-400 line-through">
                          {singleProduct?.product_detail?.regular_price}{" "}
                          {singleProduct?.product_detail?.currency_code ||
                            "AED"}
                        </span>
                      )}
                </div>
              </div>

              {/* Add stock status display */}
              <div className="my-4">
                <span
                  className={`text-sm font-medium px-3 py-1 rounded-full ${currentStock > 0 ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}
                >
                  {currentStock > 0 ? (
                    <>✓ In Stock ({currentStock} available)</>
                  ) : (
                    <>✗ Out of Stock</>
                  )}
                </span>
              </div>

              {/* Attributes */}
              {singleProduct?.variants && singleProduct.variants.length > 0 && (
                <div className="space-y-4">
                  {Object.entries(
                    singleProduct?.variants?.reduce(
                      (groups: any, variant: any) => {
                        variant.attribute_values.forEach((av: any) => {
                          const attrName = av.attributes.name;
                          const uniqueKey = `${av.value}_${av.id}`;

                          if (!groups[attrName]) {
                            groups[attrName] = new Map();
                          }
                          if (!groups[attrName].has(uniqueKey)) {
                            const variantImages =
                              singleProduct.product_images?.filter(
                                (img: any) => {
                                  const isAttributeImage =
                                    img.attribute_value_id == av.id;
                                  const isVariantImage =
                                    variant.attribute_values.some(
                                      (value: any) =>
                                        value.id == av.id &&
                                        img.product_variant_id == variant.id,
                                    );
                                  return isAttributeImage || isVariantImage;
                                },
                              ) || [];

                            groups[attrName].set(uniqueKey, {
                              id: av.id,
                              value: av.value,
                              name: av.attributes.name,
                              variantId: variant.id,
                              variantImages: variantImages,
                            });
                          }
                        });
                        return groups;
                      },
                      {},
                    ),
                    //@ts-ignore
                  ).map(
                    ([attrName, attrValuesMap]: [string, Map<string, any>]) => {
                      const attrValues = Array.from(attrValuesMap.values());
                      const isColorAttribute =
                        attrName.toLowerCase() == "color";

                      return (
                        <div
                          key={attrName}
                          className="flex items-start gap-4 my-2"
                        >
                          <label className="min-w-[60px] text-gray-600 font-medium pt-2">
                            {attrName}:
                          </label>
                          <div className="flex flex-wrap gap-3">
                            {attrValues.map((attr: any) => {
                              const isSelected = selectedAttributes.some(
                                (a) =>
                                  a.value == attr.value && a.name == attr.name,
                              );

                              return (
                                <button
                                  key={attr.id}
                                  onClick={() => {
                                    if (isSelected) {
                                      setSelectedAttributes((prev) =>
                                        prev.filter(
                                          (a) =>
                                            !(
                                              a.value == attr.value &&
                                              a.name == attr.name
                                            ),
                                        ),
                                      );
                                      setSelectedVariant(null);
                                    } else {
                                      handleAttributeSelect({
                                        attribute_values: {
                                          id: attr.id,
                                          value: attr.value,
                                          attributes: {
                                            name: attr.name,
                                          },
                                        },
                                      });

                                      // Only update main image for color attributes
                                      if (
                                        isColorAttribute &&
                                        attr.variantImages &&
                                        attr.variantImages.length > 0
                                      ) {
                                        const mainImagePath =
                                          attr.variantImages[0].path;
                                        const mainImageIndex =
                                          singleProduct.product_images!.findIndex(
                                            (img: any) =>
                                              img.path == mainImagePath,
                                          );
                                        if (mainImageIndex !== -1) {
                                          setSelectedImage(mainImageIndex);
                                        }
                                      }
                                    }
                                  }}
                                  className={`${
                                    isColorAttribute
                                      ? `relative w-12 h-12 rounded-lg border-2 overflow-hidden transition-all ${
                                          isSelected
                                            ? "ring-2 ring-offset-2 ring-blue-500 scale-110"
                                            : "hover:scale-105"
                                        }`
                                      : "px-4 py-2 border-2 rounded-lg hover:border-blue-500 text-gray-700 transition-all"
                                  } ${isSelected && !isColorAttribute ? "border-blue-500 bg-blue-500 text-white" : ""}`}
                                  aria-label={attr.value}
                                >
                                  {isColorAttribute ? (
                                    attr.variantImages &&
                                    attr.variantImages.length > 0 ? (
                                      <ProductImage
                                        product={attr.variantImages[0].path}
                                        width={48}
                                        height={48}
                                        className="w-full h-full object-cover"
                                      />
                                    ) : (
                                      <div
                                        className={`w-full h-full ${
                                          attr.value.toLowerCase() == "red"
                                            ? "bg-red-600"
                                            : attr.value.toLowerCase() == "blue"
                                              ? "bg-blue-600"
                                              : attr.value.toLowerCase() ==
                                                  "green"
                                                ? "bg-green-600"
                                                : attr.value.toLowerCase() ==
                                                    "yellow"
                                                  ? "bg-yellow-400"
                                                  : attr.value.toLowerCase() ==
                                                      "orange"
                                                    ? "bg-orange-500"
                                                    : attr.value.toLowerCase() ==
                                                        "purple"
                                                      ? "bg-purple-600"
                                                      : attr.value.toLowerCase() ==
                                                          "pink"
                                                        ? "bg-pink-400"
                                                        : attr.value.toLowerCase() ==
                                                            "brown"
                                                          ? "bg-amber-900"
                                                          : attr.value.toLowerCase() ==
                                                              "black"
                                                            ? "bg-black"
                                                            : attr.value.toLowerCase() ==
                                                                "white"
                                                              ? "bg-white border-gray-300"
                                                              : attr.value.toLowerCase() ==
                                                                    "gray" ||
                                                                  attr.value.toLowerCase() ==
                                                                    "grey"
                                                                ? "bg-gray-400"
                                                                : "bg-gray-200"
                                        }`}
                                      />
                                    )
                                  ) : (
                                    attr.value
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    },
                  )}
                </div>
              )}

              {/* Quantity + Add to Cart */}
              <div className="flex flex-col md:flex-row gap-3 mt-6">
                <div className="flex items-center justify-center border-2 border-gray-200 rounded-xl bg-gray-50 md:w-44 h-14">
                  <button
                    disabled={quantity == 1 || currentStock <= 0}
                    onClick={decrementQuantity}
                    className={`text-2xl px-4 font-bold ${quantity == 1 || currentStock <= 0 ? "text-gray-300" : "text-gray-700 hover:text-blue-600"}`}
                  >
                    -
                  </button>
                  <span className="px-8 font-bold text-gray-900">
                    {quantity}
                  </span>
                  <button
                    disabled={currentStock <= 0 || quantity >= currentStock}
                    onClick={incrementQuantity}
                    className={`text-2xl px-4 font-bold ${currentStock <= 0 || quantity >= currentStock ? "text-gray-300" : "text-gray-700 hover:text-blue-600"}`}
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  disabled={currentStock <= 0}
                  className={`flex-1 !cursor-pointer py-3 px-4 rounded-xl font-bold text-white transition-all ${
                    currentStock <= 0
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-yellow-500 to-orange-500 hover:shadow-lg hover:scale-[1.02]"
                  }`}
                >
                  {currentStock <= 0
                    ? "Out of Stock"
                    : isInCart
                      ? "Update Cart"
                      : "Add to Cart"}
                </button>

                <ProductWhatsApp
                  phoneNumber={`${singleProduct?.whatsapp_button || ""}`}
                  productName={singleProduct?.name || ""}
                  productUrl={getCurrentProductLink()}
                  productPrice={`${
                    selectedVariant && singleProduct?.variants?.length > 0
                      ? selectedVariant.sale_price
                      : singleProduct?.product_detail?.sale_price
                  } ${singleProduct?.product_detail?.currency_code || "AED"}`}
                  productId={singleProduct?.id?.toString() || ""}
                  customMessage="Please provide more details about this product."
                  variant="button"
                  buttonText="WhatsApp"
                  className="text-sm"
                />
              </div>

              {/* Shop Info */}
              <div className="flex border-2 border-gray-100 p-4 rounded-2xl flex-col md:flex-row gap-4 md:gap-0 justify-between mt-4 bg-gray-50">
                <div className="flex items-center gap-3">
                  <IoStorefrontOutline className="text-4xl md:text-5xl text-gray-500 p-3 bg-white rounded-xl shadow-sm" />
                  <div>
                    <h4 className="text-sm text-gray-500 font-medium">Shop</h4>
                    <h4 className="font-bold text-base text-gray-800">
                      {singleProduct?.shop?.site_name}
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductDetailsModal = ({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  if (!mounted) return null;

  // Use createPortal to render modal at body level - this ensures proper z-index stacking
  return createPortal(
    <Suspense fallback={<ProductDetailsSkeleton />}>
      <ProductDetailsContent singleProduct={product} onClose={onClose} />
    </Suspense>,
    document.body,
  );
};

export default ProductDetailsModal;
