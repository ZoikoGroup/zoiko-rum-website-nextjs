import React from "react";
import type { Metadata } from "next";
import {
  ContractControlsHero,
  ContractFeaturesStrip,
  ContractWaysToStart,
  ContractMilestonesOperate,
  ContractEnterpriseGovernance,
  ContractIndependentFirms,
  ContractFaqSection,
  ContractCtaBanner,
} from "@/components/contract-controls";

export const metadata: Metadata = {
  title: "Contracts & Controls — Governed Engagements | Zoikorum",
  description:
    "Turn agreed work into a contract that stays connected to delivery. ZoikoRum brings scope, commercial terms, approvals, signatures, milestones, and version history into one governed engagement record.",
};

export default function ContractControlsPage() {
  return (
    <div className="w-full bg-[#F5F5F4] text-gray-900 overflow-hidden">
      {/* 1. Hero Section */}
      <ContractControlsHero />

      {/* 2. 4-Column Feature Capability Strip */}
      <ContractFeaturesStrip />

      {/* 3. Three Ways to Start */}
      <ContractWaysToStart />

      {/* 4. Milestones You Can Actually Operate */}
      <ContractMilestonesOperate />

      {/* 5. Enterprise Contract Governance (Dark Theme) */}
      <ContractEnterpriseGovernance />

      {/* 6. For Independent Professionals & Firms */}
      <ContractIndependentFirms />

      {/* 7. Frequently Answered Questions */}
      <ContractFaqSection />

      {/* 8. Ready to Streamline CTA */}
      <ContractCtaBanner />
    </div>
  );
}
