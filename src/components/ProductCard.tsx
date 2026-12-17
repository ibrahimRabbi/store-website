"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import { formatBDT, type Product } from "@/data/catalog";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const savings =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice - product.price
      : 0;

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, {
      color: product.colors[0]?.name,
      colorHex: product.colors[0]?.hex,
      size: product.sizes[0],
      quantity: 1,
      openCart: true,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="group flex flex-col h-full bg-white rounded-[14px] border border-[#e7e9ef] overflow-hidden transition-all duration-250 hover:shadow-[0_14px_34px_rgba(24,27,41,0.10)] hover:border-[#dc143c]/30">
      {/* 4/3 Product Image Frame matching user requirement & YesFashionsBD card */}
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/3] bg-[#f1f2f5] overflow-hidden"
      >
        <img
          src={product.images[0]?.url}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Subtle secondary hover image sheen */}
        <img
          src={product.images[1]?.url ?? product.images[0]?.url}
          alt={`${product.title} detail`}
          className="hidden sm:block absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100"
          loading="lazy"
        />

        {/* Top-left discount or New badge */}
        {product.badge && (
          <span
            className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-[7px] text-[12px] font-bold leading-none shadow-xs ${
              product.badge === "New"
                ? "bg-white text-[#181b29]"
                : product.badge === "Best Seller"
                ? "bg-[#dc143c] text-white"
                : "bg-[#181b29] text-white"
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Top-right category tag */}
        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-xs text-[11px] font-semibold text-[#181b29]">
          {product.categoryName}
        </span>
      </Link>

      {/* Card Body */}
      <div className="flex flex-col flex-1 gap-2.5 p-3.5">
        <h3 className="text-[14.5px] sm:text-[15px] font-semibold leading-[1.38] text-[#181b29] line-clamp-2 min-h-[2.76em]">
          <Link
            href={`/product/${product.slug}`}
            className="hover:text-[#dc143c] transition-colors"
          >
            {product.title}
          </Link>
        </h3>

        {/* Color dots preview */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-3.5 h-3.5 rounded-full border border-black/15"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
          <span className="text-[11.5px] text-[#5a5f72] font-medium">
            {product.sizes.length} {product.sizes.length === 1 ? "size" : "sizes"}
          </span>
        </div>

        {/* Price Row matching YesFashionsBD */}
        <div className="flex items-baseline flex-wrap gap-x-2 gap-y-1 tabular-nums">
          <b className="text-[17px] font-bold text-[#181b29]">{formatBDT(product.price)}</b>
          {product.originalPrice && product.originalPrice > product.price && (
            <s className="text-[13px] text-[#5a5f72]">{formatBDT(product.originalPrice)}</s>
          )}
          {savings > 0 && (
            <span className="ml-auto px-2 py-0.5 rounded-md bg-[#fff1f3] text-[#dc143c] text-[11px] font-bold">
              Save {formatBDT(savings)}
            </span>
          )}
        </div>

        {/* Actions: Quick Add & View Details */}
        <div className="mt-auto pt-1 grid grid-cols-1 gap-2">
          <button
            type="button"
            onClick={handleQuickAdd}
            className={`w-full min-h-[38px] px-3 rounded-[10px] text-[13.5px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              added
                ? "bg-[#181b29] text-white"
                : "bg-[#dc143c] hover:bg-[#b81031] text-white"
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
