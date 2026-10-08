import React from "react";
import type { Metadata } from "next";
import {
  ApprovalWorkflowsHero,
  ApprovalWorkflowsCapabilities,
  ApprovalWorkflowsCheckpoints,
  ApprovalWorkflowsPlan,
  ApprovalWorkflowsDecisionPacket,
  ApprovalWorkflowsRoleAuthority,
  ApprovalWorkflowsChangeControl,
  ApprovalWorkflowsPayment,
  ApprovalWorkflowsDelegation,
  ApprovalWorkflowsResponsibleAi,
  ApprovalWorkflowsStakeholders,
  ApprovalWorkflowsFaq,
  ApprovalWorkflowsCtaBanner,
} from "@/components/approval-workflows";

export const metadata: Metadata = {
  title: "Approval Workflows — Governed Multi-Level Decisions | Zoikorum",
  description:
    "Route professional-services decisions through explicit approval paths connected to policy, contracts, milestones, changes, and payment protection. Approvers get context; engagements keep clear proof of who decided what, when, and under which authority.",
};

export default function ApprovalWorkflowsPage() {
  return (
    <div className="w-full bg-[#F4F3EF] text-gray-900 overflow-hidden">
      {/* 1. Hero Section with Multi-Stage Interactive Decision Context */}
      <ApprovalWorkflowsHero />

      {/* 2. 5-Column Feature Capability Strip */}
      <ApprovalWorkflowsCapabilities />

      {/* 3. Where Approval Workflows Apply (6 Checkpoints + Featured Diff Review) */}
      <ApprovalWorkflowsCheckpoints />

      {/* 4. Approval Plan (Resolved Route for One Decision + Stage 2 Quorum) */}
      <ApprovalWorkflowsPlan />

      {/* 5. Decision Packet · Approver Workspace (Context, Redlines & Audit Log) */}
      <ApprovalWorkflowsDecisionPacket />

      {/* 6. Role & Authority Model (Separation of Responsibilities) */}
      <ApprovalWorkflowsRoleAuthority />

      {/* 7. Contracts, SOWs & Change Control (Version Invariance) */}
      <ApprovalWorkflowsChangeControl />

      {/* 8. Milestones, Acceptance & Payment (Consensus vs Money Movement) */}
      <ApprovalWorkflowsPayment />

      {/* 9. Delegation & Escalation (Continuity without Authority Leakage) */}
      <ApprovalWorkflowsDelegation />

      {/* 10. Responsible AI (AI Summarizes, Accountable Humans Decide) */}
      <ApprovalWorkflowsResponsibleAi />

      {/* 11. Multi-Stakeholder Experience (Built for Corporate Approvers) */}
      <ApprovalWorkflowsStakeholders />

      {/* 12. Questions & Details (Interactive FAQ) */}
      <ApprovalWorkflowsFaq />

      {/* 13. Get Started CTA Banner */}
      <ApprovalWorkflowsCtaBanner />
    </div>
  );
}
