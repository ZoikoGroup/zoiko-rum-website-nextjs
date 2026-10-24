import {
  ReviewsReputationHero,
  ReviewsNav,
  ReviewMeaningSection,
  HowToReadReputation,
  ReviewStatesSection,
  NoReviewsYetState,
  ForBuyersChecklist,
  ForProfessionalsSection,
  ReviewIntegritySection,
  ContestedFeedbackSection,
  ReviewsFaqSection,
  ReviewsNextStepBoundary,
} from "@/components/reviews-reputation";

export default function ReviewsReputationPage() {
  return (
    <main>
      <ReviewsReputationHero />
      <ReviewsNav />
      <ReviewMeaningSection />
      <HowToReadReputation />
      <ReviewStatesSection />
      <NoReviewsYetState />
      <ForBuyersChecklist />
      <ForProfessionalsSection />
      <ReviewIntegritySection />
      <ContestedFeedbackSection />
      <ReviewsFaqSection />
      <ReviewsNextStepBoundary />
    </main>
  );
}
