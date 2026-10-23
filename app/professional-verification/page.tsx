import {
  ProfVerificationHero,
  ProfVerificationNav,
  Meaning,
  HowItWorks,
  Currentness,
  ForBuyers,
  ForProfessionals,
  Privacy,
  RelatedSignals,
  ProfFaq,
  ProfNextStep,
} from "@/components/professional-verification";

export default function ProfessionalVerificationpage() {
  return (
    <main>
      <ProfVerificationHero />
      <ProfVerificationNav />
      <Meaning />
      <HowItWorks />
      <Currentness />
      <ForBuyers />
      <ForProfessionals />
      <Privacy />
      <RelatedSignals />
      <ProfFaq />
      <ProfNextStep />
    </main>
  );
}
