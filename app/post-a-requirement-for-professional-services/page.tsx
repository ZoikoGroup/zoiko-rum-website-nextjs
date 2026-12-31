import type { Metadata } from "next";
import { FaqList, PersonaGuide, RouteList } from "@/components/directory";
import {
  AccessSummary,
  AfterSubmit,
  RequirementExample,
  RequirementWorkspace,
  faqs,
  guides,
  relatedLinks,
} from "@/components/post-a-requirement-for-professional-services";

export const metadata: Metadata = {
  title: "Post a Requirement for Professional Services | Zoikorum",
  description:
    "Describe the professional-services work you need. Review your details and who may see them before submitting.",
};

export default function PostRequirementForProfessionalServicesPage() {
  return (
    <div className="w-full bg-[#F5F5F2] text-[#14202B]">
      <RequirementWorkspace />
      <RequirementExample />
      <AfterSubmit />
      <AccessSummary />
      <PersonaGuide title="How it works for you" guides={guides} />
      <RouteList
        title="Not ready to post?"
        intro="Proposals, selection, contracts and payments are handled in their own places, not here."
        links={relatedLinks}
      />
      <FaqList faqs={faqs} />
    </div>
  );
}
