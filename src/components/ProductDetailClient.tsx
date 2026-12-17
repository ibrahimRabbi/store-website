"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Maximize2,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from "lucide-react";
import { formatBDT, type Product } from "@/data/catalog";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addItem } = useCart();

  // Image carousel state (4 images per product in 4/3 ratio)
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Variation state
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);

  // Modals & tabs state
  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "size-chart" | "additional" | "reviews">(
    "description"
  );
  const [openQaIdx, setOpenQaIdx] = useState<number | null>(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const savings =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice - product.price
      : 0;

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  function handleAddToCart() {
    addItem(product, {
      color: selectedColor.name,
      colorHex: selectedColor.hex,
      size: selectedSize,
      quantity,
      openCart: true,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  }

  function handleBuyNow() {
    addItem(product, {
      color: selectedColor.name,
      colorHex: selectedColor.hex,
      size: selectedSize,
      quantity,
      openCart: false,
    });
    router.push("/checkout");
  }

  function nextImage() {
    setActiveImageIdx((prev) => (prev + 1) % product.images.length);
  }

  function prevImage() {
    setActiveImageIdx((prev) => (prev - 1 + product.images.length) % product.images.length);
  }

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6 sm:py-9 pb-24 md:pb-14">
      {/* Breadcrumb matching YesFashionsBD */}
      <nav className="text-[13px] text-[#5a5f72] flex flex-wrap items-center gap-2 mb-6">
        <Link href="/" className="hover:text-[#dc143c] transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/products?category=${product.categorySlug}`}
          className="hover:text-[#dc143c] transition-colors"
        >
          {product.categoryName}
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#181b29] truncate">{product.title}</span>
      </nav>

      {/* Main 2-Column Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-11 items-start">
        {/* LEFT COLUMN: Fancy 4-Image Carousel in 4/3 Aspect Ratio */}
        <div className="lg:col-span-6 space-y-3.5 lg:sticky lg:top-[140px]">
          <div className="relative rounded-2xl overflow-hidden border border-[#e7e9ef] bg-[#f1f2f5] group">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={product.images[activeImageIdx]?.url}
                alt={product.images[activeImageIdx]?.label ?? product.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-zoom-in"
                onClick={() => setLightboxOpen(true)}
              />
            </div>

            {/* Discount / Status Badge */}
            {discountPct > 0 ? (
              <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-lg bg-[#dc143c] text-white text-[13px] font-bold shadow-sm">
                −{discountPct}% OFF
              </span>
            ) : (
              product.badge && (
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-lg bg-[#181b29] text-white text-[13px] font-bold shadow-sm">
                  {product.badge}
                </span>
              )
            )}

            {/* Zoom & Image Counter Pills */}
            <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-[#181b29]/80 text-white text-[12px] font-semibold backdrop-blur-xs">
                {activeImageIdx + 1} / {product.images.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Zoom image"
                className="w-8 h-8 rounded-lg bg-white/90 hover:bg-[#dc143c] hover:text-white text-[#181b29] grid place-items-center shadow-xs transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Carousel Angle Tag */}
            <div className="absolute bottom-3.5 left-3.5 px-3 py-1 rounded-lg bg-white/90 backdrop-blur-xs text-[12px] font-semibold text-[#181b29] shadow-xs">
              {product.images[activeImageIdx]?.label}
            </div>

            {/* Prev / Next Arrows */}
            <button
              type="button"
              onClick={prevImage}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-[#dc143c] hover:text-white text-[#181b29] grid place-items-center shadow-md transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-[#dc143c] hover:text-white text-[#181b29] grid place-items-center shadow-md transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* 4 Thumbnail Items (4/3 aspect) */}
          <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
            {product.images.map((img, idx) => {
              const isSelected = idx === activeImageIdx;
              return (
                <button
                  key={`${img.label}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative rounded-xl overflow-hidden border-2 transition-all cursor-pointer text-left ${
                    isSelected
                      ? "border-[#dc143c] ring-2 ring-[#dc143c]/25"
                      : "border-[#e7e9ef] opacity-80 hover:opacity-100 hover:border-[#181b29]"
                  }`}
                >
                  <div className="aspect-[4/3] w-full bg-[#f1f2f5]">
                    <img
                      src={img.url}
                      alt={img.label}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="block px-1.5 py-1 text-[10.5px] font-semibold text-[#181b29] bg-white truncate text-center">
                    View {idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Details, Color Swatches, Size Selector, Size Chart & Actions */}
        <div className="lg:col-span-6 space-y-5">
          {/* Category, SKU & Live Viewers Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Link
                href={`/products?category=${product.categorySlug}`}
                className="px-3 py-1 rounded-full bg-[#fff1f3] text-[#dc143c] text-[12px] font-bold hover:bg-[#ffe4e8] transition-colors"
              >
                {product.categoryName}
              </Link>
              <span className="text-[12.5px] font-medium text-[#5a5f72]">
                SKU: <strong className="text-[#181b29]">{product.sku}</strong>
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#181b29]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#dc143c] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#dc143c]" />
              </span>
              <Eye className="w-3.5 h-3.5 text-[#5a5f72]" />
              <span>
                <b>{product.viewers}</b> viewing right now
              </span>
            </div>
          </div>

          {/* Product Title */}
          <h1 className="font-[family-name:var(--font-poppins)] text-[22px] sm:text-[28px] font-bold leading-snug text-[#181b29]">
            {product.title}
          </h1>

          {/* Rating & Stock Status */}
          <div className="flex flex-wrap items-center gap-4 text-[13.5px]">
            <button
              type="button"
              onClick={() => setActiveTab("reviews")}
              className="inline-flex items-center gap-1.5 text-[#181b29] hover:text-[#dc143c] cursor-pointer"
            >
              <span className="inline-flex items-center gap-0.5 text-[#f59e0b]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </span>
              <span className="font-bold">{product.rating}</span>
              <span className="text-[#5a5f72]">({product.reviewCount} reviews)</span>
            </button>
            <span className="text-[#e7e9ef]">|</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
              <Check className="w-4 h-4" />
              In Stock ({product.stockCount} available)
            </span>
          </div>

          {/* Price Block matching YesFashionsBD */}
          <div className="p-4 rounded-2xl bg-[#f8f9fb] border border-[#e7e9ef] flex flex-wrap items-baseline gap-3">
            <span className="text-[28px] sm:text-[32px] font-extrabold text-[#dc143c] tabular-nums">
              {formatBDT(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <s className="text-[17px] text-[#5a5f72] tabular-nums">
                {formatBDT(product.originalPrice)}
              </s>
            )}
            {savings > 0 && (
              <span className="px-2.5 py-1 rounded-lg bg-[#fff1f3] border border-[#f9cbd4] text-[#dc143c] text-[12.5px] font-bold">
                Save {formatBDT(savings)} ({discountPct}%)
              </span>
            )}
          </div>

          {/* Short Description */}
          <p className="text-[14.5px] text-[#5a5f72] leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Fabric & Fit Quick Chips */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13px]">
            <div className="px-3.5 py-2.5 rounded-xl border border-[#e7e9ef] bg-white">
              <span className="block text-[11px] uppercase tracking-wider font-bold text-[#5a5f72]">
                Fabric
              </span>
              <span className="font-semibold text-[#181b29]">{product.fabric}</span>
            </div>
            <div className="px-3.5 py-2.5 rounded-xl border border-[#e7e9ef] bg-white">
              <span className="block text-[11px] uppercase tracking-wider font-bold text-[#5a5f72]">
                Fit &amp; Silhouette
              </span>
              <span className="font-semibold text-[#181b29]">{product.fit}</span>
            </div>
          </div>

          {/* COLOR SELECTOR matching .yfc-opt */}
          <div className="space-y-2.5 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-[14px] text-[#5a5f72]">
                Color: <strong className="text-[#181b29]">{selectedColor.name}</strong>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {product.colors.map((color) => {
                const isSelected = selectedColor.name === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    aria-pressed={isSelected}
                    title={color.name}
                    className={`group flex items-center gap-2 px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#dc143c] bg-[#fff1f3]/70 ring-1 ring-[#dc143c]"
                        : "border-[#d3d7e0] bg-white hover:border-[#181b29]"
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-black/20 grid place-items-center shrink-0"
                      style={{ backgroundColor: color.hex }}
                    >
                      {isSelected && (
                        <Check
                          className={`w-3 h-3 ${
                            color.hex.toLowerCase().startsWith("#f") ||
                            color.hex.toLowerCase() === "#ffffff"
                              ? "text-[#181b29]"
                              : "text-white"
                          }`}
                        />
                      )}
                    </span>
                    <span className="text-[13px] font-semibold text-[#181b29]">{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SIZE SELECTOR + SIZE GUIDE BUTTON matching .yf-bar & .yfc-opt */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[14px] text-[#5a5f72]">
                Size: <strong className="text-[#181b29]">{selectedSize}</strong>
              </span>
              <button
                type="button"
                onClick={() => setSizeModalOpen(true)}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#dc143c] hover:underline underline-offset-4 cursor-pointer"
              >
                <Ruler className="w-4 h-4" />
                <span>Size Chart / Guide</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={isSelected}
                    className={`min-w-[52px] h-10 px-4 rounded-xl border text-[13.5px] font-bold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#181b29] border-[#181b29] text-white shadow-xs"
                        : "bg-white border-[#d3d7e0] text-[#181b29] hover:border-[#dc143c] hover:text-[#dc143c]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* QUANTITY + ADD TO CART + BUY NOW matching .yf-pdp-actions */}
          <div className="pt-2 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              {/* Quantity Stepper */}
              <div className="sm:col-span-4 grid grid-cols-3 h-12 border border-[#d3d7e0] rounded-xl bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="grid place-items-center text-[#181b29] hover:bg-[#f1f2f5] transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="grid place-items-center text-[15px] font-bold text-[#181b29] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                  aria-label="Increase quantity"
                  className="grid place-items-center text-[#181b29] hover:bg-[#f1f2f5] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add to Cart */}
              <button
                type="button"
                onClick={handleAddToCart}
                className="sm:col-span-8 h-12 px-5 rounded-xl border-2 border-[#181b29] bg-white hover:bg-[#181b29] hover:text-white text-[#181b29] text-[15px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>

            {/* Primary Proceed to Order / Buy Now CTA */}
            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full h-13 px-6 rounded-xl bg-[#dc143c] hover:bg-[#b81031] text-white text-[15.5px] font-bold shadow-lg shadow-[#dc143c]/25 transition-colors cursor-pointer"
            >
              Buy Now — Proceed to Order ({formatBDT(product.price * quantity)})
            </button>

            <a
              href={`https://wa.me/8801767494400?text=${encodeURIComponent(
                `Hi YesFashionsBD! I'd like to inquire/order: ${product.title} (Color: ${selectedColor.name}, Size: ${selectedSize}, Qty: ${quantity})`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 px-5 rounded-xl border border-emerald-600/30 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask / Order on WhatsApp</span>
            </a>
          </div>

          {/* Delivery & Payment Guarantees matching YesFashionsBD */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="flex items-start gap-3 p-3.5 rounded-2xl border border-[#e7e9ef] bg-white">
              <Truck className="w-5 h-5 text-[#dc143c] shrink-0 mt-0.5" />
              <div>
                <p className="text-[13.5px] font-bold text-[#181b29]">Delivery ৳60 to ৳130</p>
                <p className="text-[12px] text-[#5a5f72]">
                  Inside Dhaka ৳60 (1–3 days) • Outside Dhaka ৳130
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3.5 rounded-2xl border border-[#e7e9ef] bg-white">
              <ShieldCheck className="w-5 h-5 text-[#dc143c] shrink-0 mt-0.5" />
              <div>
                <p className="text-[13.5px] font-bold text-[#181b29]">Flexible Payment</p>
                <p className="text-[12px] text-[#5a5f72]">
                  Cash on Delivery, bKash, or Card at checkout
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inline Size Chart + Description + Q&A + Reviews Tabs */}
      <section className="mt-12 pt-8 border-t border-[#e7e9ef]">
        <div className="flex flex-wrap gap-2 border-b border-[#e7e9ef] pb-3 mb-6">
          {[
            { id: "description", label: "Description" },
            { id: "size-chart", label: "Size Chart" },
            { id: "additional", label: "Additional Information" },
            { id: "reviews", label: `Reviews (${product.reviews.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-2 rounded-xl text-[14px] font-bold transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#dc143c] text-white"
                  : "bg-[#f8f9fb] text-[#181b29] hover:bg-[#fff1f3] hover:text-[#dc143c]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "description" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-[family-name:var(--font-poppins)] text-[20px] font-bold text-[#181b29]">
                Product Overview
              </h2>
              {product.description.map((para, i) => (
                <p key={i} className="text-[15px] text-[#5a5f72] leading-relaxed">
                  {para}
                </p>
              ))}
              <ul className="space-y-2 pt-2">
                {product.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-[14.5px] text-[#181b29]">
                    <span className="w-5 h-5 rounded-full bg-[#fff1f3] text-[#dc143c] grid place-items-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Q&A Accordion matching YesFashionsBD */}
            <div className="lg:col-span-5">
              <h3 className="text-[17px] font-bold text-[#181b29] mb-3">
                Questions &amp; Answers
              </h3>
              <div className="space-y-2.5">
                {(product.qa.length > 0
                  ? product.qa
                  : [
                      {
                        question: "Is size exchange available if it doesn't fit?",
                        answer:
                          "Yes! You can exchange sizes within 2 days of receiving your parcel as long as tags are intact.",
                      },
                      {
                        question: "Do you offer Cash on Delivery outside Dhaka?",
                        answer:
                          "Yes, Cash on Delivery is available across all 64 districts of Bangladesh.",
                      },
                    ]
                ).map((item, idx) => (
                  <div
                    key={item.question}
                    className="rounded-2xl border border-[#e7e9ef] bg-[#f8f9fb] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenQaIdx(openQaIdx === idx ? null : idx)}
                      className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 text-[14px] font-bold text-[#181b29] cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          openQaIdx === idx ? "rotate-180 text-[#dc143c]" : ""
                        }`}
                      />
                    </button>
                    {openQaIdx === idx && (
                      <div className="px-4 pb-3.5 text-[13.5px] text-[#5a5f72] leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "size-chart" && (
          <div className="max-w-[760px]">
            <h2 className="font-[family-name:var(--font-poppins)] text-[20px] font-bold text-[#181b29] mb-2">
              {product.categoryName} Size Chart (Inches)
            </h2>
            <p className="text-[14px] text-[#5a5f72] mb-4">
              Measurements reflect garment dimensions. If you are between sizes, we recommend
              choosing one size up for a relaxed fit.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-[#e7e9ef]">
              <table className="w-full text-left text-[14px]">
                <thead className="bg-[#181b29] text-white">
                  <tr>
                    <th className="px-4 py-3 font-bold">Size</th>
                    {product.sizeChartColumns.map((col) => (
                      <th key={col} className="px-4 py-3 font-bold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e7e9ef] bg-white">
                  {product.sizeChart.map((row) => (
                    <tr key={row.size} className="hover:bg-[#fff1f3]/50">
                      <td className="px-4 py-3 font-bold text-[#dc143c]">{row.size}</td>
                      {product.sizeChartColumns.map((col) => (
                        <td key={col} className="px-4 py-3 text-[#181b29] font-medium">
                          {row.measurements[col]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "additional" && (
          <div className="max-w-[680px] rounded-2xl border border-[#e7e9ef] overflow-hidden">
            <table className="w-full text-left text-[14px]">
              <tbody className="divide-y divide-[#e7e9ef]">
                <tr className="bg-[#f8f9fb]">
                  <th className="px-4 py-3 font-bold text-[#181b29] w-44">Category</th>
                  <td className="px-4 py-3 text-[#5a5f72]">{product.categoryName}</td>
                </tr>
                <tr>
                  <th className="px-4 py-3 font-bold text-[#181b29]">Fabric</th>
                  <td className="px-4 py-3 text-[#5a5f72]">{product.fabric}</td>
                </tr>
                <tr className="bg-[#f8f9fb]">
                  <th className="px-4 py-3 font-bold text-[#181b29]">Fit</th>
                  <td className="px-4 py-3 text-[#5a5f72]">{product.fit}</td>
                </tr>
                <tr>
                  <th className="px-4 py-3 font-bold text-[#181b29]">Occasion</th>
                  <td className="px-4 py-3 text-[#5a5f72]">{product.occasion}</td>
                </tr>
                <tr className="bg-[#f8f9fb]">
                  <th className="px-4 py-3 font-bold text-[#181b29]">Available Colors</th>
                  <td className="px-4 py-3 text-[#5a5f72]">
                    {product.colors.map((c) => c.name).join(", ")}
                  </td>
                </tr>
                <tr>
                  <th className="px-4 py-3 font-bold text-[#181b29]">Available Sizes</th>
                  <td className="px-4 py-3 text-[#5a5f72]">{product.sizes.join(", ")}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-4 max-w-[760px]">
            {product.reviews.length === 0 ? (
              <p className="text-[14.5px] text-[#5a5f72]">
                Verified customer rating: <strong>{product.rating}/5</strong> across{" "}
                {product.reviewCount} orders.
              </p>
            ) : (
              product.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-4 rounded-2xl border border-[#e7e9ef] bg-[#f8f9fb] space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[14.5px] font-bold text-[#181b29]">
                      {rev.author}{" "}
                      <span className="text-[12.5px] font-normal text-[#5a5f72]">
                        • {rev.location}
                      </span>
                    </p>
                    <span className="text-[12px] text-[#5a5f72]">{rev.date}</span>
                  </div>
                  <div className="flex items-center gap-0.5 text-[#f59e0b]">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-[14px] text-[#181b29]">{rev.comment}</p>
                </div>
              ))
            )}
          </div>
        )}
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-14 pt-8 border-t border-[#e7e9ef]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-[family-name:var(--font-poppins)] text-[22px] sm:text-[26px] font-bold text-[#181b29]">
              You May Also Like
            </h2>
            <Link
              href={`/products?category=${product.categorySlug}`}
              className="text-[14px] font-semibold text-[#dc143c] hover:underline"
            >
              More in {product.categoryName} →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Buy Bar matching .yf-se-buybar */}
      <div className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-white border-t border-[#e7e9ef] px-3.5 py-2.5 shadow-[0_-6px_20px_rgba(24,27,41,0.08)] flex items-center gap-2.5">
        <div className="flex-1 min-w-0">
          <small className="block text-[11px] text-[#5a5f72] truncate">
            {selectedColor.name} • Size {selectedSize}
          </small>
          <strong className="block text-[16.5px] font-extrabold text-[#181b29]">
            {formatBDT(product.price * quantity)}
          </strong>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          aria-label="Add to cart"
          className="w-11 h-11 rounded-xl border border-[#dc143c] text-[#dc143c] grid place-items-center shrink-0"
        >
          <ShoppingBag className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={handleBuyNow}
          className="h-11 px-5 rounded-xl bg-[#dc143c] text-white text-[14px] font-bold shrink-0"
        >
          Buy Now
        </button>
      </div>

      {/* Size Chart Modal */}
      {sizeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#181b29]/60 backdrop-blur-xs"
            onClick={() => setSizeModalOpen(false)}
          />
          <div className="relative w-full max-w-[600px] bg-white rounded-3xl shadow-2xl p-6 z-10">
            <div className="flex items-center justify-between pb-3 border-b border-[#e7e9ef] mb-4">
              <div className="flex items-center gap-2">
                <Ruler className="w-5 h-5 text-[#dc143c]" />
                <h3 className="text-[18px] font-bold text-[#181b29]">
                  {product.categoryName} Size Guide
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSizeModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#fff1f3] text-[#5a5f72] hover:text-[#dc143c] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#e7e9ef]">
              <table className="w-full text-left text-[13.5px]">
                <thead className="bg-[#181b29] text-white">
                  <tr>
                    <th className="px-3.5 py-2.5 font-bold">Size</th>
                    {product.sizeChartColumns.map((col) => (
                      <th key={col} className="px-3.5 py-2.5 font-bold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e7e9ef]">
                  {product.sizeChart.map((row) => (
                    <tr key={row.size}>
                      <td className="px-3.5 py-2.5 font-bold text-[#dc143c]">{row.size}</td>
                      {product.sizeChartColumns.map((col) => (
                        <td key={col} className="px-3.5 py-2.5 text-[#181b29]">
                          {row.measurements[col]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-[13px] text-[#5a5f72]">
              Not sure which size fits best? Call us at{" "}
              <strong className="text-[#181b29]">01767-494400</strong> or chat on WhatsApp for
              instant fit advice.
            </p>
          </div>
        </div>
      )}

      {/* Lightbox Modal for 4-Image Carousel */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181b29]/85 backdrop-blur-xs">
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-[#dc143c] text-white grid place-items-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={prevImage}
            aria-label="Previous image"
            className="w-11 h-11 rounded-full bg-white/15 hover:bg-[#dc143c] text-white grid place-items-center mr-3 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="max-w-[820px] w-full">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-black">
              <img
                src={product.images[activeImageIdx]?.url}
                alt={product.images[activeImageIdx]?.label ?? product.title}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-center text-white text-[14px] font-semibold mt-3">
              {product.images[activeImageIdx]?.label} ({activeImageIdx + 1} /{" "}
              {product.images.length})
            </p>
          </div>

          <button
            type="button"
            onClick={nextImage}
            aria-label="Next image"
            className="w-11 h-11 rounded-full bg-white/15 hover:bg-[#dc143c] text-white grid place-items-center ml-3 cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}
