import {
  MilestonesAndDeliverables,
  WhatMilestonesMakeClear,
  MilestoneLifecycle,
  MilestoneAnatomy,
  EvidenceSubmission,
  MilestoneAcceptanceContext,
  StaleStateAndVersioning,
  PaymentRelationship,
  ForBuyersAndProfessionals,
  ThreeImageCards,
  MilestoneFAQ,
  MilestoneGetStarted,
} from "@/components/milestones";

export default function MilestonesPage() {
  return (
    <main>
      <MilestonesAndDeliverables />
      <WhatMilestonesMakeClear />
      <MilestoneLifecycle />
      <MilestoneAnatomy />
      <EvidenceSubmission />
      <MilestoneAcceptanceContext />
      <StaleStateAndVersioning />
      <PaymentRelationship />
      <ForBuyersAndProfessionals />
      <ThreeImageCards />
      <MilestoneFAQ />
      <MilestoneGetStarted />
    </main>
  );
}
