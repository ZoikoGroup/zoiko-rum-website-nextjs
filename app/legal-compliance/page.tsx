import React from 'react';
import type { Metadata } from 'next';
import {
  LegalHero,
  LegalProofs,
  LegalTeams,
  LegalLifecycle,
  LegalRequirements,
  LegalQualification,
  LegalAuthority,
  LegalContracts,
  LegalWorkspace,
  LegalPrivacy,
  LegalExceptions,
  LegalEvidence,
  LegalCrossBorder,
  LegalIntegration,
  LegalFaq,
} from '@/components/legal-compliance';

export const metadata: Metadata = {
  title: 'Legal & Compliance Teams — Authority, Evidence and Control | Zoikorum',
  description:
    'Engage external legal, compliance, privacy and regulatory expertise with clearer authority, evidence and control — connected to requirements, verification, contracts and source-linked records.',
};

export default function LegalCompliancePage() {
  return (
    <div className="w-full bg-[#F6F5F2] text-gray-900 overflow-hidden">
      {/* 1. Hero with Portrait & Proof Chips */}
      <LegalHero />

      {/* 2. Four Proofs */}
      <LegalProofs />

      {/* 3. Teams & Jobs */}
      <LegalTeams />

      {/* 4. Governed Engagement Lifecycle */}
      <LegalLifecycle />

      {/* 5. Requirements & Jurisdiction Context */}
      <LegalRequirements />

      {/* 6. Professional / Firm Qualification */}
      <LegalQualification />

      {/* 7. Authority & Approvals (Seven Roles) */}
      <LegalAuthority />

      {/* 8. Contracts, Scope & Change */}
      <LegalContracts />

      {/* 9. Legal & Compliance Workspace */}
      <LegalWorkspace />

      {/* 10. Privacy, Security & Safe Data (Dark Panel) */}
      <LegalPrivacy />

      {/* 11. Exceptions & Escalation */}
      <LegalExceptions />

      {/* 12. Evidence, Records & Auditability */}
      <LegalEvidence />

      {/* 13. Cross-Border & Regulated Services */}
      <LegalCrossBorder />

      {/* 14. Integration & Enterprise Evaluation */}
      <LegalIntegration />

      {/* 15. Frequently Asked Questions */}
      <LegalFaq />
    </div>
  );
}
