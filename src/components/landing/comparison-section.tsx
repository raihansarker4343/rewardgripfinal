"use client";

import { Check, Sparkles, X } from "lucide-react";
import { PearlPulseLogo } from "@/components/brand/logo";
import { ShieldArt } from "@/components/illustrations";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const ROWS = [
  { label: "Minimum payout", ours: "From $5.00", theirs: "From $20.00 or more" },
  { label: "Survey inventory", ours: "Thousands every day", theirs: "Limited daily supply" },
  { label: "Disqualifications", ours: "Fewer, thanks to AI matching", theirs: "Frequent, often mid-survey" },
  { label: "Payout speed", ours: "Usually under 30 minutes", theirs: "Several business days" },
  { label: "Member support", ours: "24/7 concierge", theirs: "Email only" },
];

export function ComparisonSection() {
  return (
    <section className="border-y border-[#E6E4DD] bg-white py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Why rewardgrip.com"
            title="Built to respect your time"
            subtitle="A side-by-side look at what changes when you switch."
          />
        </Reveal>

        <div className="relative mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E6E4DD] bg-white pp-shadow-lift lg:flex">
            <ShieldArt className="h-16 w-16" title="rewardgrip.com verified quality" />
          </div>

          <Reveal>
            <div className="h-full rounded-[32px] border border-[#C5A059]/60 bg-linear-to-b from-[#FBF6EC]/80 to-white p-7 pp-shadow-soft sm:p-9">
              <div className="flex items-center justify-between gap-3">
                <PearlPulseLogo />
                <span className="inline-flex items-center gap-1 rounded-full bg-[#1E1B4B] px-3 py-1 text-xs font-bold text-[#E6D2A2]">
                  <Sparkles className="h-3.5 w-3.5" /> Recommended
                </span>
              </div>
              <ul className="mt-8 divide-y divide-[#EFE6D2]">
                {ROWS.map((row) => (
                  <li key={row.label} className="flex items-center gap-4 py-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1E1B4B] text-[#C5A059]">
                      <Check className="h-4 w-4 stroke-[2.5]" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7633]">{row.label}</p>
                      <p className="font-outfit font-tabular text-base font-bold text-[#111827]">{row.ours}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-[32px] border border-[#E6E4DD] bg-[#F7F6F2] p-7 sm:p-9">
              <div className="flex h-10 items-center justify-between gap-3">
                <h3 className="font-outfit text-xl font-bold text-[#4B5563]">Other platforms</h3>
                <span className="rounded-full border border-[#E6E4DD] bg-white px-3 py-1 text-xs font-medium text-[#6B7280]">
                  Legacy panels
                </span>
              </div>
              <ul className="mt-8 divide-y divide-[#E6E4DD]">
                {ROWS.map((row) => (
                  <li key={row.label} className="flex items-center gap-4 py-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E6E4DD] text-[#6B7280]">
                      <X className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">{row.label}</p>
                      <p className="font-outfit font-tabular text-base font-semibold text-[#4B5563]">{row.theirs}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
