import {
  BuyerGuidesHeroSection,
  BuyerGuidesOverviewSection,
  BuyerGuidesArticlesSection,
  BuyerGuidesSuite,
} from "@/components/buyer-guides";

export default function BuyerGuidesPage() {
  return (
    <main>
      <BuyerGuidesHeroSection />
      <BuyerGuidesOverviewSection />
      <BuyerGuidesArticlesSection />
      <BuyerGuidesSuite />
    </main>
  );
}
