import {
  ResponsibleDisclosureHero,
  ResponsibleDisclosureNav,
  RightRouteSection,
  ScopeAndCurrentness,
  TestingGuidance,
  ReportAnatomy,
  SafeSubmissionDemo,
  DuplicatesAndAbuse,
  PolicyTermsSection,
  PrivacyEnterpriseDevelopers,
  ResponsibleDisclosureFaq,
  ResponsibleDisclosureNextStepBoundary,
} from "@/components/responsible-disclosure";

export default function ResponsibleDisclosurePage() {
  return (
    <main>
      <ResponsibleDisclosureHero />
      <ResponsibleDisclosureNav />
      <RightRouteSection />
      <ScopeAndCurrentness />
      <TestingGuidance />
      <ReportAnatomy />
      <SafeSubmissionDemo />
      <DuplicatesAndAbuse />
      <PolicyTermsSection />
      <PrivacyEnterpriseDevelopers />
      <ResponsibleDisclosureFaq />
      <ResponsibleDisclosureNextStepBoundary />
    </main>
  );
}
