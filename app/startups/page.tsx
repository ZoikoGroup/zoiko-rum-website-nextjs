import type { Metadata } from "next";
import {
  StartupHero,
  StartupProofStrip,
  StartupHelpCategories,
  StartupWorkspace,
  StartupLifecycleStepper,
  StartupDefineNeed,
  StartupTrustVerification,
  StartupProposalContract,
  StartupDeliveryPayment,
  StartupEngagementRecords,
  StartupProfessionalsFirms,
  StartupGrowWithoutReplatforming,
  StartupResponsibleAI,
  StartupFAQ,
  StartupFinalCta,
} from "@/components/startups";

export const metadata: Metadata = {
  title: "Startups — ZoikoRum | Specialist Expertise Without Permanent Headcount",
  description:
    "Find credible professional expertise for defined startup needs, then keep proposals, scope, contracts, payment workflows and engagement records connected in one governed marketplace.",
};

export default function StartupsPage() {
  return (
    <main className="w-full bg-[#F3F4F0] text-[#10212B]">
      <StartupHero />
      <StartupProofStrip />
      <StartupHelpCategories />
      <StartupWorkspace />
      <StartupLifecycleStepper />
      <StartupDefineNeed />
      <StartupTrustVerification />
      <StartupProposalContract />
      <StartupDeliveryPayment />
      <StartupEngagementRecords />
      <StartupProfessionalsFirms />
      <StartupGrowWithoutReplatforming />
      <StartupResponsibleAI />
      <StartupFAQ />
      <StartupFinalCta />
    </main>
  );
}
