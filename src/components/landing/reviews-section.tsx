"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BadgeCheck, Star } from "lucide-react";
import { QuoteGlyph } from "@/components/illustrations";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SEED_REVIEWS } from "@/data/seed-data";

const BREAKDOWN = [
  { stars: 5, pct: 86 },
  { stars: 4, pct: 10 },
  { stars: 3, pct: 3 },
  { stars: 2, pct: 1 },
  { stars: 1, pct: 0 },
];

export function ReviewsSection() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(SEED_REVIEWS.length / perPage);
  const current = SEED_REVIEWS.slice(page * perPage, page * perPage + perPage);

  return (
    <section id="reviews" className="mx-auto max-w-[1200px] scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <SectionHeading
            align="left"
            eyebrow="Reviews"
            title="Trusted by members worldwide"
            subtitle="Real payouts from real people. Here is what our community says."
          />
        </Reveal>
        <Reveal delay={0.06} className="lg:col-span-5">
          <div className="flex items-center gap-6 rounded-3xl border border-[#E6E4DD] bg-white p-6 pp-shadow-soft">
            <div className="text-center">
              <p className="font-outfit font-tabular text-5xl font-black text-[#111827]">4.8</p>
              <div className="mt-1 flex items-center justify-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[#C5A059] text-[#C5A059]" />
                ))}
              </div>
              <p className="mt-1 font-tabular text-xs text-[#4B5563]">12,400+ reviews</p>
            </div>
            <div className="flex-1 space-y-1.5">
              {BREAKDOWN.map((row) => (
                <div key={row.stars} className="flex items-center gap-2 font-tabular text-xs text-[#4B5563]">
                  <span className="w-3 font-semibold">{row.stars}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#F1F0EB]">
                    <div className="h-full rounded-full bg-[#C5A059]" style={{ width: `${row.pct}%` }} />
                  </div>
                  <span className="w-8 text-right">{row.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {current.map((review, idx) => (
          <motion.figure
            key={review.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="relative flex flex-col justify-between rounded-3xl border border-[#E6E4DD] bg-white p-7 pp-shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:pp-shadow-lift"
          >
            <QuoteGlyph className="absolute top-6 right-6 h-7 w-9 opacity-30" />
            <div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#C5A059] text-[#C5A059]" />
                ))}
              </div>
              <blockquote className="mt-4 text-[15px] leading-relaxed text-[#374151]">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
            </div>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-[#F1F2F6] pt-4">
              <Image
                src={`/images/avatar-${(idx % 3) + 1}.svg`}
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 rounded-full border border-[#E5E7EB]"
              />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 font-outfit text-sm font-bold text-[#111827]">
                  {review.name}
                  <BadgeCheck className="h-4 w-4 text-[#1E1B4B]" aria-label="Verified member" />
                </p>
                <p className="text-xs text-[#6B7280]">{review.location}</p>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
          aria-label="Previous testimonials"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] shadow-sm transition-colors hover:border-[#C5A059]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setPage(i)}
            aria-label={`Show testimonials page ${i + 1}`}
            className={`h-2.5 cursor-pointer rounded-full transition-all ${
              page === i ? "w-7 bg-[#1E1B4B]" : "w-2.5 bg-[#D1D5DB] hover:bg-[#9CA3AF]"
            }`}
          />
        ))}
        <button
          type="button"
          onClick={() => setPage((p) => (p + 1) % totalPages)}
          aria-label="Next testimonials"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] shadow-sm transition-colors hover:border-[#C5A059]"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
