"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { SupportArt } from "@/components/illustrations";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SEED_FAQS } from "@/data/seed-data";

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-24 border-t border-[#E6E4DD] bg-white py-24">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions, answered"
            subtitle="Everything you need to know about earning and cashing out."
          />
          <SupportArt className="mt-8 w-full max-w-[320px]" title="rewardgrip.com support team" />
          <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-[#E6E4DD] bg-[#F7F6F2] p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF0FA] text-[#1E1B4B]">
                <MessageCircle className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="font-outfit text-sm font-bold text-[#111827]">Still have questions?</p>
                <p className="text-xs text-[#4B5563]">Our concierge team usually replies in 15 minutes.</p>
              </div>
            </div>
            <Button asChild size="sm" variant="outline" className="shrink-0">
              <Link href="/help">
                Help center <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-7">
          <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3.5">
            {SEED_FAQS.map((item, idx) => (
              <AccordionItem key={item.q} value={`faq-${idx}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent className="whitespace-pre-line">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
