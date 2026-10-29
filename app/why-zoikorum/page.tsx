import {
  WhyZoikoRumHero,
  FragmentedHandoffSection,
  EightReasons,
  EngagementLifecycleSection,
  TrustSignalsSection,
  CommercialControlSection,
  ValueByAudienceSection,
  JurisdictionAwarenessSection,
  DecisionComparisonSection,
  WhyZoikorumFaqSection,
  WhyZoikorumClosingBoundary,
} from "@/components/why-zoikorum";

export default function WhyZoikoRumPage() {
  return (
    <main>
      <WhyZoikoRumHero />
      <FragmentedHandoffSection />
      <EightReasons />
      <EngagementLifecycleSection />
      <TrustSignalsSection />
      <CommercialControlSection />
      <ValueByAudienceSection />
      <JurisdictionAwarenessSection />
      <DecisionComparisonSection />
      <WhyZoikorumFaqSection />
      <WhyZoikorumClosingBoundary />
    </main>
  );
}
