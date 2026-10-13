import {
  FindProfessionalsHero,
  FindPopularExpertise,
  FindSearchResults,
  FindQuickViewTrustDetail,
  FindShortlistCompare,
  FindGlobalJurisdiction,
  FindResponsibleMatching,
  FindCTA,
  FindFAQ,
} from "@/components/find-professionals";

export default function FindProfessionalsPage() {
  return (
    <main>
      <FindProfessionalsHero />
      <FindPopularExpertise />
      <FindSearchResults />
      <FindQuickViewTrustDetail />
      <FindShortlistCompare />
      <FindGlobalJurisdiction />
      <FindResponsibleMatching />
      <FindCTA />
      <FindFAQ />
    </main>
  );
}
