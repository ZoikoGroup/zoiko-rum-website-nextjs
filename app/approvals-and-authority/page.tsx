import type { Metadata } from "next";
import {
  ApprovalsHero,
  ApprovalsAuthorityDefinitions,
  ApprovalsHowItWorks,
  ApprovalsDecisionTypes,
  ApprovalsDelegationConflicts,
  ApprovalsWhatItDoesntDo,
  ApprovalsDecisionRecord,
  ApprovalsFAQ,
  ApprovalsCtaBanner,
} from "@/components/approvals-and-authority";

export const metadata: Metadata = {
  title:
    "Approvals & Authority — ZoikoRum | Engagement Decisions & Recorded Authority",
  description:
    "Understand who may authorize engagement decisions, what they are approving, and how those decisions should be recorded.",
};

export default function ApprovalsAndAuthorityPage() {
  return (
    <main className="w-full bg-[#F5F5F2] text-[#14202B]">
      <ApprovalsHero />
      <ApprovalsAuthorityDefinitions />
      <ApprovalsHowItWorks />
      <ApprovalsDecisionTypes />
      <ApprovalsDelegationConflicts />
      <ApprovalsWhatItDoesntDo />
      <ApprovalsDecisionRecord />
      <ApprovalsFAQ />
      <ApprovalsCtaBanner />
    </main>
  );
}
