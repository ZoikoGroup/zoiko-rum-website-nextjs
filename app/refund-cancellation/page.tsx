import React from 'react';
import type { Metadata } from 'next';
import {
  RefundHero,
  RefundSubNav,
  RefundInputs,
  RefundLayers,
  RefundHowItWorks,
  RefundImpactPreview,
  RefundRequestFlow,
  RefundEvaluation,
  RefundBothSides,
  RefundEnterprise,
  RefundBoundaries,
  RefundRecords,
  RefundImageStrip,
  RefundFaq,
  RefundCtaBanner,
} from '@/components/refund-cancellation';

export const metadata: Metadata = {
  title: 'Refund & Cancellation — Governed, Version-Aware Handling | Zoikorum',
  description:
    'Clear cancellation and refund handling when an engagement changes. ZoikoRum connects requests to the governing contract, delivery state, payment state, approvals and dispute status.',
};

export default function RefundCancellationPage() {
  return (
    <div className="w-full bg-[#F6F5F2] text-gray-900 overflow-hidden">
      {/* 1. Hero with Impact Preview & Timeline Cards */}
      <RefundHero />

      {/* 2. Sticky On-Page Sub Navigation */}
      <RefundSubNav />

      {/* 3. Five Governed Inputs */}
      <RefundInputs />

      {/* 4. Seven Layers, Kept Separate */}
      <RefundLayers />

      {/* 5. Six Governed Stages */}
      <RefundHowItWorks />

      {/* 6. Cancellation Impact Preview (Scenario Switcher) */}
      <RefundImpactPreview />

      {/* 7. Request Flow (Interactive Demo Form) */}
      <RefundRequestFlow />

      {/* 8. Refund Evaluation & Execution */}
      <RefundEvaluation />

      {/* 9. Buyer & Professional Experience */}
      <RefundBothSides />

      {/* 10. Enterprise Controls (Dark Theme) */}
      <RefundEnterprise />

      {/* 11. Dispute, Support & Legal Boundaries */}
      <RefundBoundaries />

      {/* 12. Records & Evidence */}
      <RefundRecords />

      {/* 13. Image Strip */}
      <RefundImageStrip />

      {/* 14. Frequently Asked Questions */}
      <RefundFaq />

      {/* 15. Next Steps CTA Banner */}
      <RefundCtaBanner />
    </div>
  );
}
