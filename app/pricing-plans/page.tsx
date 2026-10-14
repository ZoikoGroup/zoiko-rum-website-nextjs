import type { Metadata } from "next";
import {
  PricingHero,
  PricingTiers,
  PricingCostEstimator,
  PricingPlanComparison,
  PricingPractices,
  PricingWorkflow,
  PricingEnterpriseForm,
  PricingUseCases,
  PricingFAQ,
} from "@/components/pricing-plans";

export const metadata: Metadata = {
  title: "Pricing & Plans — Governed Professional Services | Zoikorum",
  description:
    "Find the right professional, agree the terms before work begins, and manage funded milestones with clear fees and a defensible engagement record.",
};

export default function PricingPlansPage() {
  return (
    <main>
      <PricingHero />
      <PricingTiers />
      <PricingCostEstimator />
      <PricingPlanComparison />
      <PricingPractices />
      <PricingWorkflow />
      <PricingEnterpriseForm />
      <PricingUseCases />
      <PricingFAQ />
    </main>
  );
}
