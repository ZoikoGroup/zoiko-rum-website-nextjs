import React from 'react';
import type { Metadata } from 'next';
import {
  PolicyEngineHero,
  PolicyEngineSubNav,
  PolicyEngineGoverns,
  PolicyEngineProfile,
  PolicyEngineHowItWorks,
  PolicyEngineRuleBuilder,
  PolicyEngineEligibility,
  PolicyEngineAuthority,
  PolicyEngineProjection,
  PolicyEngineExceptions,
  PolicyEngineExplainability,
  PolicyEngineEnterpriseModel,
  PolicyEngineResponsibleAi,
  PolicyEngineFaq,
  PolicyEngineCtaBanner,
} from '@/components/policy-engine';

export const metadata: Metadata = {
  title: 'Policy Engine — Governed Engagement Rules | Zoikorum',
  description:
    'A governed engagement, not another manual checklist. Policy Engine evaluates approved buyer-policy conditions before work starts and at every step after.',
};

export default function PolicyEnginePage() {
  return (
    <div className="w-full bg-[#F6F5F2] text-gray-900 overflow-hidden">
      {/* 1. Hero Section with Live Example & 4-Column Feature Capability Strip */}
      <PolicyEngineHero />

      {/* 2. Sticky On-Page Sub Navigation */}
      <PolicyEngineSubNav />

      {/* 3. What Policy Engine Governs (The 7 Questions) */}
      <PolicyEngineGoverns />

      {/* 4. Policy Profile & Live Evaluation Trace */}
      <PolicyEngineProfile />

      {/* 5. How A Policy Works (6-Part Deterministic Sequence) */}
      <PolicyEngineHowItWorks />

      {/* 6. Build Rules Without Code (Visual Rule Builder) */}
      <PolicyEngineRuleBuilder />

      {/* 7. Eligibility & Verification Matrix */}
      <PolicyEngineEligibility />

      {/* 8. Authority & Approvals (Policy Engine Owns vs Approval Workflows Owns) */}
      <PolicyEngineAuthority />

      {/* 9. Contracts, Payment & Change (Projection across Domains) */}
      <PolicyEngineProjection />

      {/* 10. Exception Management (Waiver Dossier & Governed Review) */}
      <PolicyEngineExceptions />

      {/* 11. Explainability & Decision Evidence (Immutable Decision Record) */}
      <PolicyEngineExplainability />

      {/* 12. Enterprise Operating Model (Dark Theme) */}
      <PolicyEngineEnterpriseModel />

      {/* 13. Responsible AI Boundary */}
      <PolicyEngineResponsibleAi />

      {/* 14. Frequently Asked Questions */}
      <PolicyEngineFaq />

      {/* 15. Get Started CTA Banner */}
      <PolicyEngineCtaBanner />
    </div>
  );
}
