import type { Metadata } from "next";
import {
  TechAiHero,
  TechAiStartingPoints,
  TechAiExpertiseAreas,
  TechAiRoleMatcher,
  TechAiProcessSteps,
  TechAiPlatformDistinction,
  TechAiBeforeWorkStarts,
  TechAiPrivacyBrief,
  TechAiFAQ,
  TechAiCtaBanner,
} from "@/components/technology-and-ai";

export const metadata: Metadata = {
  title: "Technology & AI — ZoikoRum | Independent Technology, Data & AI Expertise",
  description:
    "Explore independent professional expertise for technology, data and AI-related initiatives across software, cloud, analytics, cybersecurity and advisory.",
};

export default function TechnologyAndAiPage() {
  return (
    <main className="w-full bg-[#F5F5F2] text-[#14202B]">
      <TechAiHero />
      <TechAiStartingPoints />
      <TechAiExpertiseAreas />
      <TechAiRoleMatcher />
      <TechAiProcessSteps />
      <TechAiPlatformDistinction />
      <TechAiBeforeWorkStarts />
      <TechAiPrivacyBrief />
      <TechAiFAQ />
      <TechAiCtaBanner />
    </main>
  );
}
