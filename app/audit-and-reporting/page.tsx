import React from "react";
import type { Metadata } from "next";
import {
  AuditReportingHero,
  AuditReportingProductView,
  AuditReportingTimeline,
  AuditReportingWorkspace,
  AuditReportingReportFamilies,
  AuditReportingMetricDefinitions,
  AuditReportingEvidenceBanner,
  AuditReportingExportBuilder,
  AuditReportingRolesPrivacy,
  AuditReportingArchitecture,
  AuditReportingResponsibleAi,
  AuditReportingFaq,
  AuditReportingCtaBanner,
} from "@/components/audit-and-reporting";

export const metadata: Metadata = {
  title: "Audit & Reporting — Durable Evidence & Engagement Governance | Zoikorum",
  description:
    "Trace every material engagement decision — and keep the evidence connected. ZoikoRum brings decisions, changes, approvals and governed engagement events into an inspectable audit trail, with controlled evidence exports.",
};

export default function AuditReportingPage() {
  return (
    <div className="w-full bg-[#F4F3EF] text-gray-900 overflow-hidden">
      {/* 1. Hero Section: Trace every material decision */}
      <AuditReportingHero />

      {/* 2. Product Audit View: One engagement, fully inspectable */}
      <AuditReportingProductView />

      {/* 3. Engagement Audit Timeline: Reconstruct one engagement, event by event */}
      <AuditReportingTimeline />

      {/* 4. Organization Reporting Workspace: Analyze governed activity across engagements */}
      <AuditReportingWorkspace />

      {/* 5. Report Families: Start from the decision you need to make */}
      <AuditReportingReportFamilies />

      {/* 6. Metric Definitions & Freshness: A number you can look inside */}
      <AuditReportingMetricDefinitions />

      {/* 7. Evidence Source Connection Banner: Evidence that stays with its source */}
      <AuditReportingEvidenceBanner />

      {/* 8. Controlled Export Builder: Export is a governed action — not a convenience download */}
      <AuditReportingExportBuilder />

      {/* 9. Roles, Privacy & Jurisdiction: Who sees what — decided before data leaves */}
      <AuditReportingRolesPrivacy />

      {/* 10. Enterprise Use Cases: Built for the teams who review the work */}
      <AuditReportingArchitecture />

      {/* 11. Responsible AI: AI can summarize. Source evidence governs. */}
      <AuditReportingResponsibleAi />

      {/* 12. Questions & Details (Interactive FAQ) */}
      <AuditReportingFaq />

      {/* 13. Get Started CTA Banner */}
      <AuditReportingCtaBanner />
    </div>
  );
}
