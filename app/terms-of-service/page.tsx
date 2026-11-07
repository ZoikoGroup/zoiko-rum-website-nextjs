import type { Metadata } from "next";
import { TermsHero, TermsBody, TermsFooterBanner } from "@/components/terms-of-service";

export const metadata: Metadata = {
  title: "Terms of Service — ZoikoRum",
  description:
    "Review the current standard terms governing covered ZoikoRum platform use where applicable, together with the account-specific or engagement documents that may also apply.",
};

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-[#FAF9F5]">
      <TermsHero />
      <TermsBody />
      <TermsFooterBanner />
    </main>
  );
}
