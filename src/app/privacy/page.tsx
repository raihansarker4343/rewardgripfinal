import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { LandingHeader } from "@/components/landing/landing-header";
import { LandingFooter } from "@/components/landing/landing-footer";
import { PRIVACY_LAST_UPDATED, PRIVACY_SECTIONS } from "@/data/privacy-content";

export const metadata: Metadata = {
  title: "Privacy Policy | RewardGrip",
  description:
    "Read the RewardGrip Privacy Policy covering how we collect, protect, and process account, survey-matching, anti-fraud, and payout data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#111827]">
      <LandingHeader />

      <main className="bg-white border-b border-[#E5E7EB]/80">
        {/* Top Editorial Header */}
        <div className="border-b border-[#E5E7EB] bg-[#FAF9F6]">
          <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16 xl:max-w-[1320px]">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] transition-colors hover:text-[#1E1B4B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to RewardGrip
            </Link>

            <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-outfit text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                  Legal
                </p>
                <h1 className="mt-2 font-outfit text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl lg:text-5xl">
                  Privacy Policy
                </h1>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4B5563]">
                  How{" "}
                  <span className="font-semibold text-[#1E1B4B]">rewardgrip.com</span>{" "}
                  collects, protects, and handles your personal data with transparency.
                </p>
              </div>

              <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-medium text-[#4B5563] shadow-xs">
                <ShieldCheck className="h-4 w-4 text-[#C5A059]" />
                <span>Last updated: {PRIVACY_LAST_UPDATED}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid: Sticky TOC + Legal Sections */}
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16 xl:max-w-[1320px]">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Desktop Sticky Table of Contents */}
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-24 rounded-2xl border border-[#E5E7EB] bg-[#FAF9F6] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1E1B4B]">
                  Contents
                </p>
                <nav aria-label="Privacy sections" className="mt-4 space-y-1.5">
                  {PRIVACY_SECTIONS.map((sec) => (
                    <a
                      key={sec.slug}
                      href={`#${sec.slug}`}
                      className="flex items-baseline gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-[#4B5563] transition-colors hover:bg-white hover:text-[#1E1B4B]"
                    >
                      <span className="font-mono text-xs font-semibold text-[#C5A059]">
                        {sec.number}
                      </span>
                      <span className="font-medium">{sec.title}</span>
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Legal Clauses */}
            <div className="space-y-10 lg:col-span-8">
              {PRIVACY_SECTIONS.map((sec) => (
                <section
                  key={sec.slug}
                  id={sec.slug}
                  className="scroll-mt-24 border-b border-[#F1F0EB] pb-8 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="rounded-md bg-[#1E1B4B] px-2 py-0.5 font-mono text-xs font-semibold text-[#E6D2A2]">
                      {sec.number}
                    </span>
                    <h2 className="font-outfit text-xl font-bold tracking-tight text-[#111827] sm:text-2xl">
                      {sec.title}
                    </h2>
                  </div>

                  <div className="mt-4 space-y-3.5">
                    {sec.clauses.map((clause) => (
                      <p
                        key={clause.id}
                        className="text-[15px] leading-relaxed text-[#374151]"
                      >
                        <span className="mr-2 font-mono text-xs font-semibold text-[#9A7633]">
                          {clause.id}
                        </span>
                        {clause.text}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
