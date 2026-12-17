"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  Lock,
  Minus,
  Plus,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";
import { useCart, type OrderRecord } from "@/context/CartContext";
import { PRODUCTS, formatBDT } from "@/data/catalog";

const BD_DISTRICTS = [
  "Dhaka",
  "Chattogram",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Gazipur",
  "Narayanganj",
  "Cumilla",
  "Barishal",
  "Rangpur",
  "Mymensingh",
  "Bogura",
];

type PaymentMethod = "cod" | "bkash" | "card";

export default function CheckoutPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart, addItem, saveOrder } = useCart();

  // Shipping form state
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [deliveryZone, setDeliveryZone] = useState<"inside_dhaka" | "outside_dhaka">("inside_dhaka");
  const [district, setDistrict] = useState("Dhaka");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [bkashNumber, setBkashNumber] = useState("");
  const [bkashPin, setBkashPin] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardHolder, setCardHolder] = useState("");

  // Promo & submission state
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMessage, setPromoMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const qualifiesFreeDelivery = subtotal >= 4000;
  const deliveryFee =
    items.length === 0
      ? 0
      : qualifiesFreeDelivery
      ? 0
      : deliveryZone === "inside_dhaka"
      ? 60
      : 130;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  function handleApplyPromo(e: React.FormEvent) {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === "YES10") {
      setPromoApplied(true);
      setPromoMessage("Promo YES10 applied: 10% instant demo discount!");
    } else {
      setPromoApplied(false);
      setPromoMessage("Try demo code YES10 for 10% off.");
    }
  }

  function formatCardInput(val: string) {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  }

  function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (items.length === 0) {
      setErrorMsg("Your bag is empty. Please add a clothing item first.");
      return;
    }
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setErrorMsg("Please fill in your Full Name, Mobile Number, and Full Delivery Address.");
      return;
    }
    if (paymentMethod === "bkash" && bkashNumber.replace(/\D/g, "").length < 11) {
      setErrorMsg("Please enter a valid 11-digit bKash account number (demo).");
      return;
    }
    if (paymentMethod === "card" && cardNumber.replace(/\D/g, "").length < 12) {
      setErrorMsg("Please enter a valid demo card number (at least 12 digits).");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const paymentLabel =
        paymentMethod === "cod"
          ? "Cash on Delivery"
          : paymentMethod === "bkash"
          ? `bKash (${bkashNumber || "017XXXXXXXX"}) — Demo Paid`
          : `Card Ending ${cardNumber.slice(-4) || "4242"} — Demo Paid`;

      const order: OrderRecord = {
        orderId: `YF-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toLocaleString("en-BD", {
          dateStyle: "medium",
          timeStyle: "short",
        }),
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        deliveryZone,
        district,
        address: address.trim(),
        note: note.trim() || undefined,
        paymentMethod,
        paymentLabel,
        items: [...items],
        subtotal,
        discount,
        deliveryFee,
        total,
      };

      saveOrder(order);
      clearCart();
      setCompletedOrder(order);
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 850);
  }

  // FAKE ORDER SUCCESSFUL SCREEN
  if (completedOrder) {
    return (
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="rounded-3xl border border-[#e7e9ef] bg-white shadow-xl overflow-hidden">
          {/* Top Crimson + Emerald Celebration Banner */}
          <div className="bg-gradient-to-r from-[#181b29] via-[#2b1321] to-[#dc143c] text-white p-7 sm:p-10 text-center">
            <div className="w-16 h-16 rounded-full bg-white text-[#dc143c] grid place-items-center mx-auto mb-4 shadow-lg">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-[12px] font-bold uppercase tracking-wider mb-2">
              Fake Frontend Order Confirmed
            </span>
            <h1 className="font-[family-name:var(--font-poppins)] text-[26px] sm:text-[34px] font-bold">
              Order Placed Successfully!
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-white/85 mt-1.5 max-w-[540px] mx-auto">
              Thank you, <strong>{completedOrder.customerName}</strong>! Your clothing order has been
              received and is ready for dispatch.
            </p>
            <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-3 px-4 py-2 rounded-2xl bg-white/10 border border-white/20 text-[13.5px]">
              <span>
                Order ID: <strong className="text-white">{completedOrder.orderId}</strong>
              </span>
              <span>•</span>
              <span>{completedOrder.createdAt}</span>
            </div>
          </div>

          {/* Order Details Body */}
          <div className="p-6 sm:p-9 space-y-7">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#f8f9fb] border border-[#e7e9ef]">
                <p className="text-[11.5px] uppercase tracking-wider font-bold text-[#5a5f72]">
                  Delivery To
                </p>
                <p className="text-[14.5px] font-bold text-[#181b29] mt-1">
                  {completedOrder.customerName}
                </p>
                <p className="text-[13px] text-[#5a5f72]">{completedOrder.phone}</p>
                <p className="text-[13px] text-[#5a5f72] mt-1">
                  {completedOrder.address}, {completedOrder.district}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#f8f9fb] border border-[#e7e9ef]">
                <p className="text-[11.5px] uppercase tracking-wider font-bold text-[#5a5f72]">
                  Payment Method
                </p>
                <p className="text-[14.5px] font-bold text-[#dc143c] mt-1">
                  {completedOrder.paymentLabel}
                </p>
                <p className="text-[12.5px] text-[#5a5f72] mt-1">
                  {completedOrder.paymentMethod === "cod"
                    ? "Please keep exact cash ready on arrival."
                    : "Simulated frontend payment verified."}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#f8f9fb] border border-[#e7e9ef]">
                <p className="text-[11.5px] uppercase tracking-wider font-bold text-[#5a5f72]">
                  Estimated Delivery
                </p>
                <p className="text-[14.5px] font-bold text-[#181b29] mt-1">
                  {completedOrder.deliveryZone === "inside_dhaka"
                    ? "1–3 Business Days (Dhaka)"
                    : "2–5 Business Days (Nationwide)"}
                </p>
                <p className="text-[12.5px] text-[#5a5f72] mt-1">Hotline: +880 1767-494400</p>
              </div>
            </div>

            {/* Ordered Items */}
            <div>
              <h2 className="text-[16px] font-bold text-[#181b29] mb-3">Ordered Clothing Items</h2>
              <div className="rounded-2xl border border-[#e7e9ef] divide-y divide-[#e7e9ef] overflow-hidden">
                {completedOrder.items.map((item) => (
                  <div
                    key={item.key}
                    className="p-3.5 sm:p-4 flex items-center justify-between gap-4 bg-white"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 aspect-[4/3] rounded-xl object-cover bg-[#f1f2f5] shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[14px] font-bold text-[#181b29] truncate">
                          {item.title}
                        </p>
                        <p className="text-[12.5px] text-[#5a5f72]">
                          Color: {item.color} • Size: {item.size} • Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="text-[15px] font-bold text-[#181b29] shrink-0">
                      {formatBDT(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary Totals */}
            <div className="rounded-2xl bg-[#fff1f3]/70 border border-[#f9cbd4] p-5 space-y-2 text-[14px]">
              <div className="flex justify-between text-[#5a5f72]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#181b29]">
                  {formatBDT(completedOrder.subtotal)}
                </span>
              </div>
              {completedOrder.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Promo Discount (10%)</span>
                  <span>−{formatBDT(completedOrder.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5a5f72]">
                <span>Delivery Fee</span>
                <span className="font-semibold text-[#181b29]">
                  {completedOrder.deliveryFee === 0 ? "Free" : formatBDT(completedOrder.deliveryFee)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#f9cbd4] flex justify-between text-[17px] font-extrabold text-[#181b29]">
                <span>Total Amount</span>
                <span className="text-[#dc143c]">{formatBDT(completedOrder.total)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#d3d7e0] bg-white hover:border-[#181b29] text-[#181b29] text-[14px] font-semibold cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Receipt</span>
              </button>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#dc143c] hover:bg-[#b81031] text-white text-[14.5px] font-bold transition-colors"
              >
                <span>Continue Shopping</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
        <div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#5a5f72] hover:text-[#dc143c] mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Products</span>
          </Link>
          <h1 className="font-[family-name:var(--font-poppins)] text-[26px] sm:text-[32px] font-bold text-[#181b29]">
            Secure Order &amp; Payment Checkout
          </h1>
          <p className="text-[14px] text-[#5a5f72]">
            Complete your Bangladeshi clothing order with Cash on Delivery, bKash, or Card (frontend
            demo).
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fff1f3] border border-[#f9cbd4] text-[#dc143c] text-[13px] font-bold">
          <Lock className="w-4 h-4" />
          <span>Safe Demo Checkout</span>
        </div>
      </div>

      {/* Empty Cart Helper Banner if user visited /checkout directly */}
      {items.length === 0 ? (
        <div className="rounded-3xl border border-[#e7e9ef] bg-[#f8f9fb] p-8 sm:p-12 text-center max-w-[680px] mx-auto">
          <div className="w-16 h-16 rounded-full bg-[#fff1f3] text-[#dc143c] grid place-items-center mx-auto mb-4">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h2 className="text-[20px] font-bold text-[#181b29]">Your order bag is currently empty</h2>
          <p className="text-[14.5px] text-[#5a5f72] mt-1.5">
            Select a product from our Bangladeshi clothing collections or load a sample item to test
            the order &amp; payment flow right away.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/products"
              className="px-6 py-3 rounded-xl bg-[#dc143c] hover:bg-[#b81031] text-white text-[14.5px] font-bold transition-colors"
            >
              Browse All Products
            </Link>
            <button
              type="button"
              onClick={() =>
                addItem(PRODUCTS[2], {
                  color: PRODUCTS[2].colors[0].name,
                  colorHex: PRODUCTS[2].colors[0].hex,
                  size: PRODUCTS[2].sizes[1] ?? PRODUCTS[2].sizes[0],
                  quantity: 1,
                  openCart: false,
                })
              }
              className="px-5 py-3 rounded-xl border border-[#181b29] bg-white hover:bg-[#181b29] hover:text-white text-[#181b29] text-[14px] font-bold transition-colors cursor-pointer"
            >
              Add Sample Punjabi to Checkout
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT COLUMN: Shipping & Payment Options */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Delivery & Customer Details */}
            <section className="rounded-3xl border border-[#e7e9ef] bg-white p-5 sm:p-7 space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-[#e7e9ef]">
                <span className="w-8 h-8 rounded-full bg-[#dc143c] text-white text-[14px] font-bold grid place-items-center">
                  1
                </span>
                <div>
                  <h2 className="text-[18px] font-bold text-[#181b29]">
                    Customer &amp; Delivery Information
                  </h2>
                  <p className="text-[12.5px] text-[#5a5f72]">
                    Enter your address in Bangladesh for courier delivery
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                    Full Name <span className="text-[#dc143c]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Md. Rafiqul Islam"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#d3d7e0] text-[14px] outline-none focus:border-[#dc143c]"
                  />
                </div>

                <div>
                  <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                    Mobile Number <span className="text-[#dc143c]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XX-XXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#d3d7e0] text-[14px] outline-none focus:border-[#dc143c]"
                  />
                </div>

                <div>
                  <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#d3d7e0] text-[14px] outline-none focus:border-[#dc143c]"
                  />
                </div>

                <div>
                  <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                    District
                  </label>
                  <select
                    value={district}
                    onChange={(e) => {
                      const d = e.target.value;
                      setDistrict(d);
                      setDeliveryZone(d === "Dhaka" ? "inside_dhaka" : "outside_dhaka");
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#d3d7e0] bg-white text-[14px] outline-none focus:border-[#dc143c]"
                  >
                    {BD_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Delivery Zone Radio */}
              <div>
                <p className="text-[13px] font-semibold text-[#181b29] mb-2">Delivery Zone</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryZone("inside_dhaka")}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      deliveryZone === "inside_dhaka"
                        ? "border-[#dc143c] bg-[#fff1f3]/70 ring-1 ring-[#dc143c]"
                        : "border-[#e7e9ef] hover:border-[#181b29]"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-[14px] text-[#181b29]">
                      <span>Inside Dhaka</span>
                      <span className="text-[#dc143c]">
                        {qualifiesFreeDelivery ? "Free" : "৳60"}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#5a5f72] mt-0.5">1–3 business days delivery</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryZone("outside_dhaka")}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      deliveryZone === "outside_dhaka"
                        ? "border-[#dc143c] bg-[#fff1f3]/70 ring-1 ring-[#dc143c]"
                        : "border-[#e7e9ef] hover:border-[#181b29]"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-[14px] text-[#181b29]">
                      <span>Outside Dhaka</span>
                      <span className="text-[#dc143c]">
                        {qualifiesFreeDelivery ? "Free" : "৳130"}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#5a5f72] mt-0.5">2–5 business days nationwide</p>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                  Full Delivery Address <span className="text-[#dc143c]">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Road / Sector / Area (e.g. House 14, Road 6, Mirpur-1, Dhaka)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#d3d7e0] text-[14px] outline-none focus:border-[#dc143c]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                  Order Note (Optional)
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Preferred delivery time or special instruction"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#d3d7e0] text-[14px] outline-none focus:border-[#dc143c]"
                />
              </div>
            </section>

            {/* Step 2: Payment Options (COD, bKash, Card - Frontend Fake Demo) */}
            <section className="rounded-3xl border border-[#e7e9ef] bg-white p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#e7e9ef]">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#dc143c] text-white text-[14px] font-bold grid place-items-center">
                    2
                  </span>
                  <div>
                    <h2 className="text-[18px] font-bold text-[#181b29]">Select Payment Option</h2>
                    <p className="text-[12.5px] text-[#5a5f72]">
                      Frontend simulated payment options — no real charge occurs
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {/* OPTION 1: CASH ON DELIVERY */}
                <div
                  className={`rounded-2xl border transition-all ${
                    paymentMethod === "cod"
                      ? "border-[#dc143c] bg-[#fff1f3]/50 ring-1 ring-[#dc143c]"
                      : "border-[#e7e9ef] bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className="w-full p-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-5 h-5 rounded-full border-2 grid place-items-center ${
                          paymentMethod === "cod" ? "border-[#dc143c]" : "border-[#d3d7e0]"
                        }`}
                      >
                        {paymentMethod === "cod" && (
                          <span className="w-2.5 h-2.5 rounded-full bg-[#dc143c]" />
                        )}
                      </span>
                      <Banknote className="w-5 h-5 text-[#dc143c]" />
                      <div>
                        <p className="text-[15px] font-bold text-[#181b29]">
                          Cash on Delivery (COD)
                        </p>
                        <p className="text-[12.5px] text-[#5a5f72]">
                          Pay in cash when your clothing parcel arrives at your doorstep
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 text-[11.5px] font-bold shrink-0">
                      Popular
                    </span>
                  </button>
                </div>

                {/* OPTION 2: BKASH */}
                <div
                  className={`rounded-2xl border transition-all ${
                    paymentMethod === "bkash"
                      ? "border-[#e2136e] bg-[#fdf2f7] ring-1 ring-[#e2136e]"
                      : "border-[#e7e9ef] bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("bkash")}
                    className="w-full p-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-5 h-5 rounded-full border-2 grid place-items-center ${
                          paymentMethod === "bkash" ? "border-[#e2136e]" : "border-[#d3d7e0]"
                        }`}
                      >
                        {paymentMethod === "bkash" && (
                          <span className="w-2.5 h-2.5 rounded-full bg-[#e2136e]" />
                        )}
                      </span>
                      <Smartphone className="w-5 h-5 text-[#e2136e]" />
                      <div>
                        <p className="text-[15px] font-bold text-[#181b29]">bKash Payment</p>
                        <p className="text-[12.5px] text-[#5a5f72]">
                          Instant simulated bKash wallet checkout (Demo)
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[#e2136e] text-white text-[11.5px] font-bold shrink-0">
                      bKash
                    </span>
                  </button>

                  {paymentMethod === "bkash" && (
                    <div className="px-4 pb-4 pt-2 border-t border-[#e2136e]/20 space-y-3">
                      <div className="p-3 rounded-xl bg-white border border-[#e2136e]/25 text-[12.5px] text-[#181b29]">
                        <strong>bKash Demo Merchant:</strong> YesFashionsBD (01767-494400) • Amount:{" "}
                        <strong className="text-[#e2136e]">{formatBDT(total)}</strong>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[12.5px] font-semibold text-[#181b29] mb-1">
                            Your bKash Account Number
                          </label>
                          <input
                            type="tel"
                            value={bkashNumber}
                            onChange={(e) => setBkashNumber(e.target.value)}
                            placeholder="01XXXXXXXXX"
                            className="w-full px-3.5 py-2 rounded-xl border border-[#d3d7e0] bg-white text-[14px] outline-none focus:border-[#e2136e]"
                          />
                        </div>
                        <div>
                          <label className="block text-[12.5px] font-semibold text-[#181b29] mb-1">
                            Demo PIN / Confirmation Code
                          </label>
                          <input
                            type="password"
                            maxLength={6}
                            value={bkashPin}
                            onChange={(e) => setBkashPin(e.target.value)}
                            placeholder="e.g. 12345"
                            className="w-full px-3.5 py-2 rounded-xl border border-[#d3d7e0] bg-white text-[14px] outline-none focus:border-[#e2136e]"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* OPTION 3: CARD PAYMENT */}
                <div
                  className={`rounded-2xl border transition-all ${
                    paymentMethod === "card"
                      ? "border-[#dc143c] bg-[#fff1f3]/50 ring-1 ring-[#dc143c]"
                      : "border-[#e7e9ef] bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className="w-full p-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-5 h-5 rounded-full border-2 grid place-items-center ${
                          paymentMethod === "card" ? "border-[#dc143c]" : "border-[#d3d7e0]"
                        }`}
                      >
                        {paymentMethod === "card" && (
                          <span className="w-2.5 h-2.5 rounded-full bg-[#dc143c]" />
                        )}
                      </span>
                      <CreditCard className="w-5 h-5 text-[#dc143c]" />
                      <div>
                        <p className="text-[15px] font-bold text-[#181b29]">
                          Credit / Debit Card
                        </p>
                        <p className="text-[12.5px] text-[#5a5f72]">
                          Visa, Mastercard or Amex (Simulated Frontend Demo)
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[#181b29] text-white text-[11.5px] font-bold shrink-0">
                      VISA / MC
                    </span>
                  </button>

                  {paymentMethod === "card" && (
                    <div className="px-4 pb-4 pt-2 border-t border-[#dc143c]/20 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block text-[12.5px] font-semibold text-[#181b29] mb-1">
                            Card Number (Demo)
                          </label>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(formatCardInput(e.target.value))}
                            placeholder="4242 4242 4242 4242"
                            className="w-full px-3.5 py-2 rounded-xl border border-[#d3d7e0] bg-white text-[14px] outline-none focus:border-[#dc143c]"
                          />
                        </div>
                        <div>
                          <label className="block text-[12.5px] font-semibold text-[#181b29] mb-1">
                            Cardholder Name
                          </label>
                          <input
                            type="text"
                            value={cardHolder}
                            onChange={(e) => setCardHolder(e.target.value)}
                            placeholder="Name on card"
                            className="w-full px-3.5 py-2 rounded-xl border border-[#d3d7e0] bg-white text-[14px] outline-none focus:border-[#dc143c]"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          <div>
                            <label className="block text-[12.5px] font-semibold text-[#181b29] mb-1">
                              Expiry
                            </label>
                            <input
                              type="text"
                              maxLength={5}
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              placeholder="MM/YY"
                              className="w-full px-3 py-2 rounded-xl border border-[#d3d7e0] bg-white text-[14px] outline-none focus:border-[#dc143c]"
                            />
                          </div>
                          <div>
                            <label className="block text-[12.5px] font-semibold text-[#181b29] mb-1">
                              CVV
                            </label>
                            <input
                              type="password"
                              maxLength={4}
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value)}
                              placeholder="123"
                              className="w-full px-3 py-2 rounded-xl border border-[#d3d7e0] bg-white text-[14px] outline-none focus:border-[#dc143c]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[13.5px] font-semibold">
                  {errorMsg}
                </div>
              )}
            </section>
          </div>

          {/* RIGHT COLUMN: Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-[140px] space-y-5">
            <div className="rounded-3xl border border-[#e7e9ef] bg-[#f8f9fb] p-5 sm:p-6 space-y-5">
              <h2 className="text-[18px] font-bold text-[#181b29] pb-3 border-b border-[#e7e9ef]">
                Order Summary ({items.reduce((s, i) => s + i.quantity, 0)} items)
              </h2>

              {/* Cart Items List */}
              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-3 p-3 rounded-2xl bg-white border border-[#e7e9ef]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 aspect-[4/3] rounded-xl object-cover bg-[#f1f2f5] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[13.5px] font-bold text-[#181b29] line-clamp-1">
                          {item.title}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label="Remove item"
                          className="text-[#5a5f72] hover:text-[#dc143c] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[12px] text-[#5a5f72] mt-0.5">
                        {item.color} • Size {item.size}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#d3d7e0] rounded-lg overflow-hidden">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            className="w-6 h-6 grid place-items-center hover:bg-[#f1f2f5] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-[12.5px] font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            className="w-6 h-6 grid place-items-center hover:bg-[#f1f2f5] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-[14px] font-bold text-[#181b29]">
                          {formatBDT(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Demo Promo Code */}
              <div className="pt-2 border-t border-[#e7e9ef]">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-[#5a5f72] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (try YES10)"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#d3d7e0] bg-white text-[13.5px] outline-none focus:border-[#dc143c]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-4 py-2 rounded-xl bg-[#181b29] hover:bg-[#dc143c] text-white text-[13px] font-bold transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoMessage && (
                  <p
                    className={`text-[12px] mt-1.5 font-medium ${
                      promoApplied ? "text-emerald-700" : "text-[#5a5f72]"
                    }`}
                  >
                    {promoMessage}
                  </p>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-2.5 pt-2 border-t border-[#e7e9ef] text-[14px]">
                <div className="flex justify-between text-[#5a5f72]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#181b29]">{formatBDT(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Promo Discount (10%)</span>
                    <span>−{formatBDT(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5a5f72]">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-[#dc143c]" />
                    <span>
                      Delivery ({deliveryZone === "inside_dhaka" ? "Inside Dhaka" : "Outside Dhaka"})
                    </span>
                  </span>
                  <span className="font-semibold text-[#181b29]">
                    {deliveryFee === 0 ? "Free" : formatBDT(deliveryFee)}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#e7e9ef] flex justify-between items-baseline">
                  <span className="text-[16px] font-bold text-[#181b29]">Total Payable</span>
                  <span className="text-[24px] font-extrabold text-[#dc143c] tabular-nums">
                    {formatBDT(total)}
                  </span>
                </div>
              </div>

              {/* Place Order Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-13 rounded-xl bg-[#dc143c] hover:bg-[#b81031] disabled:opacity-60 text-white text-[15.5px] font-bold shadow-lg shadow-[#dc143c]/25 transition-all cursor-pointer inline-flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    <span>Processing Order...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    <span>Confirm Order ({formatBDT(total)})</span>
                  </>
                )}
              </button>

              <p className="text-[12px] text-center text-[#5a5f72]">
                Frontend demo store — placing an order generates an instant fake confirmation
                receipt.
              </p>
            </div>
          </aside>
        </form>
      )}
    </div>
  );
}
