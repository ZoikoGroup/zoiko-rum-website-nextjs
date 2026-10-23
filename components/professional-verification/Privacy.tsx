import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface PrivacyFeature {
  text: string;
}

const PRIVACY_FEATURES: PrivacyFeature[] = [
  {
    text: "Public trust surfaces show approved verification metadata and meaning only.",
  },
  {
    text: "Raw identity documents, credential evidence and source payloads stay protected.",
  },
  {
    text: "Restricted reviewer information never reaches public profiles.",
  },
  {
    text: "Access follows the authoritative workflow and permissions.",
  },
] as const;

export default function Privacy() {
  return (
    <section
      id="privacy"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[36px] bg-gray-900 border border-black/10 shadow-xl min-h-[440px] sm:min-h-[480px]">
          {/* Background Image */}
          <Image
            src="/images/prof/8.png"
            alt="Team collaborating on privacy and security"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
            priority
          />

          {/* Dark Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" />

          {/* Content Layout */}
          <div className="relative z-10 p-8 sm:p-12 lg:p-14 min-h-[440px] sm:min-h-[480px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Headline Column */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                <span className="font-mono text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase">
                  PRIVACY & EVIDENCE
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl max-w-110 lg:text-[54px] font-semibold leading-[1.08] tracking-tight text-white">
                Show the proof people need <br /> —
                <span className="text-[#9ED6CF]">
                   {" "}protect the evidence they don’t.
                </span>
              </h2>
            </div>

            {/* Right Features Column */}
            <div className="lg:col-span-6 flex flex-col gap-3">
              {PRIVACY_FEATURES.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-black/40 p-4 backdrop-blur-md"
                >
                  <Check className="w-4 h-4 text-[#9ED6CF] shrink-0" />
                  <span className="text-xs sm:text-sm text-gray-200 font-normal leading-relaxed">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
