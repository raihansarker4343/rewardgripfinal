"use client";

import { ArrowRight } from "lucide-react";
import { StepPayoutArt, StepSignupArt, StepSurveyArt } from "@/components/illustrations";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const STEPS = [
  {
    n: "01",
    title: "Create your free account",
    text: "Sign up with email or a social account in seconds. No long onboarding forms.",
    Art: StepSignupArt,
  },
  {
    n: "02",
    title: "Take matched surveys",
    text: "Pick surveys with the payout, time and rating shown upfront, matched to your profile.",
    Art: StepSurveyArt,
  },
  {
    n: "03",
    title: "Get Paid",
    text: "Withdraw cash or redeem from 50+ rewards",
    Art: StepPayoutArt,
  },
];

function StepConnectorArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 36"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Animated curved dashed golden arc */}
      <path
        d="M6 30C34 4 84 4 112 28"
        className="stroke-[#C5A059]/60"
        strokeWidth="2"
        strokeDasharray="4.5 4.5"
        strokeLinecap="round"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="18"
          to="0"
          dur="2.2s"
          repeatCount="indefinite"
        />
      </path>
      {/* Crisp Champagne Gold arrowhead pointing down-right into next step card */}
      <path
        d="M104 28.5L113.5 29.5L111.5 20"
        className="stroke-[#C5A059]/75"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HowItWorksSection() {
  const scrollToAuth = () => {
    document.getElementById("auth-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="how-it-works" className="scroll-mt-24 bg-white py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="From sign-up to payout in three steps"
            subtitle="No points maze and no fine print. You always see what a survey pays before you start."
          />
        </Reveal>

        <div className="relative mt-16">
          {/* Desktop Connecting Curved Dotted SVG Arrows (Card 1 -> Card 2, Card 2 -> Card 3) */}
          <StepConnectorArrow className="absolute -top-8 left-[33.333%] z-10 hidden h-9 w-28 -translate-x-1/2 md:block lg:w-32" />
          <StepConnectorArrow className="absolute -top-8 left-[66.666%] z-10 hidden h-9 w-28 -translate-x-1/2 md:block lg:w-32" />

          <div className="grid gap-6 md:grid-cols-3 lg:gap-7">
            {STEPS.map(({ n, title, text, Art }, idx) => (
              <Reveal key={n} delay={idx * 0.08}>
                <article className="group h-full rounded-3xl border border-[#E5E7EB] bg-white p-4 shadow-[0_12px_40px_-20px_rgba(17,24,39,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A059]/40 hover:shadow-[0_20px_50px_-15px_rgba(17,24,39,0.08)]">
                  <div className="overflow-hidden rounded-2xl border border-[#F1F5F9] bg-[#F8F9FC]">
                    <Art
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                      title={title}
                    />
                  </div>
                  <div className="px-2.5 pt-5 pb-3.5">
                    <span className="inline-flex items-center rounded-full border border-[#C5A059]/40 bg-[#1E1B4B] px-3 py-0.5 font-outfit text-[11px] font-bold uppercase tracking-wider text-[#E6D2A2] shadow-[0_2px_6px_-2px_rgba(30,27,75,0.22)]">
                      STEP {n}
                    </span>
                    <h3 className="mt-3.5 font-outfit text-xl font-bold tracking-tight text-[#111827]">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">{text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button
            size="lg"
            onClick={scrollToAuth}
            className="group/cta rounded-2xl px-8 font-outfit font-bold shadow-[0_10px_24px_-8px_rgba(30,27,75,0.32)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_18px_34px_-10px_rgba(30,27,75,0.42)] active:translate-y-0 active:scale-[0.99]"
          >
            Start earning now{" "}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/cta:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}
