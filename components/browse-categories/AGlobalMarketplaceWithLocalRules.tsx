import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function AGlobalMarketplaceWithLocalRules() {
  const rules = [
    "Professional eligibility, regulated-service availability and marketplace supply can vary by service and jurisdiction.",
    "Regulated and credential-sensitive categories carry an inline note — always visible, never hover-only.",
    "Category order is editorial and approved — never professional ranking or popularity.",
    'No "best", "largest", coverage or professional-count claims without approved evidence.',
  ];

  return (
    <section
      id="jurisdiction"
      className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden"
    >
      <div className="max-w-7xl w-full flex flex-col">
        {/* Main Hero Container Card */}
        <div className="relative rounded-[2.5rem] overflow-hidden border border-[#1F2937] shadow-2xl bg-[#0B0F17] p-8 sm:p-12 lg:p-16 min-h-[480px] flex items-center">
          {/* Background Image with Dark Gradient Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/browse/25.png"
              alt="Jurisdiction and eligibility background"
              fill
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F151BE5] via-[#0F151B8C] to-[#0F151B4D]" />
          </div>

          {/* Grid Layout inside Hero Card */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
            {/* Left Column: Heading */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              {/* Top Tag */}
              <div className="flex items-center gap-3">
                <span className="w-6 h-[1px] bg-[#36B3A8]"></span>
                <span className="text-[#36B3A8] text-xs font-semibold tracking-[0.2em] uppercase">
                  JURISDICTION &amp; ELIGIBILITY
                </span>
              </div>

              {/* Main Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.08]">
                A global marketplace{" "}
                <span className="text-[#36B3A8] block sm:inline">
                  — with local rules.
                </span>
              </h1>
            </div>

            {/* Right Column: Glassmorphism Rule Cards */}
            <div className="lg:col-span-6 flex flex-col gap-3">
              {rules.map((rule, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-5 flex items-start gap-4 transition-colors hover:bg-white/10"
                >
                  <div className="w-5 h-5 rounded-full bg-[#36B3A8]/20 border border-[#36B3A8]/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#36B3A8]" />
                  </div>
                  <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed font-medium">
                    {rule}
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
