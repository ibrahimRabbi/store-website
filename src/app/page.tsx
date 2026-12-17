import React from "react";
import Link from "next/link";
import { ArrowRight, Headphones, RefreshCw, ShieldCheck, Sparkles, Truck } from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import CategoryCarousel from "@/components/CategoryCarousel";
import LatestShowcase from "@/components/LatestShowcase";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/data/catalog";

const MARQUEE_ITEMS = [
  "PREMIUM BANGLADESHI FASHION",
  "SHAREE & KAMEEZ COLLECTION",
  "VIP DHUTI & EID PUNJABI",
  "KOREAN ABAYA & BORKHA",
  "FORMAL PANTS, SHIRTS & POLOS",
  "220 GSM DROP-SHOULDER T-SHIRTS",
  "CASH ON DELIVERY ACROSS BANGLADESH",
];

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 8);
  const topSellingProducts = PRODUCTS.filter((p) => p.isTopSelling).slice(0, 8);

  return (
    <div className="pb-14">
      {/* 1. Hero Slideshow */}
      <HeroSlider />

      {/* 2. Announcement Marquee Strip matching YesFashionsBD */}
      <div className="bg-[#181b29] text-white border-y border-white/10 overflow-hidden py-3">
        <div className="animate-yf-marquee items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-3 text-[12.5px] sm:text-[13px] font-bold tracking-[0.08em] uppercase whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#dc143c]" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. Shop by Category */}
      <CategoryCarousel />

      {/* 4. Discover Our Latest Collection (with live category pills) */}
      <LatestShowcase />

      {/* 5. Become a Reseller / Dropshipping Banner (matching YesFashionsBD Section 5) */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-14">
        <div className="rounded-3xl bg-gradient-to-r from-[#181b29] via-[#2b1321] to-[#dc143c] text-white p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-lg">
          <div className="max-w-[680px] space-y-2.5">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-[12px] font-bold uppercase tracking-wider">
              Exclusive Dropshipping Program • Free to Join
            </span>
            <h2 className="font-[family-name:var(--font-poppins)] text-[24px] sm:text-[32px] font-bold leading-tight">
              Become a Reseller — Zero Stock to Buy, Earn on Every Order
            </h2>
            <p className="text-[14.5px] sm:text-[15.5px] text-white/85">
              Share our Sharee, Punjabi, Kameez, Abaya, Shirts &amp; Polos on Facebook, WhatsApp or
              with friends. We pack and deliver nationwide — you earn commission on every sale.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/reseller"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#181b29] hover:bg-[#fff1f3] hover:text-[#dc143c] text-[14.5px] font-bold transition-colors"
            >
              <span>Join Dropshipping Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/40 bg-white/10 hover:bg-white/20 text-white text-[14.5px] font-bold transition-colors"
            >
              Explore Catalog
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Featured Products */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-[22px] sm:text-[28px] font-bold tracking-tight text-[#181b29]">
              Featured Products
            </h2>
            <p className="text-[14.5px] text-[#5a5f72] mt-1 max-w-[660px]">
              Explore premium-quality Sharee, Punjabi, Kameez, Abaya, Shirts, and more—crafted for
              everyday confidence at honest prices.
            </p>
          </div>
          <Link
            href="/products"
            className="text-[14px] font-semibold text-[#dc143c] hover:underline underline-offset-4 shrink-0"
          >
            See all featured →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 7. Top Selling Products */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-[22px] sm:text-[28px] font-bold tracking-tight text-[#181b29]">
              Top Selling Products
            </h2>
            <p className="text-[14.5px] text-[#5a5f72] mt-1 max-w-[660px]">
              Our best-selling clothing pieces loved by thousands of customers across Bangladesh.
            </p>
          </div>
          <Link
            href="/products"
            className="text-[14px] font-semibold text-[#dc143c] hover:underline underline-offset-4 shrink-0"
          >
            Shop best sellers →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {topSellingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 8. Our Promise & Why Choose YesFashionsBD? */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-14">
        <div className="rounded-3xl bg-[#f8f9fb] border border-[#e7e9ef] p-6 sm:p-10">
          <div className="max-w-[760px] mb-8">
            <span className="inline-block px-3 py-1 rounded-full bg-[#fff1f3] text-[#dc143c] text-[12px] font-bold uppercase tracking-wider mb-2">
              Our Promise
            </span>
            <h2 className="font-[family-name:var(--font-poppins)] text-[22px] sm:text-[28px] font-bold text-[#181b29]">
              Why Choose YesFashionsBD?
            </h2>
            <p className="text-[14.5px] text-[#5a5f72] mt-2 leading-relaxed">
              We don&apos;t just sell clothing—we deliver confidence, fabric quality, and honest
              value. Every Sharee, Punjabi, Kameez, Abaya, Formal Pant, and Polo reflects our
              commitment to Bangladeshi craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-[#e7e9ef]">
              <span className="w-11 h-11 rounded-xl bg-[#fff1f3] text-[#dc143c] grid place-items-center mb-3.5">
                <Truck className="w-5 h-5" />
              </span>
              <h3 className="text-[16px] font-bold text-[#181b29]">Fast Delivery</h3>
              <p className="text-[13.5px] text-[#5a5f72] mt-1">
                Delivery across all 64 districts of Bangladesh in 2–5 business days.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#e7e9ef]">
              <span className="w-11 h-11 rounded-xl bg-[#fff1f3] text-[#dc143c] grid place-items-center mb-3.5">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <h3 className="text-[16px] font-bold text-[#181b29]">Safe Payment</h3>
              <p className="text-[13.5px] text-[#5a5f72] mt-1">
                Cash on Delivery, bKash &amp; Card options — choose whichever suits you.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#e7e9ef]">
              <span className="w-11 h-11 rounded-xl bg-[#fff1f3] text-[#dc143c] grid place-items-center mb-3.5">
                <Headphones className="w-5 h-5" />
              </span>
              <h3 className="text-[16px] font-bold text-[#181b29]">24/7 Online Support</h3>
              <p className="text-[13.5px] text-[#5a5f72] mt-1">
                Reach our Dhaka showroom team anytime for sizing or order help.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#e7e9ef]">
              <span className="w-11 h-11 rounded-xl bg-[#fff1f3] text-[#dc143c] grid place-items-center mb-3.5">
                <RefreshCw className="w-5 h-5" />
              </span>
              <h3 className="text-[16px] font-bold text-[#181b29]">Easy Returns</h3>
              <p className="text-[13.5px] text-[#5a5f72] mt-1">
                Simple size exchange and hassle-free return within 2 days of delivery.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
