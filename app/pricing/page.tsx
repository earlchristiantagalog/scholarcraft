"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PricingHero } from "@/components/pricing/pricing-hero";
import { PricingCards } from "@/components/pricing/pricing-cards";
import { VolumeCalculator } from "@/components/pricing/volume-calculator";
import { FeatureComparison } from "@/components/pricing/feature-comparison";
import { ProcurementBanner } from "@/components/pricing/procurement-banner";
import { PricingFAQ } from "@/components/pricing/pricing-faq";
import { PricingCTA } from "@/components/pricing/pricing-cta";

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      <Header activePage="pricing" />
      <main className="flex-1">
        <PricingHero annual={annual} onAnnualChange={setAnnual} />
        <PricingCards annual={annual} />
        <VolumeCalculator />
        <FeatureComparison />
        <ProcurementBanner />
        <PricingFAQ />
        <PricingCTA />
      </main>
      <Footer />
    </>
  );
}
