import type { Metadata } from "next";
import {
  DisclaimerHero,
  DisclaimerKeyFacts,
  DisclaimerRelationshipModel,
  DisclaimerPlatformRole,
  DisclaimerNoAdvice,
  DisclaimerVerification,
  DisclaimerSuitability,
  DisclaimerNoGuarantee,
  DisclaimerJurisdiction,
  DisclaimerSpecialistHandoffs,
  DisclaimerCurrentness,
  DisclaimerFAQ,
  DisclaimerRelatedLegal,
  DisclaimerCTA,
} from "@/components/professional-disclaimer";

export const metadata: Metadata = {
  title: "Professional Disclaimer — ZoikoRum",
  description:
    "ZoikoRum provides marketplace and professional-engagement infrastructure; independent professionals or firms provide the underlying professional services.",
};

export default function ProfessionalDisclaimerPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F5]">
      <DisclaimerHero />
      <DisclaimerKeyFacts />
      <DisclaimerRelationshipModel />
      <DisclaimerPlatformRole />
      <DisclaimerNoAdvice />
      <DisclaimerVerification />
      <DisclaimerSuitability />
      <DisclaimerNoGuarantee />
      <DisclaimerJurisdiction />
      <DisclaimerSpecialistHandoffs />
      <DisclaimerCurrentness />
      <DisclaimerFAQ />
      <DisclaimerRelatedLegal />
      <DisclaimerCTA />
    </main>
  );
}
