import {
  CareersHero,
  CorporateSubNav,
  OpenRolesAnswerSection,
  CurrentOpportunitiesSection,
  WorkMatters,
  HiringProcessSection,
  BenefitsWorkplaceSection,
  OtherIntentsRoutesSection,
  CareersFaqSection,
  CareersClosingBoundary,
} from "@/components/careers";

export default function CareersPage() {
  return (
    <main>
      <CareersHero />
      <CorporateSubNav />
      <OpenRolesAnswerSection />
      <CurrentOpportunitiesSection />
      <WorkMatters />
      <HiringProcessSection />
      <BenefitsWorkplaceSection />
      <OtherIntentsRoutesSection />
      <CareersFaqSection />
      <CareersClosingBoundary />
    </main>
  );
}
