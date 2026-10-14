import type { Metadata } from "next";
import {
  SecurityHero,
  SecurityAssuranceRoutes,
  SecurityDomainsTable,
  SecurityBoundaries,
  SecurityGovernanceRecords,
  SecurityVettedVsSecure,
  SecurityResponsibleAI,
  SecurityJurisdictions,
  SecurityOperationalRoutes,
  SecurityReviewChecklist,
  SecurityReviewerPaths,
  SecurityFAQ,
  SecurityInspectTrust,
} from "@/components/security-compliance";

export const metadata: Metadata = {
  title: "Security & Compliance — Governed Professional Services | Zoikorum",
  description:
    "Trust should be visible before an engagement begins. ZoikoRum connects security, privacy, governance and evidence to the professional-services lifecycle.",
};

export default function SecurityCompliancePage() {
  return (
    <main>
      <SecurityHero />
      <SecurityAssuranceRoutes />
      <SecurityDomainsTable />
      <SecurityBoundaries />
      <SecurityGovernanceRecords />
      <SecurityVettedVsSecure />
      <SecurityResponsibleAI />
      <SecurityJurisdictions />
      <SecurityOperationalRoutes />
      <SecurityReviewChecklist />
      <SecurityReviewerPaths />
      <SecurityFAQ />
      <SecurityInspectTrust />
    </main>
  );
}
