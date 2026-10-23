import {
  TechnologySolutionsHero,
  TechnologyServiceAreas,
  TechnologySearchCompareShortlist,
  TechnologyVerificationCredentialScope,
  TechReq,
  WorkflowToRecords,
  DevPlatform,
  TechReviewOffer,
  EnterpriseAccessBanner,
  TechFaq,
  TechNextStep,
} from "@/components/technology";

export default function TechnologyPage() {
  return (
    <main>
      <TechnologySolutionsHero />
      <TechnologyServiceAreas />
      <TechnologySearchCompareShortlist />
      <TechnologyVerificationCredentialScope />
      <TechReq />
      <WorkflowToRecords />
      <DevPlatform />
      <TechReviewOffer />
      <EnterpriseAccessBanner />
      <TechFaq />
      <TechNextStep />
    </main>
  );
}
