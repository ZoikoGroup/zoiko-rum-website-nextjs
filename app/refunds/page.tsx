import {
  RefundCancellationHero,
  SubNavigation,
  FiveInputs,
  SevenLayers,
  RefundCancellationStages,
  CancellationImpactPreview,
  RequestFlow,
  RefundEvaluationExecution,
  BuyerProfessionalExperience,
  DisputeSupportLegal,
  RecordsEvidence,
  RefundCancellationFaq,
  NextStepCallout,
} from "@/components/refunds";

export default function refundsPage() {
  return (
    <main>
      <RefundCancellationHero />
      <SubNavigation />
      <FiveInputs />
      <SevenLayers />
      <RefundCancellationStages />
      <CancellationImpactPreview />
      <RequestFlow />
      <RefundEvaluationExecution />
      <BuyerProfessionalExperience />
      <DisputeSupportLegal />
      <RecordsEvidence />
      <RefundCancellationFaq />
      <NextStepCallout />
    </main>
  );
}
