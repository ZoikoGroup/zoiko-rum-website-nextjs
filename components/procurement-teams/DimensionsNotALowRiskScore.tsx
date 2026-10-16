import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function DimensionsNotALowRiskScore() {
  const bulletPoints = [
    "Only approved marketplace/profile facts and dimension-level verification states.",
    'No composite "approved supplier" or "low-risk professional" score.',
    "Firms and individuals stay distinct — trust never silently inherits.",
    "Buyer policy and hard eligibility take precedence over ranking, sponsorship or placement.",
    '"Why eligible?" appears only when the source can explain it safely.',
  ];

  const avatars = [
    "/images/statement/31.png",
    "/images/statement/32.png",
    "/images/statement/33.png",
    "/images/statement/34.png",
  ];

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              PROFESSIONAL / FIRM QUALIFICATION
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl max-w-130 md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
            Dimensions, not a{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              &ldquo;low-risk&rdquo; score.
            </span>
          </h1>
        </div>

        {/* Main 2-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
          {/* Left Column: Hero Image */}
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
            <Image
              src="/images/pro/8.png"
              alt="Professional and firm qualification office workspace"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Column: Checklist Card & Avatars */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* Checklist Card */}
            <div className="rounded-3xl p-6 sm:p-8 border border-[#E6E2D8] shadow-sm flex flex-col gap-5">
              {bulletPoints.map((point, index) => (
                <div key={index} className="flex items-start gap-3.5">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#0A6660]" />
                  </div>
                  <span className="text-xs sm:text-sm text-[#333333] leading-relaxed font-medium">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Avatars & Social Proof Row */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2 overflow-hidden">
                {avatars.map((avatar, idx) => (
                  <div
                    key={idx}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-white overflow-hidden relative bg-neutral-200"
                  >
                    <Image
                      src={avatar}
                      alt={`Professional ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <span className="text-xs text-[#777777]">
                Professionals and firms · illustrative photography
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
