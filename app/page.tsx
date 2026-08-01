import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { HowItWorks } from "@/components/how-it-works";
import { TemplateShowcase } from "@/components/templates";
import { Metrics } from "@/components/metrics";
import { Pricing } from "@/components/pricing";
import { FAQ } from "@/components/faq";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <HowItWorks />
        <TemplateShowcase />
        <Metrics />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
