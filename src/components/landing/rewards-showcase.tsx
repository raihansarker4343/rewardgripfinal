"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  RewardArt,
  RewardCategoryIcon,
  RewardItemBadge,
} from "@/components/illustrations";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SEED_REWARDS } from "@/data/seed-data";
import { formatCurrency } from "@/lib/utils";
import type { RewardCategory } from "@/types/database";

const CATEGORY_META: {
  key: RewardCategory;
  label: string;
}[] = [
  { key: "cash", label: "Cash" },
  { key: "gift_cards", label: "Gift Cards" },
  { key: "credit_card", label: "Credit Card" },
  { key: "donations", label: "Donations" },
];

export function RewardsShowcase() {
  const [category, setCategory] = useState<RewardCategory>("cash");
  const [offset, setOffset] = useState(0);

  const filtered = SEED_REWARDS.filter((r) => r.category === category);
  const visible =
    filtered.length <= 3
      ? filtered
      : [0, 1, 2].map((i) => filtered[(offset + i) % filtered.length]);

  const handleCategoryChange = (val: string) => {
    setCategory(val as RewardCategory);
    setOffset(0);
  };

  return (
    <section
      id="rewards"
      className="scroll-mt-24 border-y border-[#E5E7EB]/80 bg-white py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Rewards"
              title="Choose from 50+ rewards"
              subtitle="Redeem instantly for cash, prepaid cards, premium brands or a cause you care about."
            />
          </Reveal>
          <Tabs value={category} onValueChange={handleCategoryChange} className="w-full lg:w-auto">
            <TabsList className="w-full justify-start gap-1.5 overflow-x-auto rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-1.5 shadow-[0_2px_10px_-4px_rgba(17,24,39,0.06)] sm:w-auto sm:justify-center sm:rounded-full">
              {CATEGORY_META.map((cat) => (
                <TabsTrigger
                  key={cat.key}
                  value={cat.key}
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl px-4.5 font-outfit text-sm font-semibold text-[#4B5563] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#111827] data-[state=active]:translate-y-0 data-[state=active]:bg-[#1E1B4B] data-[state=active]:text-white data-[state=active]:shadow-[0_6px_18px_-4px_rgba(30,27,75,0.38)] sm:rounded-full sm:px-5"
                >
                  <RewardCategoryIcon category={cat.key} className="h-4.5 w-4.5" />
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="mt-10 flex min-h-[305px] flex-wrap justify-center gap-6 [&>*]:w-full md:[&>*]:w-[calc(33.333%-1rem)]">
          {visible.map((reward) => (
            <motion.article
              key={reward.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="group overflow-hidden rounded-3xl border border-[#E5E7EB]/80 bg-white shadow-lg ring-1 ring-inset ring-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A059]/50 hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#1E1B4B] to-[#0F172A] ring-1 ring-inset ring-white/15">
                <RewardArt
                  category={reward.category}
                  color={reward.accent_color}
                  provider={reward.provider}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                {/* Subtle glassmorphic inner frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-t-3xl border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                />
                <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <RewardItemBadge
                        provider={reward.provider}
                        category={reward.category}
                        className="h-10 w-10"
                      />
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3E3BC] drop-shadow-xs">
                        {reward.provider}
                      </span>
                    </div>
                    <span className="inline-flex h-7 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-3 font-outfit text-[11px] leading-none font-semibold tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-sm">
                      {reward.delivery_estimate}
                    </span>
                  </div>
                  <p className="max-w-[58%] font-outfit text-lg leading-tight font-extrabold tracking-tight text-white drop-shadow-xs">
                    {reward.name}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-[#E5E7EB]/70 bg-white p-5">
                <span className="text-sm font-medium text-[#4B5563]">
                  Available range
                </span>
                <span className="font-outfit font-tabular text-base font-extrabold text-[#111827]">
                  {formatCurrency(reward.min_cents)} –{" "}
                  {formatCurrency(reward.max_cents)}
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {filtered.length > 3 && (
          <div className="mt-9 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setOffset((prev) => (prev - 1 + filtered.length) % filtered.length)
              }
              aria-label="Previous rewards"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] shadow-sm transition-all duration-200 hover:scale-105 hover:border-[#1E1B4B] hover:bg-[#1E1B4B] hover:text-white hover:shadow-md active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            {/* Subtle interactive slide position indicators */}
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Reward slide position">
              {filtered.map((item, idx) => {
                const active = idx === offset % filtered.length;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setOffset(idx)}
                    aria-label={`Show rewards starting from ${item.name}`}
                    aria-selected={active}
                    role="tab"
                    className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                      active
                        ? "w-6 bg-[#1E1B4B]"
                        : "w-2 bg-[#D1D5DB] hover:bg-[#9CA3AF]"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setOffset((prev) => (prev + 1) % filtered.length)}
              aria-label="Next rewards"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] shadow-sm transition-all duration-200 hover:scale-105 hover:border-[#1E1B4B] hover:bg-[#1E1B4B] hover:text-white hover:shadow-md active:scale-95"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
