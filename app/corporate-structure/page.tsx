import {
  CorporateHeroSection,
  WhoOperatesZoikorumSection,
  CorporateRelationshipMapSection,
  LegalOperatorSection,
  ThreeRolesSection,
  OutsideCorporateChainSection,
  CorporateHeadquartersSection,
  CorporateGlossarySection,
  FactProvenanceSection,
  CorporateStructureFaqSection,
  RelatedCompanyRoutesSection,
  CorporateClosingBoundary,
} from "@/components/corporate-structure";

export default function CorporateStructurePage() {
  return (
    <main>
      <CorporateHeroSection />
      <WhoOperatesZoikorumSection />
      <CorporateRelationshipMapSection />
      <LegalOperatorSection />
      <ThreeRolesSection />
      <OutsideCorporateChainSection />
      <CorporateHeadquartersSection />
      <CorporateGlossarySection />
      <FactProvenanceSection />
      <CorporateStructureFaqSection />
      <RelatedCompanyRoutesSection />
      <CorporateClosingBoundary />
    </main>
  );
}
