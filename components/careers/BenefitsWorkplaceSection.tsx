"use client";

import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface PolicyBullet {
  text: string;
}

const POLICY_BULLETS: PolicyBullet[] = [
  {
    text: "Compensation shown only where legally and operationally approved.",
  },
  {
    text: 'Work mode shown per role — never a blanket "work from anywhere".',
  },
  {
    text: "Visa, relocation and sponsorship: role- and region-specific.",
  },
];

export default function BenefitsWorkplaceSection() {
  return (
    <section
      id="benefits"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Master Card Container */}
        <div className="relative overflow-hidden rounded-[32px] bg-gray-900 border border-black/10 shadow-[0_4px_16px_#0000002A] min-h-[480px] sm:min-h-[520px]">
          {/* Background Image using /images/careers/22.png */}
          <Image
            src="/images/careers/22.png"
            alt="Engineering team focused at laptops in a collaborative office setting"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
            priority
          />

          {/* Dark Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/40 lg:to-transparent" />

          {/* Card Content Grid */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[480px] sm:min-h-[520px] p-6 sm:p-12 lg:p-16">
            {/* Left Column: Heading and Subtitle */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-white">
              <div className="flex items-center gap-2">
                <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                <span className="font-mono text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase">
                  BENEFITS &amp; WORKPLACE
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-semibold tracking-tight text-white leading-[1.08]">
                Published only <br />
                from <span className="text-[#9ED6CF]">approved</span> <br />
                <span className="text-[#9ED6CF]">employer policies.</span>
              </h2>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed max-w-lg">
                Benefits, work mode and workplace details can vary by employer
                and region. They appear on each role, or here, only when the
                applicable People policy approves them.
              </p>
            </div>

            {/* Right Column: Glassmorphism Policy Check Cards */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {POLICY_BULLETS.map((bullet, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-black/40 p-4 sm:p-4.5 backdrop-blur-md shadow-xs"
                >
                  <div className="w-5 h-5 rounded-full bg-[#9ED6CF]/20 border border-[#9ED6CF]/40 flex items-center justify-center shrink-0 text-[#9ED6CF]">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </div>

                  <p className="text-xs sm:text-[13px] font-normal text-gray-200 leading-normal">
                    {bullet.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
