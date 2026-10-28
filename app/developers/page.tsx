import type { Metadata } from "next";
import {
  DevelopersHero,
  DevelopersSubNav,
  DirectAnswerSection,
  DestinationsSection,
  StartHereSection,
  IntegrationModesSection,
  EnterpriseSection,
  CurrentnessSection,
  BoundariesSection,
  StatusSupportSection,
  DevelopersFaqSection,
  DevelopersFinalCta,
} from "@/components/developers";

export const metadata: Metadata = {
  title: "Developers — ZoikoRum",
  description:
    "Build governed connections to ZoikoRum with source-controlled API documentation, webhooks, integration guides and API status.",
};

export default function DevelopersPage() {
  return (
    <>
      <DevelopersHero />
      <DevelopersSubNav />
      <DirectAnswerSection />
      <DestinationsSection />
      <StartHereSection />
      <IntegrationModesSection />
      <EnterpriseSection />
      <CurrentnessSection />
      <BoundariesSection />
      <StatusSupportSection />
      <DevelopersFaqSection />
      <DevelopersFinalCta />
    </>
  );
}
