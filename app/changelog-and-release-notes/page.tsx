import type { Metadata } from "next";
import {
  ChangelogHero,
  ChangelogUpdatesSection,
  ChangelogFiveQuestions,
  ChangelogLabelsMeanings,
  ChangelogFourDates,
  ChangelogLookingElse,
  ChangelogFAQ,
  ChangelogCtaBanner,
} from "@/components/changelog-and-release-notes";

export const metadata: Metadata = {
  title:
    "Changelog & Release Notes — ZoikoRum | Developer Updates & Migration Notes",
  description:
    "Review published ZoikoRum developer updates, including what changed, which integration surfaces may be affected, and whether action is required.",
};

export default function ChangelogAndReleaseNotesPage() {
  return (
    <main className="w-full bg-[#F5F5F2] text-[#14202B]">
      <ChangelogHero />
      <ChangelogUpdatesSection />
      <ChangelogFiveQuestions />
      <ChangelogLabelsMeanings />
      <ChangelogFourDates />
      <ChangelogLookingElse />
      <ChangelogFAQ />
      <ChangelogCtaBanner />
    </main>
  );
}
