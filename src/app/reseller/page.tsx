"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Eye,
  EyeOff,
  Share2,
  ShieldCheck,
  Sparkles,
  Store,
  UserCheck,
  Wallet,
} from "lucide-react";

const SELL_CHANNELS = [
  "Facebook Page",
  "Facebook Group",
  "WhatsApp",
  "Instagram / TikTok",
  "Physical Shop",
  "Friends & Family",
  "Other",
];

const EXPERIENCE_LEVELS = [
  "New to reselling",
  "Less than 1 year",
  "1–3 years",
  "More than 3 years",
];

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

export default function ResellerPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  // Step 1: About You
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Prefer not to say");

  // Step 2: How You Sell
  const [channels, setChannels] = useState<string[]>(["Facebook Page", "WhatsApp"]);
  const [profileLink, setProfileLink] = useState("");
  const [experience, setExperience] = useState("New to reselling");
  const [district, setDistrict] = useState("Dhaka");

  // Step 3: Payout
  const [payoutMethod, setPayoutMethod] = useState<"bKash" | "Nagad" | "Bank Transfer">("bKash");
  const [payoutNumber, setPayoutNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);

  function toggleChannel(channel: string) {
    setChannels((prev) =>
      prev.includes(channel) ? prev.filter((c) => c !== channel) : [...prev, channel]
    );
  }

  function handleNext() {
    setErrorMsg("");
    if (step === 1) {
      if (!fullName.trim() || !mobile.trim() || !email.trim()) {
        setErrorMsg("Please fill in your Full Name, Mobile Number, and Email Address.");
        return;
      }
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (step === 2) {
      if (channels.length === 0) {
        setErrorMsg("Please select at least one channel where you will sell.");
        return;
      }
      setStep(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleBack() {
    setErrorMsg("");
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!payoutNumber.trim()) {
      setErrorMsg("Please enter your payout account number.");
      return;
    }
    if (password.trim().length < 6) {
      setErrorMsg("Please create a password with at least 6 characters.");
      return;
    }
    if (!agreedTerms) {
      setErrorMsg("Please agree to the Reseller & Dropshipping program terms.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const refId = `RES-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedRef(refId);
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 800);
  }

  // FINAL PAGE: PENDING CONFIRMATION
  if (submittedRef) {
    return (
      <div className="max-w-[860px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="rounded-3xl border border-[#e7e9ef] bg-white shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-[#181b29] via-[#2b1321] to-[#dc143c] text-white p-8 sm:p-10 text-center">
            <div className="w-16 h-16 rounded-full bg-white text-[#dc143c] grid place-items-center mx-auto mb-4 shadow-lg">
              <Clock className="w-8 h-8" />
            </div>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[12px] font-bold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-amber-300 animate-pulse" />
              Pending Confirmation
            </span>

            <h1 className="font-[family-name:var(--font-poppins)] text-[26px] sm:text-[34px] font-bold leading-tight">
              Application Received — Pending Confirmation
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-white/85 mt-2 max-w-[560px] mx-auto">
              Thank you, <strong>{fullName}</strong>! Your Reselling &amp; Dropshipping application
              has been submitted for verification. Our Dhaka team will confirm your account within{" "}
              <strong>24–48 hours</strong>.
            </p>

            <div className="mt-5 inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white/10 border border-white/20 text-[13.5px]">
              <span>Application Reference:</span>
              <strong className="text-white">{submittedRef}</strong>
            </div>
          </div>

          <div className="p-6 sm:p-9 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#f8f9fb] border border-[#e7e9ef]">
                <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#5a5f72]">
                  1. About You
                </p>
                <p className="text-[14.5px] font-bold text-[#181b29] mt-1">{fullName}</p>
                <p className="text-[13px] text-[#5a5f72]">{mobile}</p>
                <p className="text-[13px] text-[#5a5f72] truncate">{email}</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#f8f9fb] border border-[#e7e9ef]">
                <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#5a5f72]">
                  2. How You Sell
                </p>
                <p className="text-[14px] font-bold text-[#181b29] mt-1">
                  {channels.join(", ")}
                </p>
                <p className="text-[13px] text-[#5a5f72] mt-1">
                  {experience} • {district}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#f8f9fb] border border-[#e7e9ef]">
                <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#5a5f72]">
                  3. Payout Setup
                </p>
                <p className="text-[14.5px] font-bold text-[#dc143c] mt-1">{payoutMethod}</p>
                <p className="text-[13px] text-[#5a5f72]">{payoutNumber}</p>
                <p className="text-[12px] text-amber-700 font-semibold mt-1">
                  Status: Pending Confirmation
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#fff1f3] border border-[#f9cbd4] flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#dc143c] shrink-0 mt-0.5" />
              <div className="text-[13.5px] text-[#181b29]">
                <strong>What happens next?</strong> Once your application is confirmed, you&apos;ll
                receive your personal Reseller tracking link &amp; dropshipping margin sheet via SMS
                and email at <strong>{mobile}</strong>. No stock purchase needed — we pack and
                deliver directly to your customers across Bangladesh!
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#d3d7e0] bg-white hover:border-[#181b29] text-[#181b29] text-[14px] font-semibold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Storefront</span>
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#dc143c] hover:bg-[#b81031] text-white text-[14.5px] font-bold transition-colors"
              >
                <span>Browse Products to Share</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Header Banner */}
      <div className="text-center max-w-[660px] mx-auto mb-8">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fff1f3] border border-[#f9cbd4] text-[#dc143c] text-[12px] font-bold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Reselling &amp; Dropshipping Program</span>
        </span>
        <h1 className="font-[family-name:var(--font-poppins)] text-[20px] sm:text-[25px] font-bold text-[#181b29] leading-tight">
          Become a Banglar Alo Shop Reseller
        </h1>
        <p className="text-[12px] sm:text-[12px] text-[#5a5f72] mt-2">
          Free to join, zero stock to buy. Share Sharee, Punjabi, Kameez, Abaya, Shirts &amp; Polos
          with your network and earn on every delivered order.
        </p>
      </div>

      {/* 3-Step Indicator */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-8">
        {[
          { num: 1 as const, label: "About You", icon: UserCheck },
          { num: 2 as const, label: "How You Sell", icon: Share2 },
          { num: 3 as const, label: "Payout", icon: Wallet },
        ].map((item) => {
          const Icon = item.icon;
          const isCurrent = step === item.num;
          const isDone = step > item.num;
          return (
            <div
              key={item.num}
              className={`flex items-center gap-2.5 p-3 sm:p-4 rounded-2xl border transition-all ${
                isCurrent
                  ? "border-[#dc143c] bg-[#fff1f3]/70 shadow-xs"
                  : isDone
                  ? "border-[#181b29] bg-[#181b29] text-white"
                  : "border-[#e7e9ef] bg-[#f8f9fb] text-[#5a5f72]"
              }`}
            >
              <span
                className={`w-8 h-8 rounded-full grid place-items-center text-[13px] font-bold shrink-0 ${
                  isCurrent
                    ? "bg-[#dc143c] text-white"
                    : isDone
                    ? "bg-white text-[#181b29]"
                    : "bg-white border border-[#d3d7e0] text-[#5a5f72]"
                }`}
              >
                {isDone ? <Check className="w-4 h-4" /> : item.num}
              </span>
              <div className="min-w-0">
                <p
                  className={`text-[11px] uppercase tracking-wider font-bold ${
                    isDone ? "text-white/75" : "text-[#5a5f72]"
                  }`}
                >
                  Step {item.num}
                </p>
                <p
                  className={`text-[13px] sm:text-[14.5px] font-bold truncate ${
                    isDone ? "text-white" : "text-[#181b29]"
                  }`}
                >
                  {item.label}
                </p>
              </div>
              <Icon
                className={`hidden sm:block w-4 h-4 ml-auto shrink-0 ${
                  isCurrent ? "text-[#dc143c]" : isDone ? "text-white/80" : "text-[#5a5f72]/60"
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-[#e7e9ef] bg-white p-6 sm:p-8 shadow-sm space-y-6"
      >
        {/* STEP 1: ABOUT YOU */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="pb-3 border-b border-[#e7e9ef]">
              <h2 className="text-[19px] font-bold text-[#181b29]">1. About You</h2>
              <p className="text-[13.5px] text-[#5a5f72]">
                Tell us who you are so we can set up your dropshipping reseller profile.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                  Full Name <span className="text-[#dc143c]">*</span>
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#d3d7e0] text-[14.5px] outline-none focus:border-[#dc143c]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                  Mobile Number <span className="text-[#dc143c]">*</span>
                </label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="017XX-XXXXXX"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#d3d7e0] text-[14.5px] outline-none focus:border-[#dc143c]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                  Email Address <span className="text-[#dc143c]">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#d3d7e0] text-[14.5px] outline-none focus:border-[#dc143c]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                  Age (Optional)
                </label>
                <input
                  type="number"
                  min={16}
                  max={80}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 24"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#d3d7e0] text-[14.5px] outline-none focus:border-[#dc143c]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                  Gender
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#d3d7e0] bg-white text-[14.5px] outline-none focus:border-[#dc143c]"
                >
                  <option value="Prefer not to say">Prefer not to say</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: HOW YOU SELL */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="pb-3 border-b border-[#e7e9ef]">
              <h2 className="text-[19px] font-bold text-[#181b29]">2. How You Sell</h2>
              <p className="text-[13.5px] text-[#5a5f72]">
                Select the platforms or circles where you plan to share and dropship our clothing.
              </p>
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#181b29] mb-2">
                Where will you sell? <span className="text-[#dc143c]">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {SELL_CHANNELS.map((ch) => {
                  const selected = channels.includes(ch);
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => toggleChannel(ch)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-[13.5px] font-semibold transition-all cursor-pointer ${
                        selected
                          ? "bg-[#dc143c] border-[#dc143c] text-white"
                          : "bg-white border-[#d3d7e0] text-[#181b29] hover:border-[#dc143c]"
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" />}
                      <span>{ch}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                  Facebook Page / Profile Link (Optional)
                </label>
                <input
                  type="url"
                  value={profileLink}
                  onChange={(e) => setProfileLink(e.target.value)}
                  placeholder="https://facebook.com/your-fashion-page"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#d3d7e0] text-[14.5px] outline-none focus:border-[#dc143c]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                  Selling Experience
                </label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#d3d7e0] bg-white text-[14.5px] outline-none focus:border-[#dc143c]"
                >
                  {EXPERIENCE_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                  District
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#d3d7e0] bg-white text-[14.5px] outline-none focus:border-[#dc143c]"
                >
                  {BD_DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: PAYOUT */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="pb-3 border-b border-[#e7e9ef]">
              <h2 className="text-[19px] font-bold text-[#181b29]">3. Payout &amp; Account</h2>
              <p className="text-[13.5px] text-[#5a5f72]">
                Choose where we should send your dropshipping commission payouts.
              </p>
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#181b29] mb-2">
                Payout Method <span className="text-[#dc143c]">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(["bKash", "Nagad", "Bank Transfer"] as const).map((method) => {
                  const active = payoutMethod === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPayoutMethod(method)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? "border-[#dc143c] bg-[#fff1f3]/70 ring-1 ring-[#dc143c]"
                          : "border-[#e7e9ef] hover:border-[#181b29]"
                      }`}
                    >
                      <p className="text-[14.5px] font-bold text-[#181b29]">{method}</p>
                      <p className="text-[12px] text-[#5a5f72] mt-0.5">
                        {method === "Bank Transfer"
                          ? "Weekly bank settlement"
                          : "Fast mobile wallet payout"}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                  {payoutMethod} Account / Number <span className="text-[#dc143c]">*</span>
                </label>
                <input
                  type="text"
                  value={payoutNumber}
                  onChange={(e) => setPayoutNumber(e.target.value)}
                  placeholder={
                    payoutMethod === "Bank Transfer"
                      ? "Bank Name & Account No."
                      : "01XXXXXXXXX"
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-[#d3d7e0] text-[14.5px] outline-none focus:border-[#dc143c]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#181b29] mb-1.5">
                  Create Password <span className="text-[#dc143c]">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full pl-4 pr-11 py-2.5 rounded-xl border border-[#d3d7e0] text-[14.5px] outline-none focus:border-[#dc143c]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5a5f72] hover:text-[#dc143c] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Program Terms */}
            <div className="p-4 rounded-2xl bg-[#f8f9fb] border border-[#e7e9ef] space-y-2">
              <p className="text-[13px] font-bold text-[#181b29] inline-flex items-center gap-1.5">
                <Store className="w-4 h-4 text-[#dc143c]" />
                <span>Reseller &amp; Dropshipping Terms</span>
              </p>
              <ul className="text-[12.5px] text-[#5a5f72] space-y-1 list-disc list-inside">
                <li>Earn commission on every completed order brought through your reseller link or orders.</li>
                <li>Zero inventory or upfront stock investment required — we ship directly to buyers.</li>
                <li>Self-purchases and duplicate/fake orders are excluded; commission reverses on returns.</li>
              </ul>

              <label className="flex items-center gap-2.5 pt-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="w-4 h-4 accent-[#dc143c] rounded cursor-pointer"
                />
                <span className="text-[13.5px] font-semibold text-[#181b29]">
                  I agree to the Reseller &amp; Dropshipping Program terms
                </span>
              </label>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[13.5px] font-semibold">
            {errorMsg}
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="pt-2 flex items-center justify-between gap-3 border-t border-[#e7e9ef]">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#d3d7e0] bg-white hover:border-[#181b29] text-[#181b29] text-[14px] font-semibold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <span className="text-[12.5px] text-[#5a5f72]">Step {step} of 3</span>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="ml-auto inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#dc143c] hover:bg-[#b81031] text-white text-[14.5px] font-bold transition-colors cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="ml-auto inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#dc143c] hover:bg-[#b81031] disabled:opacity-60 text-white text-[14.5px] font-bold shadow-lg shadow-[#dc143c]/25 transition-colors cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Submit Application</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
