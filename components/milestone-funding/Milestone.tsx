import React from "react";
import Image from "next/image";

interface StatusStep {
  label: string;
  isFunded?: boolean;
}

const STATUS_STEPS: StatusStep[] = [
  { label: "Funded", isFunded: true },
  { label: "Accepted" },
  { label: "Released" },
  { label: "Paid out" },
] as const;

export default function Milestone(): React.JSX.Element {
  return (
    <section
      id="meaning"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Image with floating badge */}
        <div className="lg:col-span-6 relative w-full">
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-sm border border-black/5 bg-gray-200">
            <Image
              src="/images/fund/10.png"
              alt="Team collaborating in office with laptop and documents"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {/* Floating Top-Left Badge */}
            <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-black/5">
              <span className="text-xs font-medium text-[#111827] tracking-tight">
                Not escrow by default $\cdot$ not a guarantee
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Content */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          {/* Subtitle / Header Kicker */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              WHAT MILESTONE FUNDING MEANS
            </span>
          </div>

          {/* Main Title */}
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#111827] mb-6 leading-tight">
            Keep the funding state{" "}
            <span className="text-[#0E5A44]">
              tied to the work it supports.
            </span>
          </h2>

          {/* Description Paragraph */}
          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-8 font-normal">
            A milestone funding obligation stays connected to the current
            milestone, governing commercial version, amount and currency.
            ZoikoRum shows whether that funding step is required or available,
            whether an authorized operation is still processing, and when the
            authoritative payment source has actually confirmed the configured
            funding state.
          </p>

          {/* Status Pipeline / Chips */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            {STATUS_STEPS.map((step, index) => (
              <React.Fragment key={index}>
                <div
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide border ${
                    step.isFunded
                      ? "bg-[#E1EDE8] text-[#0E5A44] border-[#0E5A44]/20"
                      : "bg-white text-[#374151] border-black/10 shadow-xs"
                  }`}
                >
                  {step.label}
                </div>
                {index < STATUS_STEPS.length - 1 && (
                  <span className="text-xs font-semibold text-[#D1D5DB] select-none">
                    ≠
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Footer Legal / Disclaimer Note */}
          <p className="text-[11px] text-[#9CA3AF] leading-normal">
            &ldquo;Escrow&rdquo; is used only where the specific live payment
            structure is legally and operationally supported.
          </p>
        </div>
      </div>
    </section>
  );
}
