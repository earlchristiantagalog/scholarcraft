"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SolutionsHero } from "@/components/solutions/solutions-hero";
import { HigherEducation } from "@/components/solutions/higher-education";
import { NonProfits } from "@/components/solutions/non-profits";
import { CorporateCSR } from "@/components/solutions/corporate-csr";
import { ComparisonMatrix } from "@/components/solutions/comparison-matrix";
import { CaseStudies } from "@/components/solutions/case-studies";
import { SecurityBanner } from "@/components/solutions/security-banner";
import { SolutionsCTA } from "@/components/solutions/solutions-cta";

const segments: Record<string, React.ReactNode> = {
  "higher-ed": <HigherEducation />,
  nonprofit: <NonProfits />,
  corporate: <CorporateCSR />,
};

export default function SolutionsPage() {
  const [activePersona, setActivePersona] = useState("higher-ed");

  return (
    <>
      <Header activePage="solutions" />
      <main className="flex-1">
        <SolutionsHero
          activePersona={activePersona}
          onPersonaChange={setActivePersona}
        />

        <section id="segment-content" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              key={activePersona}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {segments[activePersona]}
            </motion.div>
          </div>
        </section>

        <ComparisonMatrix />
        <CaseStudies />
        <SecurityBanner />
        <SolutionsCTA />
      </main>
      <Footer />
    </>
  );
}
