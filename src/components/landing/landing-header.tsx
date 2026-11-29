"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import { PearlPulseLogo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/context/app-state-context";
import { LANGUAGES } from "@/data/seed-data";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#rewards", label: "Rewards" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
];

export function LandingHeader() {
  const { profile, setLanguage, isAuthenticated } = useAppState();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-[#E5E7EB]/70 bg-white/90 backdrop-blur-md transition-shadow duration-300",
        scrolled && "shadow-[0_4px_20px_-10px_rgba(17,24,39,0.07)]"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 xl:max-w-[1320px]">
        <Link href="/" aria-label="rewardgrip.com home" className="shrink-0">
          <PearlPulseLogo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2 text-sm font-semibold text-[#4B5563] transition-colors duration-200 hover:text-[#111827]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <label className="relative hidden items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-sm shadow-[0_1px_2px_rgba(17,24,39,0.03)] transition-colors duration-200 hover:border-[#C5A059] sm:flex">
            <Globe className="h-4 w-4 shrink-0 text-[#9A7633]" />
            <span className="sr-only">Language</span>
            <select
              id="landing-language"
              name="language"
              aria-label="Language"
              value={profile.language}
              onChange={(e) => setLanguage(e.target.value)}
              className="cursor-pointer appearance-none bg-transparent pr-1 font-medium text-[#111827] focus:outline-none"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </label>

          {isAuthenticated ? (
            <Button asChild size="sm" className="whitespace-nowrap">
              <Link href="/dashboard">
                Dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          ) : (
            <Button asChild size="sm" className="whitespace-nowrap">
              <a href="#auth-card">
                Get started <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
