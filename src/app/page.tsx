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

const PROMISES = [
  { icon: Truck, title: "Fast Delivery", text: "Delivery across all 64 districts of Bangladesh in 2–5 business days." },
  { icon: ShieldCheck, title: "Safe Payment", text: "Cash on Delivery, bKash & Card options — choose whichever suits you." },
  { icon: Headphones, title: "24/7 Online Support", text: "Reach our Dhaka showroom team anytime for sizing or order help." },
  { icon: RefreshCw, title: "Easy Returns", text: "Simple size exchange and hassle-free return within 2 days of delivery." },
];

const SECTION = "mx-auto w-full max-w-[1400px] px-3 pt-9 sm:px-6 sm:pt-12 lg:px-8 lg:pt-14";
const HEADING =
  "font-[family-name:var(--font-poppins)] text-xl font-bold tracking-tight text-[#181b29] sm:text-2xl lg:text-[28px]";

function ProductSection({
  title,
  text,
  linkLabel,
  products,
}: {
  title: string;
  text: string;
  linkLabel: string;
  products: typeof PRODUCTS;
}) {
  return (
    <section className={SECTION}>
      <div className="mb-4 grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 sm:mb-6">
        <h2 className={`${HEADING} min-w-0`}>{title}</h2>
        <Link
          href="/products"
          aria-label={linkLabel}
          className="py-1 text-[13px] font-semibold text-[#dc143c] underline-offset-4 hover:underline sm:row-span-2 sm:self-end sm:text-[14px]"
        >
          <span className="sm:hidden">View all</span>
          <span className="hidden sm:inline">{linkLabel} →</span>
        </Link>
        <p className="col-span-2 max-w-[660px] text-[13px] text-[#5a5f72] sm:col-span-1 sm:text-[14.5px]">{text}</p>
      </div>

      {/* Tablets show 6 items so the 3-column grid has no half-empty row */}
      <div className="grid grid-cols-2 gap-2.5 *:min-w-0 sm:gap-4 md:grid-cols-3 md:max-lg:[&>*:nth-child(n+7)]:hidden lg:grid-cols-4 lg:gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 8);
  const topSellingProducts = PRODUCTS.filter((p) => p.isTopSelling).slice(0, 8);

  return (
    <div className="w-full overflow-x-clip pb-10 sm:pb-14">
      <HeroSlider />

      {/* Marquee: spacing is on each item so the loop joins without a jump */}
      <div className="overflow-hidden border-y border-white/10 bg-[#181b29] py-2.5 text-white sm:py-3">
        <div className="animate-yf-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              aria-hidden={idx >= MARQUEE_ITEMS.length}
              className="inline-flex items-center gap-2 whitespace-nowrap pr-5 text-[11px] font-bold uppercase tracking-[0.08em] sm:gap-3 sm:pr-8 sm:text-[13px]"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#dc143c]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <CategoryCarousel />
      <LatestShowcase />

      {/* Reseller banner */}
      <section className={SECTION}>
        <div className="flex flex-col items-center justify-between gap-5 rounded-2xl bg-gradient-to-br text-center md:text-left md:items-start lg:bg-gradient-to-r from-[#181b29] via-[#2b1321] to-[#dc143c] px-4 py-6 text-white shadow-lg sm:rounded-3xl sm:p-8 lg:flex-row lg:items-center lg:p-12">
          <div className="max-w-[680px] space-y-2.5">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider sm:text-[12px]">
              Exclusive Dropshipping Program • Free to Join
            </span>
            <h2 className="font-[family-name:var(--font-poppins)] text-xl font-bold leading-tight sm:text-[28px] lg:text-[32px]">
              Become a Reseller — Zero Stock to Buy, Earn on Every Order
            </h2>
            <p className="text-[13.5px] text-white/85 sm:text-[15.5px]">
              Share our Sharee, Punjabi, Kameez, Abaya, Shirts &amp; Polos on Facebook, WhatsApp or
              with friends. We pack and deliver nationwide — you earn commission on every sale.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:max-w-[320px] md:w-auto md:max-w-none md:flex-row lg:shrink-0 lg:flex-col xl:flex-row">
            <Link
              href="/reseller"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[14.5px] font-bold text-[#181b29] transition-colors hover:bg-[#fff1f3] hover:text-[#dc143c]"
            >
              Join Dropshipping Now
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 text-[14.5px] font-bold text-white transition-colors hover:bg-white/20"
            >
              Explore Catalog
            </Link>
          </div>
        </div>
      </section>

      <ProductSection
        title="Featured Products"
        text="Explore premium-quality Sharee, Punjabi, Kameez, Abaya, Shirts, and more—crafted for everyday confidence at honest prices."
        linkLabel="See all featured"
        products={featuredProducts}
      />

      <ProductSection
        title="Top Selling Products"
        text="Our best-selling clothing pieces loved by thousands of customers across Bangladesh."
        linkLabel="Shop best sellers"
        products={topSellingProducts}
      />

      {/* Why choose us */}
      <section className={SECTION}>
        <div className="rounded-2xl border border-[#e7e9ef] bg-[#f8f9fb] p-4 sm:rounded-3xl sm:p-8 lg:p-10">
          <div className="mx-auto mb-5 max-w-[760px] text-center sm:mb-8 lg:mx-0 lg:text-left">
            <span className="mb-2 inline-block rounded-full bg-[#fff1f3] px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-[#dc143c]">
              Our Promise
            </span>
            <h2 className={HEADING}>Why Choose Banglar alo Shop?</h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#5a5f72] sm:text-[14.5px]">
              We don&apos;t just sell clothing—we deliver confidence, fabric quality, and honest
              value. Every Sharee, Punjabi, Kameez, Abaya, Formal Pant, and Polo reflects our
              commitment to Bangladeshi craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
            {PROMISES.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="min-w-0 rounded-2xl border border-[#e7e9ef] bg-white p-3 text-center sm:p-5 lg:text-left"
              >
                <span className="mx-auto mb-2.5 grid h-10 w-10 place-items-center rounded-xl bg-[#fff1f3] text-[#dc143c] sm:mb-3.5 sm:h-11 sm:w-11 lg:mx-0">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[13.5px] font-bold leading-snug text-[#181b29] sm:text-[16px]">{title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-[#5a5f72] sm:text-[13.5px]">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}