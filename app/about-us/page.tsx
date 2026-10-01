import React from "react";
import type { Metadata } from "next";
import {
  AboutHero,
  WhatZoikorumIs,
  WhyZoikorumExists,
  ProblemsSolvingSection,
  VisionMissionSection,
  WhoWeServeSection,
  HowItWorksSection,
  DifferentiatorsSection,
  TrustVettingSection,
  HandoffsSection,
  SecurityAiSection,
  GlobalAndBusinessSection,
  BoundariesSection,
  PrinciplesSection,
  CorporateInfoSection,
  FaqSection,
  AboutCtaBanner,
} from "@/components/about";

export const metadata: Metadata = {
  title: "About Zoikorum — Governed Marketplace for Professional Services",
  description:
    "Zoikorum is a global marketplace for professional services, built to help people and organizations discover vetted professionals, establish clear engagements, protect payments, govern delivery and preserve a reliable record.",
};

export default function AboutUsPage() {
  return (
    <div className="w-full bg-[#F5F5F4] text-gray-900 font-['Schibsted_Grotesk'] overflow-hidden">
      {/* 1. Hero Section */}
      <AboutHero />

      {/* 2. What Zoikorum Is */}
      <WhatZoikorumIs />

      {/* 3. Why Zoikorum Exists */}
      <WhyZoikorumExists />

      {/* 4. The Problems We Are Solving */}
      <ProblemsSolvingSection />

      {/* 5. Vision, Mission and Purpose */}
      <VisionMissionSection />

      {/* 6. Who Zoikorum Serves */}
      <WhoWeServeSection />

      {/* 7. How Zoikorum Works */}
      <HowItWorksSection />

      {/* 8. What Makes Zoikorum Different */}
      <DifferentiatorsSection />

      {/* 9. Trust, Verification and Professional Quality */}
      <TrustVettingSection />

      {/* 10. Contracts, Payment Protection and Disputes (Handoffs) */}
      <HandoffsSection />

      {/* 11. Security, Privacy and Responsible AI */}
      <SecurityAiSection />

      {/* 12. Global by Design & Business Model */}
      <GlobalAndBusinessSection />

      {/* 13. Clear Boundaries: What Zoikorum Is and Is Not */}
      <BoundariesSection />

      {/* 14. Our Principles */}
      <PrinciplesSection />

      {/* 15. Corporate Information */}
      <CorporateInfoSection />

      {/* 16. Frequently Asked Questions */}
      <FaqSection />

      {/* 17. Reassurance / Next Step CTA Banner */}
      <AboutCtaBanner />
    </div>
  );
}
