import type { Metadata } from "next";
import {
  CardGuide,
  CheckCoverage,
  FirmDirectory,
  LocationFacts,
  RequirementCta,
  faqs,
  guides,
  relatedLinks,
} from "@/components/browse-professional-services-firms";
import { FaqList, PersonaGuide, RouteList } from "@/components/directory";

export const metadata: Metadata = {
  title: "Browse Professional Services Firms | Zoikorum",
  description:
    "Discover independent professional-services firms by name or service. Verify suitability using the firm profile and appropriate sources.",
};

export default function BrowseProfessionalServicesFirmsPage() {
  return (
    <div className="w-full bg-[#F5F5F2] text-[#14202B]">
      <FirmDirectory />
      <RequirementCta />
      <CardGuide />
      <CheckCoverage />
      <LocationFacts />
      <PersonaGuide title="Find your way through the directory" guides={guides} />
      <RouteList
        title="Looking for something else?"
        intro="Contracts, approvals, eligibility and award decisions stay outside Browse Firms, in the workflows that own them."
        links={relatedLinks}
      />
      <FaqList faqs={faqs} />
    </div>
  );
}
