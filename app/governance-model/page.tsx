import {
  GovernanceHeroSection,
  GovernanceModelExplanationSection,
  GovernanceInOneViewSection,
  GovernanceLayersSection,
  AnatomyOfGovernedDecisionSection,
  EngagementLifecycleHandoffsSection,
  ProvenanceStaysWithTheSourceSection,
  ExceptionsAndSafeFailureSection,
  AudienceViewsSection,
  SpecialistDetailSection,
  GovernanceFaqSection,
  GovernanceModelClosingBoundary,
} from "@/components/governance-model";

export default function GovernanceModelPage() {
  return (
    <main>
      <GovernanceHeroSection />
      <GovernanceModelExplanationSection />
      <GovernanceInOneViewSection />
      <GovernanceLayersSection />
      <AnatomyOfGovernedDecisionSection />
      <EngagementLifecycleHandoffsSection />
      <ProvenanceStaysWithTheSourceSection />
      <ExceptionsAndSafeFailureSection />
      <AudienceViewsSection />
      <SpecialistDetailSection />
      <GovernanceFaqSection />
      <GovernanceModelClosingBoundary />
    </main>
  );
}
