import {
  AuditabilityHero,
  TheEvidenceChainSection,
  RepresentativeEventFamiliesSection,
  AuditabilityBoundariesSection,
  CurrentnessAndCorrectionsSection,
  ReadingAnAuditEventSection,
  RestrictedEvidenceSection,
  AiTraceabilitySection,
  AuditSpecialistHandoffsSection,
  AuditabilityFaqSection,
  RelatedGovernanceSection,
  AuditClosingBoundarySection,
} from "@/components/auditability";

export default function AuditabilityPage() {
  return (
    <main>
      <AuditabilityHero />
      <TheEvidenceChainSection />
      <RepresentativeEventFamiliesSection />
      <AuditabilityBoundariesSection />
      <CurrentnessAndCorrectionsSection />
      <ReadingAnAuditEventSection />
      <RestrictedEvidenceSection />
      <AiTraceabilitySection />
      <AuditSpecialistHandoffsSection />
      <AuditabilityFaqSection />
      <RelatedGovernanceSection />
      <AuditClosingBoundarySection />
    </main>
  );
}
