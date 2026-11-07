import type { Metadata } from "next";
import {
  CookieHero,
  CookieDefinitions,
  CookieCategories,
  CookieInventory,
  CookieBoundaries,
  CookieRegions,
  CookieVersions,
  CookieFAQ,
  CookieRelatedSources,
} from "@/components/cookie-policy";

export const metadata: Metadata = {
  title: "Cookie Policy — ZoikoRum",
  description:
    "This Cookie Policy explains how ZoikoRum uses cookies and similar technologies reflected in our current approved technology registry, and where applicable how you can manage your choices.",
};

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F5]">
      <CookieHero />
      <CookieDefinitions />
      <CookieCategories />
      <CookieInventory />
      <CookieBoundaries />
      <CookieRegions />
      <CookieVersions />
      <CookieFAQ />
      <CookieRelatedSources />
    </main>
  );
}
