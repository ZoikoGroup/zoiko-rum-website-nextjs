import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface FeatureItem {
  text: string;
}

const FEATURE_ITEMS: FeatureItem[] = [
  { text: "Shows the service or service family the result applies to." },
  { text: "Shows the jurisdiction or service geography scope." },
  {
    text: "Buyer policy blocks route to the policy reason — verification truth is unchanged.",
  },
  {
    text: 'Unknown or unsupported reads "Not established" — never a positive inference.',
  },
  {
    text: "Cross-border rules on professional, tax, privacy, contracting and payment can differ.",
  },
] as const;

export default function EligibilityJurisdiction() {
  return (
    <section
      id="eligibility-jurisdiction"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Main Banner Container with Background Image */}
        <div className="relative w-full rounded-[32px] overflow-hidden min-h-[500px] sm:min-h-[540px] flex flex-col lg:flex-row items-center justify-between p-8 sm:p-12 lg:p-16 shadow-lg border border-black/5 bg-gray-900 gap-10 lg:gap-12">
          {/* Background Image with Dark Overlay */}
          <Image
            src="/images/verify/12.png"
            alt="Desk workspace with laptop and mouse representing eligibility context"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/60 lg:to-black/50" />

          {/* Left Column: Heading, Kicker & Subtitle */}
          <div className="relative z-10 max-w-xl flex flex-col">
            {/* Kicker */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
              <span className="text-xs font-semibold tracking-widest text-[#9ED6CF] uppercase font-mono">
                ELIGIBILITY & JURISDICTION
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] max-w-110 font-semibold tracking-tight text-white leading-[1.1] mb-6">
              Eligibility is contextual —{" "}
              <span className="text-[#9ED6CF]">never universal.</span>
            </h2>

            {/* Subtitle Paragraph */}
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
              A verified credential or identity never establishes permission to
              perform every service in every jurisdiction.
            </p>
          </div>

          {/* Right Column: Glassmorphism Checklist Cards */}
          <div className="relative z-10 w-full lg:max-w-md flex flex-col gap-3">
            {FEATURE_ITEMS.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-black/40 backdrop-blur-md border border-white/15 rounded-2xl p-4 transition-all duration-200 shadow-sm"
              >
                <Check className="w-4 h-4 text-[#9ED6CF] shrink-0 mt-0.5 stroke-[2.5]" />
                <span className="text-xs sm:text-sm text-gray-200 leading-relaxed font-normal">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
