import {
  PrivacyCenterHero,
  PrivacyAtAGlance,
  CurrentPrivacyNotices,
  RightsAndRequests,
  PreferencesAndChoices,
  AccountAndDataActions,
  MarketplacePrivacyTiers,
  SpecialistIssueRouter,
  PrivacyFaqSection,
  PrivacyNextStepBoundary,
} from "@/components/privacy-center";

export default function PrivacyCenterPage() {
  return (
    <main>
      <PrivacyCenterHero />
      <PrivacyAtAGlance />
      <CurrentPrivacyNotices />
      <RightsAndRequests />
      <PreferencesAndChoices />
      <AccountAndDataActions />
      <MarketplacePrivacyTiers />
      <SpecialistIssueRouter />
      <PrivacyFaqSection />
      <PrivacyNextStepBoundary />
    </main>
  );
}
