import type { Metadata } from "next";
import {
  MilestonesHero,
  MilestonesDefinitions,
  MilestonesHowItWorks,
  MilestonesStatusSeparation,
  MilestonesStageActions,
  MilestonesExceptions,
  MilestonesFAQ,
  MilestonesCtaBanner,
} from "@/components/milestones-and-deliverables";

export const metadata: Metadata = {
  title:
    "Milestones & Deliverables — ZoikoRum | Structured Engagement Checkpoints & Acceptance",
  description:
    "Define what professional work should produce, how progress is reviewed, and when deliverables are ready for acceptance.",
};

export default function MilestonesAndDeliverablesPage() {
  return (
    <main className="w-full bg-[#F5F5F2] text-[#14202B]">
      <MilestonesHero />
      <MilestonesDefinitions />
      <MilestonesHowItWorks />
      <MilestonesStatusSeparation />
      <MilestonesStageActions />
      <MilestonesExceptions />
      <MilestonesFAQ />
      <MilestonesCtaBanner />
    </main>
  );
}
