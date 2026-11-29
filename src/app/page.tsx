import { LandingHeader } from "@/components/landing/landing-header";
import { HeroSection } from "@/components/landing/hero-section";
import { StatsBand } from "@/components/landing/stats-band";
import { HowItWorksSection } from "@/components/landing/how-it-works";
import { RewardsShowcase } from "@/components/landing/rewards-showcase";
import { ReviewsSection } from "@/components/landing/reviews-section";
import { ComparisonSection } from "@/components/landing/comparison-section";
import { MobileAppSection } from "@/components/landing/mobile-app-section";
import { FaqSection } from "@/components/landing/faq-section";
import { CtaBand } from "@/components/landing/cta-band";
import { LandingFooter } from "@/components/landing/landing-footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F7F6F2]">
      <LandingHeader />
      <main>
        <HeroSection />
        <StatsBand />
        <HowItWorksSection />
        <RewardsShowcase />
        <ReviewsSection />
        <ComparisonSection />
        <MobileAppSection />
        <FaqSection />
        <CtaBand />
      </main>
      <LandingFooter />
    </div>
  );
}
