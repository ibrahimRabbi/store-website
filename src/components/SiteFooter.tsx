import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";

export default function SiteFooter() {
  return (
    <footer className="bg-[#181b29] text-white mt-auto">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 lg:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand & Dhaka Storefront Info */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center bg-white px-3 py-2 rounded-xl shadow-xs">
              <img
                src="/logo.png"
                alt="Banglar Alo Shop"
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="text-[13.5px] leading-relaxed text-white/75">
              Curated Bangladeshi apparel — Sharee, Punjabi, Kameez, Abaya, Borkha, Payjama,
              Formal Pant, Shirt, Polo & T-Shirts crafted for style and comfort.
            </p>

            <div className="space-y-2 text-[13.5px] text-white/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#dc143c] shrink-0 mt-0.5" />
                <span>
                  Sha Ali Shopping Complex, 2nd Building, 1st Floor, Shop No-15, Mirpur 1, Dhaka
                  1216.
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#dc143c] shrink-0" />
                <a href="tel:+8801767494400" className="hover:text-[#dc143c] transition-colors">
                  +880 1767-494400
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#dc143c] shrink-0" />
                <a
                  href="mailto:info@yesfashionsbd.com"
                  className="hover:text-[#dc143c] transition-colors"
                >
                  info@yesfashionsbd.com
                </a>
              </p>
            </div>
          </div>

          {/* Shop Categories Col 1 */}
          <div>
            <h3 className="text-[15px] font-bold text-white mb-4">Women&apos;s &amp; Heritage</h3>
            <ul className="space-y-2.5 text-[13.5px] text-white/75">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="hover:text-[#dc143c] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop Categories Col 2 */}
          <div>
            <h3 className="text-[15px] font-bold text-white mb-4">Men&apos;s &amp; Casual</h3>
            <ul className="space-y-2.5 text-[13.5px] text-white/75">
              {CATEGORIES.slice(5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="hover:text-[#dc143c] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Info & Payment Badges */}
          <div>
            <h3 className="text-[15px] font-bold text-white mb-4">Customer Service</h3>
            <ul className="space-y-2.5 text-[13.5px] text-white/75">
              <li>
                <Link href="/products" className="hover:text-[#dc143c] transition-colors">
                  All Collections
                </Link>
              </li>
              <li>
                <Link href="/reseller" className="hover:text-[#dc143c] transition-colors">
                  Become a Reseller (Dropshipping)
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-[#dc143c] transition-colors">
                  Proceed to Order / Checkout
                </Link>
              </li>
              <li>
                <span className="text-white/60">Inside Dhaka Delivery: ৳60 (1–3 days)</span>
              </li>
              <li>
                <span className="text-white/60">Outside Dhaka Delivery: ৳130 (2–5 days)</span>
              </li>
            </ul>

            <div className="mt-5">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-white/60 mb-2">
                Accepted Payment Methods
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-md bg-white/10 text-[12px] font-semibold">
                  Cash on Delivery
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#e2136e]/90 text-white text-[12px] font-semibold">
                  bKash
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white/10 text-[12px] font-semibold">
                  Visa / Mastercard
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12.5px] text-white/65">
          <p>© {new Date().getFullYear()} YesFashionsBD — All Rights Reserved.</p>
          <p>Bangladeshi Clothing Showcase • Primary Brand Theme #dc143c</p>
        </div>
      </div>
    </footer>
  );
}
