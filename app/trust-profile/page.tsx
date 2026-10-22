import type { Metadata } from "next";
import {
  TrustProfileHero,
  TrustProfileNav,
  VerificationSignals,
  StandingEligibility,
  ProfessionalRecord,
  OwnerPreview,
  FirmVsIndividual,
  CorrectionsSupport,
  TrustProfileFaq,
  TrustProfileNextStep,
} from "@/components/trust-profile";

export const metadata: Metadata = {
  title: "Trust Profile — Inspectable Professional Trust | Zoikorum",
  description:
    "See the approved trust signals behind a professional or firm — what was checked, the scope it applies to, whether it is current, and other permitted marketplace evidence.",
};

export default function TrustProfilePage() {
  return (
    <main className="bg-[#F6F4EF] text-[#141A21]">
      <TrustProfileHero />
      <TrustProfileNav />
      <VerificationSignals />
      <StandingEligibility />
      <ProfessionalRecord />
      <OwnerPreview />
      <FirmVsIndividual />
      <CorrectionsSupport />
      <TrustProfileFaq />
      <TrustProfileNextStep />
    </main>
  );
}
