import type { Metadata } from "next";
import {
  StrategyHero,
  StrategyDecisionTopics,
  StrategyDecisionSteps,
  StrategyCategoryCheck,
  StrategyAccountability,
  StrategyBeforeEngage,
  StrategyPrivacyBanner,
  StrategyFAQ,
  StrategyCtaBanner,
} from "@/components/strategy-and-consulting";

export const metadata: Metadata = {
  title:
    "Strategy & Consulting — ZoikoRum | Business Strategy, Operations & Organizational Change",
  description:
    "Explore independent professional expertise for business strategy, market growth, operations, transformation and organizational change.",
};

export default function StrategyAndConsultingPage() {
  return (
    <main className="w-full bg-[#F5F5F2] text-[#14202B]">
      <StrategyHero />
      <StrategyDecisionTopics />
      <StrategyDecisionSteps />
      <StrategyCategoryCheck />
      <StrategyAccountability />
      <StrategyBeforeEngage />
      <StrategyPrivacyBanner />
      <StrategyFAQ />
      <StrategyCtaBanner />
    </main>
  );
}
