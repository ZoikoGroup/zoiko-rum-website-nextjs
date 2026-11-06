import {
  EthicsHero,
  GovernanceSubNav,
  WhatThisPageGovernsSection,
  EightPrinciplesSection,
  ResponsibilitiesByActorSection,
  ProfessionalIndependenceSection,
  WhereShouldIGoSection,
  SpecialistHandoffsSection,
  RuleAndSourceStatesSection,
  EthicsAndConductFaqSection,
  RelatedGovernanceSection,
  EthicsClosingBoundarySection,
} from "@/components/ethics-code-of-conduct";

export default function EthicsAndCodeOfConductPage() {
  return (
    <main>
      <EthicsHero />
      <GovernanceSubNav />
      <WhatThisPageGovernsSection />
      <EightPrinciplesSection />
      <ResponsibilitiesByActorSection />
      <ProfessionalIndependenceSection />
      <WhereShouldIGoSection />
      <SpecialistHandoffsSection />
      <RuleAndSourceStatesSection />
      <EthicsAndConductFaqSection />
      <RelatedGovernanceSection />
      <EthicsClosingBoundarySection />
    </main>
  );
}
