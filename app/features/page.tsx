import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CategoryNav } from "@/components/features/category-nav";
import { FeaturesHero } from "@/components/features/features-hero";
import { NoCodeBuilder } from "@/components/features/no-code-builder";
import { AIEngine } from "@/components/features/ai-engine";
import { ReviewerWorkflows } from "@/components/features/reviewer-workflows";
import { Disbursement } from "@/components/features/disbursement";
import { SecurityAnalytics } from "@/components/features/security-analytics";
import { IntegrationWall } from "@/components/features/integration-wall";
import { TechSpecModal } from "@/components/features/tech-spec-modal";
import { FeaturesCTA } from "@/components/features/features-cta";

export default function FeaturesPage() {
  return (
    <>
      <Header activePage="features" />
      <main className="flex-1">
        <FeaturesHero />
        <CategoryNav />
        <NoCodeBuilder />
        <AIEngine />
        <ReviewerWorkflows />
        <Disbursement />
        <SecurityAnalytics />
        <IntegrationWall />
        <TechSpecModal />
        <FeaturesCTA />
      </main>
      <Footer />
    </>
  );
}
