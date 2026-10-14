import type { Metadata } from "next";
import {
  HowItWorksHero,
  HowItWorksLifecycle,
  Stage1Describe,
  Stage2DiscoverEvaluate,
  Stage3ProposeDefine,
  Stage4ApproveContract,
  Stage5FundDeliverAccept,
  Stage6CompleteRetain,
  NonLinearChanges,
  EnterpriseOverlay,
  ProfessionalsFlow,
  EngagementRecords,
  HowItWorksFAQ,
  StartWhereYouAre,
} from "@/components/how-it-works";

export const metadata: Metadata = {
  title: "How It Works — Governed Professional Services | Zoikorum",
  description:
    "From need to completed engagement in one governed flow. ZoikoRum connects discovery, evaluation, proposals, contracts, milestones, supported payment protection and engagement records.",
};

export default function HowItWorksPage() {
  return (
    <main>
      <HowItWorksHero />
      <HowItWorksLifecycle />
      <Stage1Describe />
      <Stage2DiscoverEvaluate />
      <Stage3ProposeDefine />
      <Stage4ApproveContract />
      <Stage5FundDeliverAccept />
      <Stage6CompleteRetain />
      <NonLinearChanges />
      <EnterpriseOverlay />
      <ProfessionalsFlow />
      <EngagementRecords />
      <HowItWorksFAQ />
      <StartWhereYouAre />
    </main>
  );
}
