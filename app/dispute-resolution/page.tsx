import React from 'react';
import type { Metadata } from 'next';
import {
  DisputeHero,
  DisputeSubNav,
  DisputePrinciples,
  DisputeIssues,
  DisputeHowItWorks,
  DisputeWorkspace,
  DisputeFiling,
  DisputeEvidence,
  DisputePayment,
  DisputeRoutes,
  DisputeSafeguards,
  DisputeEnterprise,
  DisputeRecord,
  DisputeGlobal,
  DisputeImageStrip,
  DisputeFaq,
  DisputeCtaBanner,
} from '@/components/dispute-resolution';

export const metadata: Metadata = {
  title: 'Dispute Resolution — Evidence-Led, Governed Process | Zoikorum',
  description:
    'Resolve disputes with the engagement record in view. ZoikoRum connects a dispute to the scope, versions, messages, deliverables, acceptance decisions and payment state behind the engagement.',
};

export default function DisputeResolutionPage() {
  return (
    <div className="w-full bg-[#F6F5F2] text-gray-900 overflow-hidden">
      {/* 1. Hero with Example Case Cards */}
      <DisputeHero />

      {/* 2. Sticky On-Page Sub Navigation */}
      <DisputeSubNav />

      {/* 3. Fair-Process Principles */}
      <DisputePrinciples />

      {/* 4. Common Issues, Framed Neutrally */}
      <DisputeIssues />

      {/* 5. Six Governed Stages */}
      <DisputeHowItWorks />

      {/* 6. Dispute Workspace (Outcome Toggle) */}
      <DisputeWorkspace />

      {/* 7. Case Readiness & Filing */}
      <DisputeFiling />

      {/* 8. Evidence Room */}
      <DisputeEvidence />

      {/* 9. Payment Holds & Protection */}
      <DisputePayment />

      {/* 10. Resolution Routes */}
      <DisputeRoutes />

      {/* 11. Buyer & Professional Safeguards */}
      <DisputeSafeguards />

      {/* 12. Enterprise Governance (Dark Theme) */}
      <DisputeEnterprise />

      {/* 13. Dispute Record & Case States */}
      <DisputeRecord />

      {/* 14. Global, Jurisdiction & Terms */}
      <DisputeGlobal />

      {/* 15. Image Strip */}
      <DisputeImageStrip />

      {/* 16. Frequently Asked Questions */}
      <DisputeFaq />

      {/* 17. Next Steps CTA Banner */}
      <DisputeCtaBanner />
    </div>
  );
}
