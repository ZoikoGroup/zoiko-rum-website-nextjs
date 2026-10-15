import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function ForProfessionalsAndFirms() {
  const tableData = [
    {
      feature: "Scope clarity",
      description:
        "Included work, exclusions and dependencies in one structured view.",
      benefit: "Less reconstruction from messages",
    },
    {
      feature: "Deliverable clarity",
      description: "Expected outputs and linked acceptance context.",
      benefit: "More predictable handoff",
    },
    {
      feature: "Mutual responsibility",
      description:
        "Buyer inputs and professional responsibilities, separately.",
      benefit: "Fewer hidden dependencies",
    },
    {
      feature: "Version protection",
      description: "Review the exact version and compare material changes.",
      benefit: "Lower scope-creep risk",
    },
    {
      feature: "Connected record",
      description:
        "The governing SOW linked to contract, delivery and evidence.",
      benefit: "Stronger professional record",
    },
  ];

  const avatars = [
    "/images/statement/31.png",
    "/images/statement/32.png",
    "/images/statement/33.png",
    "/images/statement/34.png",
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Overlapping Images Layout */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
          <div className="relative w-full max-w-[420px] aspect-[4/5]">
            {/* Primary Large Image */}
            <div className="relative w-[85%] h-[80%] rounded-3xl overflow-hidden shadow-md bg-neutral-200">
              <Image
                src="/images/statement/29.png"
                alt="Professional portrait"
                fill
                className="object-cover"
              />
            </div>

            {/* Overlapping Secondary Image */}
            <div className="absolute bottom-0 right-0 w-[55%] h-[50%] rounded-3xl overflow-hidden shadow-lg border-4 border-[#F7F5F0] bg-neutral-200 z-10">
              <Image
                src="/images/statement/30.png"
                alt="Professional workspace"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Text & Features List */}
        <div className="lg:col-span-7 flex flex-col">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              FOR PROFESSIONALS & FIRMS
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.1] mb-12">
            Know what you are delivering{" "}
            <span className="text-[#1A1A1A]">—</span>{" "}
            <span className="text-[#0A6660] font-semibold">
              and which version governs.
            </span>
          </h1>

          {/* Feature Benefits List / Table */}
          <div className="flex flex-col mb-10 overflow-x-auto">
            {tableData.map((row, index) => (
              <div
                key={index}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 py-4 border-b border-[#EAE6DD] items-center text-sm min-w-[500px] sm:min-w-0"
              >
                <span className="sm:col-span-4 font-semibold text-[#1A1A1A]">
                  {row.feature}
                </span>
                <span className="sm:col-span-5 text-[#555555] leading-relaxed text-xs sm:text-sm">
                  {row.description}
                </span>
                <span className="sm:col-span-3 text-[#0A6660] font-medium text-xs sm:text-sm sm:text-right">
                  {row.benefit}
                </span>
              </div>
            ))}
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <a
              href="#"
              className="inline-flex items-center justify-center bg-[#111827] hover:bg-[#1f2937] text-white text-xs font-medium px-6 py-3.5 rounded-xl transition-all duration-150 shadow-sm"
            >
              Become a Professional
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center bg-white hover:bg-[#FAF8F5] text-[#1A1A1A] border border-[#E2DDD3] text-xs font-medium px-6 py-3.5 rounded-xl transition-all duration-150 shadow-sm"
            >
              Explore Verification
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-[#1A1A1A] hover:text-[#0A6660] text-xs font-semibold ml-2 transition-colors duration-150"
            >
              Find Professionals
              <ArrowRight className="w-3.5 h-3.5 text-[#0A6660]" />
            </a>
          </div>

          {/* Avatars & Disclaimer */}
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2 overflow-hidden">
              {avatars.map((avatar, idx) => (
                <div
                  key={idx}
                  className="inline-block h-7 w-7 rounded-full ring-2 ring-[#F7F5F0] overflow-hidden relative bg-neutral-200"
                >
                  <Image
                    src={avatar}
                    alt={`Professional avatar ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <span className="text-[11px] text-[#777777]">
              Independent professionals and firms - illustrative photography
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
