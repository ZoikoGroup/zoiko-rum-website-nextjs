import {
  ExploreCategories,
  OnThisPageNavigation,
  EightDisciplinesInApprovedOrder,
  InsideFinanceAndAccounting,
  EverySubcategoryGroupedByParent,
  CategoryServiceProfessionalHandoff,
  AGlobalMarketplaceWithLocalRules,
  TwoWaysForwardYourContextKept,
  BrowseCategoriesAnswered,
  StartBroadOrGoStraightToTheNextStep,
} from "@/components/browse-categories";

export default function BrowseCategoriesPage() {
  return (
    <main>
      <ExploreCategories />
      <OnThisPageNavigation />
      <EightDisciplinesInApprovedOrder />
      <InsideFinanceAndAccounting />
      <EverySubcategoryGroupedByParent />
      <CategoryServiceProfessionalHandoff />
      <AGlobalMarketplaceWithLocalRules />
      <TwoWaysForwardYourContextKept />
      <BrowseCategoriesAnswered />
      <StartBroadOrGoStraightToTheNextStep />
    </main>
  );
}
