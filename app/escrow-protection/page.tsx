import React from 'react';
import type { Metadata } from 'next';
import {
  EscrowHero,
  EscrowSubNav,
  EscrowCapabilities,
  EscrowHowItWorks,
  EscrowWorkspace,
  EscrowReleaseConditions,
  EscrowPerspectives,
  EscrowHolds,
  EscrowImageStrip,
  EscrowEnterprise,
  EscrowMarketLegal,
  EscrowRecord,
  EscrowFaq,
  EscrowCtaBanner,
} from '@/components/escrow-protection';

export const metadata: Metadata = {
  title: 'Escrow Protection — Milestone-Linked Funding & Release | Zoikorum',
  description:
    'Where supported, ZoikoRum connects funding and release workflows to agreed milestones, acceptance, approvals, holds and dispute state — so buyers and professionals can see what must happen before funds move.',
};

export default function EscrowProtectionPage() {
  return (
    <div className="w-full bg-[#F6F5F2] text-gray-900 overflow-hidden">
      {/* 1. Hero with Example Engagement Card */}
      <EscrowHero />

      {/* 2. Sticky On-Page Sub Navigation */}
      <EscrowSubNav />

      {/* 3. Four Capability Cards */}
      <EscrowCapabilities />

      {/* 4. How Protection Works (Buyer / Professional / Platform) */}
      <EscrowHowItWorks />

      {/* 5. Milestone Funding Workspace (Scenario Switcher) */}
      <EscrowWorkspace />

      {/* 6. Release Conditions & State Explorer */}
      <EscrowReleaseConditions />

      {/* 7. Buyer & Professional Perspectives */}
      <EscrowPerspectives />

      {/* 8. Holds, Changes & Disputes */}
      <EscrowHolds />

      {/* 9. Image Strip */}
      <EscrowImageStrip />

      {/* 10. Enterprise Controls & Authority (Dark Theme) */}
      <EscrowEnterprise />

      {/* 11. Market, Provider & Legal Mechanism */}
      <EscrowMarketLegal />

      {/* 12. Payment Record & Engagement Evidence */}
      <EscrowRecord />

      {/* 13. Frequently Asked Questions */}
      <EscrowFaq />

      {/* 14. Get Started CTA Banner */}
      <EscrowCtaBanner />
    </div>
  );
}
