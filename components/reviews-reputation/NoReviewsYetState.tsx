"use client";

import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface NeutralStateGuarantees {
  text: string;
}

const GUARANTEES: NeutralStateGuarantees[] = [
  { text: 'No zero-star placeholder or "unrated" penalty styling.' },
  { text: "No fabricated starter reviews." },
  { text: "Verification and profile evidence stay fully visible." },
];

export default function NoReviewsYetState() {
  return (
    <section
      id="no-reviews-yet"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Full-width Card with Hero Image & Overlay */}
        <div className="relative rounded-[32px] overflow-hidden bg-gray-900 border border-black/10 shadow-[0_4px_12px_#0000001A]">
          <div className="relative min-h-[460px] sm:min-h-[500px]">
            {/* Background Image */}
            <Image
              src="/images/rev/5.png"
              alt="Professional team collaborating in modern office setting with transparent governance parameters"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              priority
            />

            {/* Ambient Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />

            {/* Banner Content Container */}
            <div className="relative z-10 flex min-h-[460px] sm:min-h-[500px] flex-col lg:flex-row lg:items-center justify-between gap-8 p-6 sm:p-12 lg:p-16">
              {/* Left Column: Heading & Description */}
              <div className="flex flex-col items-start max-w-xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase">
                    NO REVIEWS YET
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-semibold leading-[1.08] tracking-tight text-white mb-4">
                  No reviews yet is <br />
                  <span className="text-[#9ED6CF]">a neutral state.</span>
                </h2>

                <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed">
                  A professional or firm without visible reviews isn&apos;t
                  treated as failed verification or low trust. Buyers can use
                  Professional Verification, profile information, scope and
                  other relevant evidence while marketplace experience develops.
                </p>
              </div>

              {/* Right Column: Glassmorphism Principles List */}
              <div className="flex flex-col gap-3 w-full lg:max-w-md">
                {GUARANTEES.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-black/40 p-4 sm:p-4.5 backdrop-blur-md"
                  >
                    <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-[#9ED6CF]" />
                    </div>
                    <p className="text-xs sm:text-sm text-white font-medium leading-normal">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
