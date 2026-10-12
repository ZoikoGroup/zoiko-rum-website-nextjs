import type { Metadata } from "next";
import {
  SuccessStoriesHero,
  SuccessStoriesDiscovery,
  SuccessStoriesHowToRead,
  SuccessStoriesDetailPreview,
  SuccessStoriesProfessionalsFirms,
  SuccessStoriesRoutes,
  SuccessStoriesGovernanceCorrections,
  SuccessStoriesFAQ,
} from "@/components/success-stories";

export const metadata: Metadata = {
  title: "Success Stories — ZoikoRum | Professional Work Shown Through Real Outcomes",
  description:
    "Explore rights-approved stories of professional engagements: the challenge, how the work was structured, what was delivered, and what evidence supports the published outcome.",
};

export default function SuccessStoriesPage() {
  return (
    <main className="w-full bg-[#F3F4F0] text-[#10212B]">
      <SuccessStoriesHero />
      <SuccessStoriesDiscovery />
      <SuccessStoriesHowToRead />
      <SuccessStoriesDetailPreview />
      <SuccessStoriesProfessionalsFirms />
      <SuccessStoriesRoutes />
      <SuccessStoriesGovernanceCorrections />
      <SuccessStoriesFAQ />
    </main>
  );
}
