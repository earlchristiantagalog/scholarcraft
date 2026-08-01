import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { EnterpriseHero } from "@/components/enterprise/enterprise-hero";
import { IntegrationDiagram } from "@/components/enterprise/integration-diagram";
import { CorePillars } from "@/components/enterprise/core-pillars";
import { ProcurementCenter } from "@/components/enterprise/procurement-center";
import { CaseStudy } from "@/components/enterprise/case-study";
import { ComplianceAccordion } from "@/components/enterprise/compliance-accordion";
import { EnterpriseCTA } from "@/components/enterprise/enterprise-cta";

export default function EnterprisePage() {
  return (
    <>
      <Header activePage="enterprise" />
      <main className="flex-1">
        <EnterpriseHero />
        <IntegrationDiagram />
        <CorePillars />
        <ProcurementCenter />
        <CaseStudy />
        <ComplianceAccordion />
        <EnterpriseCTA />
      </main>
      <Footer />
    </>
  );
}
