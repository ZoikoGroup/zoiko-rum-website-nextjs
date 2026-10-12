import type { Metadata } from "next";
import {
  ProfessionalTiersHero,
  ProfessionalTiersFramework,
  ProfessionalTiersWhatContributes,
  ProfessionalTiersMentalModel,
  ProfessionalTiersWorkspace,
  ProfessionalTiersProgressionChanges,
  ProfessionalTiersBuyers,
  ProfessionalTiersBoundaries,
  ProfessionalTiersFairnessAI,
  ProfessionalTiersFAQ,
} from "@/components/professional-tiers";

export const metadata: Metadata = {
  title: "Professional Tiers — ZoikoRum | Earned Standing With Clear Evidence",
  description:
    "Professional Tiers provide an explainable view of approved marketplace standing using defined evidence and rules. Never a mystery score.",
};

export default function ProfessionalTiersPage() {
  return (
    <main className="w-full bg-[#F3F4F0] text-[#10212B]">
      <ProfessionalTiersHero />
      <ProfessionalTiersFramework />
      <ProfessionalTiersWhatContributes />
      <ProfessionalTiersMentalModel />
      <ProfessionalTiersWorkspace />
      <ProfessionalTiersProgressionChanges />
      <ProfessionalTiersBuyers />
      <ProfessionalTiersBoundaries />
      <ProfessionalTiersFairnessAI />
      <ProfessionalTiersFAQ />
    </main>
  );
}
