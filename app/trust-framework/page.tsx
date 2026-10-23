import {
  TrustHero,
  TrustDimensions,
  TrustStates,
  TrustSignalsOverview,
  ForBuyersChecklist,
  DisputesConcerns,
  ForProfessionalsTrust,
  TrustCurrentness,
  TrustFaq,
  TrustNextStep,
} from "@/components/trust-framework";

export default function TrustFrameworkPage() {
  return (
    <main>
      <TrustHero />
      <TrustDimensions />
      <TrustStates />
      <TrustSignalsOverview />
      <DisputesConcerns />
      <ForBuyersChecklist />
      <ForProfessionalsTrust />
      <TrustCurrentness />
      <TrustFaq />
      <TrustNextStep />
    </main>
  );
}
