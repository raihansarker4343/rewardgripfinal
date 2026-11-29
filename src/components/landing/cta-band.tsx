"use client";

import { ArrowRight, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { CtaRingsArt } from "@/components/illustrations";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function CtaBand() {
  const scrollToAuth = () => {
    document.getElementById("auth-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="bg-[#F7F6F2] px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] bg-linear-to-br from-[#2E296E] via-[#1E1B4B] to-[#15133A] px-6 py-14 text-center sm:px-14 sm:py-16">
          <CtaRingsArt className="pointer-events-none absolute inset-0 h-full w-full" />
          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold text-[#E6D2A2]">
              <Sparkles className="h-3.5 w-3.5" /> +10% bonus on your first 10 surveys with an invite code
            </span>
            <h2 className="mt-5 font-outfit text-3xl leading-tight font-black tracking-tight text-white sm:text-5xl">
              Your opinion is worth more than you think
            </h2>
            <p className="mt-4 text-base text-[#C9C8E3] sm:text-lg">
              Join 120,000+ members turning spare minutes into PayPal cash, Visa cards and gift cards.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button variant="gold" size="lg" onClick={scrollToAuth} className="w-full px-8 font-outfit font-bold sm:w-auto">
                Create free account <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-white/20 bg-white/5 px-8 text-white hover:border-white/40 hover:bg-white/10 sm:w-auto"
              >
                <a href="#rewards">Explore rewards</a>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#C9C8E3]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#C5A059]" /> 256-bit encrypted payouts
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-[#C5A059]" /> We never sell your identity
              </span>
            </div>
          </div>
        </div>
      </Reveal>
      </div>
    </section>
  );
}
