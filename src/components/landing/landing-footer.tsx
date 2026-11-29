"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe, ShieldCheck } from "lucide-react";
import { PearlPulseLogo } from "@/components/brand/logo";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAppState } from "@/context/app-state-context";
import { LANGUAGES } from "@/data/seed-data";

const LEGAL_COPY: Record<string, { title: string; body: string }> = {
  Privacy: {
    title: "Privacy Policy",
    body: "rewardgrip.com encrypts account credentials and anonymizes market research responses. We never sell personal email addresses or private identifiers to third parties.",
  },
  Terms: {
    title: "Terms of Service",
    body: "Members must provide honest, consistent responses. Minimum cashout starts at $1.00 for gift cards and $5.00 for PayPal and Virtual Visa payouts.",
  },
  Contact: {
    title: "Contact rewardgrip.com",
    body: "Reach our 24/7 member support concierge anytime from the Help section inside your dashboard or email support@rewardgrip.com.",
  },
  Imprint: {
    title: "Corporate Imprint",
    body: "rewardgrip.com Rewards Studio — Market Insights & Digital Rewards Platform. Operated with transparent payout SLAs.",
  },
  "Do not sell my personal information": {
    title: "Privacy & Data Preferences",
    body: "You can opt out of optional promotional communications or request full account data deletion anytime in Settings.",
  },
};

const PRODUCT_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Rewards", href: "#rewards" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

const MEMBER_LINKS = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Cashout", href: "/cashout" },
  { label: "Settings", href: "/settings" },
  { label: "Help center", href: "/help" },
];

export function LandingFooter() {
  const { profile, setLanguage } = useAppState();
  const [activeDoc, setActiveDoc] = useState<string | null>(null);

  const linkClass = "text-sm text-[#9CA3AF] transition-colors hover:text-white";

  return (
    <>
      <footer className="relative overflow-hidden bg-[#111827] text-white">
        <div aria-hidden="true" className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-[#C5A059]/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1200px] px-4 pt-16 pb-10 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <PearlPulseLogo dark />
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
                Curated paid surveys with upfront payouts, fast cashouts and a calm, respectful experience.
              </p>
              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-[#D1D5DB]">
                <ShieldCheck className="h-4 w-4 text-[#C5A059]" /> 256-bit encrypted payouts
              </p>
              <label className="mt-6 flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm">
                <Globe className="h-4 w-4 text-[#C5A059]" />
                <span className="sr-only">Language</span>
                <select
                  id="footer-language"
                  name="footerLanguage"
                  aria-label="Language"
                  value={profile.language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="cursor-pointer appearance-none bg-transparent pr-1 font-medium text-white focus:outline-none [&>option]:text-[#111827]"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E6D2A2]">Product</p>
                <ul className="mt-4 space-y-3">
                  {PRODUCT_LINKS.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className={linkClass}>
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E6D2A2]">Members</p>
                <ul className="mt-4 space-y-3">
                  {MEMBER_LINKS.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={linkClass}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E6D2A2]">Legal</p>
                <ul className="mt-4 space-y-3">
                  {Object.keys(LEGAL_COPY).map((label) => (
                    <li key={label}>
                      {label === "Terms" || label === "Privacy" ? (
                        <Link href={label === "Terms" ? "/terms" : "/privacy"} className={linkClass}>
                          {label}
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveDoc(label)}
                          className={`${linkClass} cursor-pointer text-left`}
                        >
                          {label}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
            <p>© 2026 rewardgrip.com. All rights reserved.</p>
            <p>Made for members in 16 languages.</p>
          </div>
        </div>
      </footer>

      <Dialog open={Boolean(activeDoc)} onOpenChange={() => setActiveDoc(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{activeDoc ? LEGAL_COPY[activeDoc]?.title : ""}</DialogTitle>
            <DialogDescription>rewardgrip.com policy information</DialogDescription>
          </DialogHeader>
          <p className="text-sm leading-relaxed text-[#4B5563]">
            {activeDoc ? LEGAL_COPY[activeDoc]?.body : ""}
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
