import {
  IntegrationHero,
  HowDoIIntegrateSection,
  GuideFinderSection,
  GuideDetailSection,
  GuideChecklistsSection,
  SandboxWorkspaceSection,
  IntegrationAuthoritySection,
  GuideStatesSection,
  RelatedRoutesSection,
  IntegrationFaqSection,
  IntegrationClosingBoundary,
} from "@/components/integration-guides";

export default function IntegrationGuidesPage() {
  return (
    <main>
      <IntegrationHero />
      <HowDoIIntegrateSection />
      <GuideFinderSection />
      <GuideDetailSection />
      <GuideChecklistsSection />
      <SandboxWorkspaceSection />
      <IntegrationAuthoritySection />
      <GuideStatesSection />
      <RelatedRoutesSection />
      <IntegrationFaqSection />
      <IntegrationClosingBoundary />
    </main>
  );
}
