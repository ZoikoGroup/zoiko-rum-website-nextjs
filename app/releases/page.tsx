import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import {
  ReleasesHero,
  ReleasesOnThisPage,
  ReleasesStateSeparation,
  ReleasesHowItWorks,
  ReleasesEligibility,
  ReleasesReview,
  ReleasesProcessing,
  ReleasesForProfessionals,
  ReleasesHolds,
  ReleasesEnterpriseControls,
  ReleasesEvidence,
  ReleasesFaq,
  ReleasesNextStep,
} from "@/components/releases";

// Loaded here (not in app/layout.tsx) so the Releases design fonts only ship
// with the /releases route and never touch the other pages.
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Releases — Payment Protection | Zoikorum",
  description:
    "Release only when the right work, authority and payment conditions are current. See how Zoikorum separates funding, acceptance, approval, release and payout.",
};

export default function ReleasesPage() {
  return (
    <div
      className={`${geist.variable} ${geistMono.variable} bg-[#f6f4ef] font-[family-name:var(--font-geist)] text-[#141a21]`}
    >
      <ReleasesHero />
      <ReleasesOnThisPage />
      <ReleasesStateSeparation />
      <ReleasesHowItWorks />
      <ReleasesEligibility />
      <ReleasesReview />
      <ReleasesProcessing />
      <ReleasesForProfessionals />
      <ReleasesHolds />
      <ReleasesEnterpriseControls />
      <ReleasesEvidence />
      <ReleasesFaq />
      <ReleasesNextStep />
    </div>
  );
}
