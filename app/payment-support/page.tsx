import {
  PaymentSupportHero,
  ChoosePaymentIssue,
  PaymentSupportCapabilities,
  PaymentSupportStages,
  SignedWorkspace,
  StageOwnersSupport,
  HoldsDisputesSecurity,
  CaseTrackingEvidence,
  PaymentSupportFaq,
  NextStepCallout,
} from "@/components/payment-support";

export default function PaymentSupportPage() {
  return (
    <main>
      <PaymentSupportHero />
      <ChoosePaymentIssue />
      <PaymentSupportCapabilities />
      <PaymentSupportStages />
      <SignedWorkspace />
      <StageOwnersSupport />
      <HoldsDisputesSecurity />
      <CaseTrackingEvidence />
      <PaymentSupportFaq />
      <NextStepCallout />
    </main>
  );
}
