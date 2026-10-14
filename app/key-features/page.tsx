import type { Metadata } from "next";
import {
  KeyFeaturesHero,
  FeaturesDiscovery,
  FeaturesVetting,
  FeaturesScope,
  FeaturesAuthority,
  FeaturesDeliveryAcceptance,
  FeaturesPayments,
  FeaturesRecords,
  FeaturesEnterpriseControl,
  FeaturesCredibility,
  FeaturesAssistiveAI,
  FeaturesJurisdictionRules,
  FeaturesCapabilityAudience,
  FeaturesFAQ,
  FeaturesConnectedSystem,
} from "@/components/key-features";

export const metadata: Metadata = {
  title: "Key Features — Governed Professional Services | Zoikorum",
  description:
    "Everything important after the match stays connected. Find and evaluate professional expertise, define the engagement, contract with clear authority, manage delivery, and retain the record.",
};

export default function KeyFeaturesPage() {
  return (
    <main>
      <KeyFeaturesHero />
      <FeaturesDiscovery />
      <FeaturesVetting />
      <FeaturesScope />
      <FeaturesAuthority />
      <FeaturesDeliveryAcceptance />
      <FeaturesPayments />
      <FeaturesRecords />
      <FeaturesEnterpriseControl />
      <FeaturesCredibility />
      <FeaturesAssistiveAI />
      <FeaturesJurisdictionRules />
      <FeaturesCapabilityAudience />
      <FeaturesFAQ />
      <FeaturesConnectedSystem />
    </main>
  );
}
