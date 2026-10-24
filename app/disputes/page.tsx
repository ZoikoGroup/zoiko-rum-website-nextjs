import {
  DisputeResolution,
  DisputeRoutingSection,
  DisputeProcessStages,
  PaymentImpactSection,
  CaseStateAndPathsSection,
  AdjacentRoutesSection,
  DisputesFaqSection,
  DisputeNextStepBoundary,
} from "@/components/disputes";

export default function DisputesPage() {
  return (
    <main>
      <DisputeResolution />
      <DisputeRoutingSection />
      <DisputeProcessStages />
      <PaymentImpactSection />
      <CaseStateAndPathsSection />
      <AdjacentRoutesSection />
      <DisputesFaqSection />
      <DisputeNextStepBoundary />
    </main>
  );
}
