import {
  Verification,
  Dimensions,
  HowItWorks,
  Workspace,
  CurrentnessMaintenance,
  EligibilityJurisdiction,
  CorrectionsSupport,
  BuyerPublicInterpretation,
  FirmVsIndividual,
  VerificationFaq,
  VerificationNextStepCallout,
} from "@/components/verification";

export default function Verificationpage() {
  return (
    <main>
      <Verification />
      <Dimensions />
      <HowItWorks />
      <Workspace />
      <CurrentnessMaintenance />
      <EligibilityJurisdiction />
      <CorrectionsSupport />
      <BuyerPublicInterpretation />
      <FirmVsIndividual />
      <VerificationFaq />
      <VerificationNextStepCallout />
    </main>
  );
}
