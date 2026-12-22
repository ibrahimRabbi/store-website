import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";

const EMAIL = "contact@banglaraloit.com";
const LINK = "inline-block py-1 transition-colors hover:text-[#dc143c]";
const TITLE = "mb-2 sm:mb-3 text-[15px] font-bold text-white";

const SERVICE_LINKS = [
  { href: "/products", label: "All Collections" },
  { href: "/reseller", label: "Become a Reseller (Dropshipping)" },
  { href: "/checkout", label: "Proceed to Order / Checkout" },
];

const CATEGORY_COLUMNS = [
  { title: "Women's & Heritage", items: CATEGORIES.slice(0, 5) },
  { title: "Men's & Casual", items: CATEGORIES.slice(5) },
];

export default function SiteFooter() {
  return (
    <footer className="mt-auto bg-[#181b29] text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-9 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        {/* Two columns on phones and tablets, four on desktop */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-10">
          <div className="col-span-2 min-w-0 space-y-4 lg:col-span-1">
            <Link href="/" className="inline-flex items-center rounded-xl bg-white px-3 py-2">
              <img src="/logo.png" alt="Banglar Alo Shop" className="h-10 w-auto object-contain" />
            </Link>

            <p className="max-w-[520px] text-[13.5px] leading-relaxed text-white/75">
              Curated Bangladeshi apparel — Sharee, Punjabi, Kameez, Abaya, Borkha, Payjama,
              Formal Pant, Shirt, Polo &amp; T-Shirts crafted for style and comfort.
            </p>

            <div className="space-y-2 text-[13.5px] text-white/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#dc143c]" />
                <span>31/1 Sharif Complex, 5th Floor, Purana Paltan, Dhaka 1000, Bangladesh.</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#dc143c]" />
                <a href="tel:+8801711006214" className={LINK}>+880 1711-006214</a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#dc143c]" />
                <a href={`mailto:${EMAIL}`} className={`${LINK} min-w-0 break-all`}>{EMAIL}</a>
              </p>
            </div>
          </div>

          {CATEGORY_COLUMNS.map((column) => (
            <div key={column.title} className="min-w-0">
              <h3 className={TITLE}>{column.title}</h3>
              <ul className="space-y-0.5 text-[13.5px] text-white/75">
                {column.items.map((cat) => (
                  <li key={cat.slug}>
                    <Link href={`/products?category=${cat.slug}`} className={LINK}>{cat.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 min-w-0 lg:col-span-1">
            <h3 className={TITLE}>Customer Service</h3>
            <ul className="space-y-0.5 text-[13.5px] text-white/75">
              {SERVICE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={LINK}>{l.label}</Link>
                </li>
              ))}
              <li className="py-1 text-white/60">Inside Dhaka Delivery: ৳60 (1–3 days)</li>
              <li className="py-1 text-white/60">Outside Dhaka Delivery: ৳130 (2–5 days)</li>
            </ul>

            <div className="mt-5">
              <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-white/60">
                Accepted Payment Methods
              </p>
              <div className="flex flex-wrap gap-2 text-[12px] font-semibold">
                <span className="rounded-md bg-white/10 px-2.5 py-1">Cash on Delivery</span>
                <span className="rounded-md bg-[#e2136e]/90 px-2.5 py-1">bKash</span>
                <span className="rounded-md bg-white/10 px-2.5 py-1">Visa / Mastercard</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-1 px-4 py-4 text-center text-[12.5px] text-white/65 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>© 2026 Banglar Alo IT — All Rights Reserved.</p>
          <p>Bangladeshi Clothing Brand</p>
        </div>
      </div>
    </footer>
  );
}