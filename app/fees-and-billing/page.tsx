import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import {
  FeesBillingHero,
  FeesBillingOnThisPage,
  FeesBillingPricingVsFees,
  FeesBillingDisclosure,
  FeesBillingEstimateVsFinal,
  FeesBillingRecords,
  FeesBillingAttribution,
  FeesBillingTaxes,
  FeesBillingJourney,
  FeesBillingProfessionals,
  FeesBillingEnterprise,
  FeesBillingAdjustments,
  FeesBillingSupport,
  FeesBillingFaq,
  FeesBillingNextStep,
} from "@/components/fees-billing";

// Loaded here (not in app/layout.tsx) so the Fees & Billing design fonts only
// ship with this route and never touch the other pages.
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
  title: "Fees & Billing — Payment Protection | Zoikorum",
  description:
    "Understand the cost where it affects the engagement. See how Zoikorum shows fees, previews, billing records and adjustments with the right source and state.",
};

export default function FeesAndBillingPage() {
  return (
    <div
      className={`${geist.variable} ${geistMono.variable} flex flex-col gap-14 bg-[#f6f4ef] pb-16 pt-5 font-[family-name:var(--font-geist)] text-[#141a21] lg:pb-32`}
    >
      <FeesBillingHero />
      <FeesBillingOnThisPage />
      <FeesBillingPricingVsFees />
      <FeesBillingDisclosure />
      <FeesBillingEstimateVsFinal />
      <FeesBillingRecords />
      <FeesBillingAttribution />
      <FeesBillingTaxes />
      <FeesBillingJourney />
      <FeesBillingProfessionals />
      <FeesBillingEnterprise />
      <FeesBillingAdjustments />
      <FeesBillingSupport />
      <FeesBillingFaq />
      <FeesBillingNextStep />
    </div>
  );
}
