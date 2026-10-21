import {
  MilestoneFunding,
  OnThisPageNav,
  MilestoneFundingClarity,
  Milestone,
  HowItWorks,
  FundingReview,
  BuyerProfessionalPerspectives,
  ChangesReEvaluation,
  FailuresRecovery,
  EvidenceRecords,
  MilestoneFundingFaq,
  NextStepCallout,
} from "@/components/milestone-funding";

export default function MilestoneFundingPage() {
  return (
    <main>
      <MilestoneFunding />
      <OnThisPageNav />
      <MilestoneFundingClarity />
      <Milestone />
      <HowItWorks />
      <FundingReview />
      <BuyerProfessionalPerspectives />
      <ChangesReEvaluation />
      <FailuresRecovery />
      <EvidenceRecords />
      <MilestoneFundingFaq />
      <NextStepCallout />
    </main>
  );
}
