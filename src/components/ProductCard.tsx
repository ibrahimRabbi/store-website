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
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl sm:rounded-[14px] border border-[#e7e9ef] bg-white transition-all hover:border-[#dc143c]/30 hover:shadow-[0_14px_34px_rgba(24,27,41,0.10)]">
      <Link href={`/product/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-[#f1f2f5]">
        <img
          src={product.images[0]?.url}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <img
          src={product.images[1]?.url ?? product.images[0]?.url}
          alt=""
          className="hidden sm:block absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
          loading="lazy"
        />

        {product.badge && (
          <span
            className={`absolute left-1.5 top-1.5 sm:left-2.5 sm:top-2.5 rounded-md px-1.5 py-1 sm:px-2.5 text-[10px] sm:text-[12px] font-bold leading-none ${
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

        {/* Hidden on phones, where it would collide with the badge */}
        <span className="hidden sm:block absolute right-2.5 top-2.5 max-w-[50%] truncate rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-[#181b29] backdrop-blur-xs">
          {product.categoryName}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-2.5 sm:gap-2.5 sm:p-3.5">
        <h3 className="min-h-[2.76em] line-clamp-2 break-words text-[13px] sm:text-[15px] font-semibold leading-[1.38] text-[#181b29]">
          <Link href={`/product/${product.slug}`} className="transition-colors hover:text-[#dc143c]">
            {product.title}
          </Link>
        </h3>

        <div className="flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1 sm:gap-1.5">
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 rounded-full border border-black/15"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
          <span className="whitespace-nowrap text-[11px] sm:text-[11.5px] font-medium text-[#5a5f72]">
            {product.sizes.length} {product.sizes.length === 1 ? "size" : "sizes"}
          </span>
        </div>

        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1 sm:gap-x-2 tabular-nums">
          <b className="text-[15px] sm:text-[17px] font-bold text-[#181b29]">{formatBDT(product.price)}</b>
          {savings > 0 && product.originalPrice && (
            <>
              <s className="text-[11.5px] sm:text-[13px] text-[#5a5f72]">{formatBDT(product.originalPrice)}</s>
              <span className="rounded-md bg-[#fff1f3] px-1.5 py-0.5 sm:ml-auto sm:px-2 text-[10.5px] sm:text-[11px] font-bold text-[#dc143c]">
                Save {formatBDT(savings)}
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Add ${product.title} to cart`}
          className={`mt-auto inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] px-2 text-[12.5px] sm:text-[13.5px] font-bold text-white transition-colors cursor-pointer ${
            added ? "bg-[#181b29]" : "bg-[#dc143c] hover:bg-[#b81031]"
          }`}
        >
          {added ? <Check className="h-4 w-4 shrink-0" /> : <ShoppingBag className="h-4 w-4 shrink-0" />}
          <span>{added ? "Added" : "Add to Cart"}</span>
        </button>
      </div>
    </article>
  );
}