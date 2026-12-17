"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatBDT } from "@/data/catalog";

const FREE_SHIPPING_THRESHOLD = 4000;

export default function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, subtotal, itemCount } =
    useCart();

  if (!isDrawerOpen) return null;

  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#181b29]/55 backdrop-blur-[2px] transition-opacity"
        onClick={closeDrawer}
      />

      {/* Drawer Panel */}
      <aside
        aria-label="Shopping Bag"
        className="relative w-full max-w-[420px] bg-white h-full shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#e7e9ef] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#fff1f3] text-[#dc143c] grid place-items-center">
              <ShoppingBag className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-[16px] font-bold text-[#181b29]">
                Your Order Bag ({itemCount})
              </h2>
              <p className="text-[12px] text-[#5a5f72]">Ready for fast BD delivery</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart"
            className="p-2 rounded-full text-[#5a5f72] hover:text-[#dc143c] hover:bg-[#fff1f3] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        <div className="px-5 py-3 bg-[#f8f9fb] border-b border-[#e7e9ef]">
          <p className="text-[12.5px] font-medium text-[#181b29]">
            {remainingForFree === 0 ? (
              <span className="text-[#dc143c] font-semibold">
                Unlocked: Free Nationwide Delivery!
              </span>
            ) : (
              <>
                Add <strong className="text-[#dc143c]">{formatBDT(remainingForFree)}</strong> more
                for <strong>Free Delivery</strong> across Bangladesh
              </>
            )}
          </p>
          <div className="mt-2 h-1.5 w-full rounded-full bg-[#e7e9ef] overflow-hidden">
            <div
              className="h-full bg-[#dc143c] rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#fff1f3] text-[#dc143c] grid place-items-center mb-4">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="text-[16px] font-bold text-[#181b29]">Your order bag is empty</h3>
              <p className="text-[13.5px] text-[#5a5f72] mt-1 max-w-[260px]">
                Explore Sharee, Punjabi, Kameez, Abaya, Shirts, and Polos to add items.
              </p>
              <Link
                href="/products"
                onClick={closeDrawer}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#dc143c] hover:bg-[#b81031] text-white text-[14px] font-semibold transition-colors"
              >
                Browse Products
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex gap-3.5 p-3 rounded-2xl border border-[#e7e9ef] bg-white"
              >
                <Link
                  href={`/product/${item.slug}`}
                  onClick={closeDrawer}
                  className="w-24 aspect-[4/3] rounded-xl overflow-hidden bg-[#f1f2f5] shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={closeDrawer}
                      className="text-[13.5px] font-semibold text-[#181b29] hover:text-[#dc143c] line-clamp-2 leading-snug"
                    >
                      {item.title}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label="Remove item"
                      className="text-[#5a5f72] hover:text-[#dc143c] p-1 shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-1.5 flex items-center gap-2 text-[12px] text-[#5a5f72]">
                    <span className="inline-flex items-center gap-1">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-black/15"
                        style={{ backgroundColor: item.colorHex }}
                      />
                      {item.color}
                    </span>
                    <span>•</span>
                    <span>Size: {item.size}</span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#d3d7e0] rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 grid place-items-center text-[#181b29] hover:bg-[#f1f2f5] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-[13px] font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 grid place-items-center text-[#181b29] hover:bg-[#f1f2f5] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-[14.5px] font-bold text-[#181b29]">
                      {formatBDT(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-[#e7e9ef] bg-[#f8f9fb] space-y-3">
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-[#5a5f72] font-medium">Subtotal</span>
              <span className="text-[18px] font-bold text-[#181b29]">
                {formatBDT(subtotal)}
              </span>
            </div>
            <p className="text-[12px] text-[#5a5f72]">
              Delivery charge (৳60 Dhaka / ৳130 Nationwide) calculated at checkout.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={closeDrawer}
                className="py-3 px-4 rounded-xl border border-[#d3d7e0] bg-white hover:border-[#181b29] text-[#181b29] text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="py-3 px-4 rounded-xl bg-[#dc143c] hover:bg-[#b81031] text-white text-[13.5px] font-bold text-center inline-flex items-center justify-center gap-1.5 transition-colors shadow-sm"
              >
                Proceed to Order
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
