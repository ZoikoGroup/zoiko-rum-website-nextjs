import {
  PressMedia,
  PressTickerBanner,
  JournalistQuickAccessSection,
  VerifiedCompanyFactsSection,
  LatestOfficialUpdatesSection,
  ApprovedAssetsSection,
  SpokespeopleTopicsSection,
  MediaEnquiriesSection,
  PressFaqSection,
  RelatedCompanyRoutesSection,
  PressClosingBoundary,
} from "@/components/press-media";

export default function PressAndMediaPage() {
  return (
    <main>
      <PressMedia />
      <PressTickerBanner />
      <JournalistQuickAccessSection />
      <VerifiedCompanyFactsSection />
      <LatestOfficialUpdatesSection />
      <ApprovedAssetsSection />
      <SpokespeopleTopicsSection />
      <MediaEnquiriesSection />
      <PressFaqSection />
      <RelatedCompanyRoutesSection />
      <PressClosingBoundary />
    </main>
  );
}
