"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Clock3,
  Layers,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
  Zap,
} from "lucide-react";
import { AuthCard } from "@/components/landing/auth-card";
import { DashboardPreviewArt, RewardItemBadge } from "@/components/illustrations";
import { PARTNER_BRANDS } from "@/data/seed-data";

const HERO_BENEFITS = [
  { icon: Wallet, title: "Payout from $5.00", text: "Low threshold, no waiting weeks." },
  { icon: Layers, title: "Thousands of surveys", text: "Fresh matches every day." },
  { icon: ShieldCheck, title: "Fewer disqualifications", text: "AI matching before you start." },
  { icon: Zap, title: "Paid in under 30 min", text: "PayPal, Visa and gift cards." },
];

function RefinedGoldBrushUnderline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 14"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3 10.5C54 3.2 142 2.4 217 8.2"
        stroke="#C5A059"
        strokeWidth="4.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M14 12C72 6.8 148 6.2 208 10.2"
        stroke="#E6D2A2"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
        fill="none"
      />
    </svg>
  );
}

function HeroAmazedUserIllustration({ className = "" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Soft ambient Champagne & Indigo glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-1/2 h-64 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(251,246,236,0.65),rgba(238,242,255,0.3),transparent)] blur-2xl"
      />
      <Image
        src="/images/hero-real-human.png"
        alt="Excited member looking at smartphone rewards with floating PayPal card, Visa card, and golden survey coins"
        width={500}
        height={565}
        priority
        unoptimized
        sizes="(max-width: 1279px) 340px, 380px"
        className="pointer-events-none relative z-10 mx-auto h-auto max-h-[380px] w-auto object-contain mix-blend-multiply sm:max-h-[400px] xl:max-h-[420px] [mask-image:linear-gradient(to_bottom,#000_0%,#000_88%,transparent_100%)]"
      />
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-[#E5E7EB]/70">
      {/* Crisp Modern White Canvas with subtle radial glow & architectural dot-grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-x-0 top-0 h-[680px]"
          style={{
            background:
              "radial-gradient(ellipse 75% 55% at 50% 0%, rgba(251, 246, 236, 0.4) 0%, rgba(248, 250, 252, 0.4) 52%, rgba(255, 255, 255, 0) 100%)",
          }}
        />
        <div className="pp-dot-grid pp-fade-mask absolute inset-x-0 top-0 h-[720px] opacity-30" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-4 pt-8 pb-16 sm:px-6 lg:pt-14 xl:max-w-[1320px]">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:grid-cols-[1.15fr_0.72fr_0.94fr] xl:gap-6">
          {/* Left Headline & Bento Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 xl:col-span-1"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white py-1 pr-3.5 pl-1 text-xs font-semibold text-[#4B5563] shadow-[0_2px_8px_-2px_rgba(17,24,39,0.06)]">
              <span className="rounded-full bg-[#1E1B4B] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E6D2A2]">
                New
              </span>
              Instant PayPal payouts in under 30 minutes
            </span>

            <h1 className="mt-6 font-outfit text-[40px] leading-[1.04] font-black tracking-tight text-[#111827] sm:text-[54px] xl:text-[56px]">
              Earn{" "}
              <span className="relative inline-block whitespace-nowrap text-[#1E1B4B]">
                real cash
                <RefinedGoldBrushUnderline className="absolute -bottom-1.5 left-0 h-3.5 w-full" />
              </span>{" "}
              for sharing your opinion
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#4B5563]">
              Paid online surveys matched to your profile, with the payout and time shown before you start.
              Cash out to PayPal, Visa or 155+ gift cards.
            </p>

            <ul className="mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
              {HERO_BENEFITS.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="flex items-start gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_2px_10px_-4px_rgba(17,24,39,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A059]/60 hover:shadow-[0_12px_24px_-10px_rgba(17,24,39,0.09)]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FBF6EC] text-[#1E1B4B] ring-1 ring-[#C5A059]/25">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <span className="block font-outfit text-sm font-bold text-[#111827]">{title}</span>
                    <span className="mt-0.5 block text-xs text-[#4B5563]">{text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-2.5">
                {[1, 2, 3].map((n) => (
                  <Image
                    key={n}
                    src={`/images/avatar-${n}.svg`}
                    alt=""
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full border-2 border-white bg-[#F8FAFC] shadow-xs"
                  />
                ))}
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#1E1B4B] font-tabular text-[9px] font-bold text-[#E6D2A2] shadow-xs">
                  120k+
                </span>
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#C5A059] text-[#C5A059]" />
                  ))}
                </div>
                <p className="mt-0.5 text-xs text-[#4B5563]">
                  <span className="font-tabular font-bold text-[#111827]">4.8 / 5</span> from verified members
                </p>
              </div>
            </div>
          </motion.div>

          {/* Center Column: Amazed Member Holding Smartphone Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mx-auto flex w-full max-w-[340px] items-center justify-center lg:hidden xl:flex xl:max-w-none"
          >
            <HeroAmazedUserIllustration />
          </motion.div>

          {/* Right Unified Auth Card Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="flex flex-col items-center gap-6 lg:col-span-5 lg:items-end xl:col-span-1"
          >
            {/* Compact Center Illustration on standard lg (1024px–1279px) */}
            <div className="hidden w-full max-w-[320px] lg:block xl:hidden">
              <HeroAmazedUserIllustration />
            </div>
            <AuthCard />
          </motion.div>
        </div>

        {/* Product preview */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="relative mx-auto mt-16 max-w-[1080px] lg:mt-20"
        >
          <div className="rounded-[26px] border border-[#E5E7EB] bg-white p-2.5 shadow-[0_24px_60px_-15px_rgba(17,24,39,0.08)] sm:p-3.5">
            <DashboardPreviewArt className="rounded-[18px]" title="rewardgrip.com member dashboard preview" />
          </div>

          <div className="animate-pp-float absolute top-[16%] -left-4 hidden items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md md:flex lg:-left-10">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <BadgeCheck className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-outfit font-tabular text-sm font-bold text-[#111827]">+$3.29 credited</span>
              <span className="block text-xs text-[#4B5563]">Luxury Retail Study</span>
            </span>
          </div>

          <div className="animate-pp-float-slow absolute top-[48%] -right-4 hidden items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md md:flex lg:-right-10">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF0FA] text-[#1E1B4B]">
              <Clock3 className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-outfit font-tabular text-sm font-bold text-[#111827]">Paid out in 12 min</span>
              <span className="block text-xs text-[#4B5563]">PayPal Instant Cash</span>
            </span>
          </div>

          <div className="absolute -bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#C5A059]/40 bg-[#FBF6EC] px-4 py-2 font-tabular text-xs font-bold text-[#7A5D24] shadow-md sm:flex">
            <Sparkles className="h-4 w-4 text-[#C5A059]" />
            Day 4 of 6 welcome streak · +10% boost active
          </div>
        </motion.div>

        {/* Partner marquee */}
        <div className="mt-20">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
            Redeem with brands members love
          </p>
          <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            <div className="animate-pearl-marquee items-center gap-12">
              {[...PARTNER_BRANDS, ...PARTNER_BRANDS].map((brand, idx) => (
                <div
                  key={`${brand.name}-${idx}`}
                  className="flex shrink-0 items-center gap-2.5 opacity-90 transition-opacity hover:opacity-100"
                >
                  <RewardItemBadge
                    provider={brand.name}
                    category={brand.category}
                    className="h-8 w-8"
                  />
                  <span className="font-outfit text-base font-bold text-[#111827]">{brand.name}</span>
                  <span className="text-xs text-[#6B7280]">{brand.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
