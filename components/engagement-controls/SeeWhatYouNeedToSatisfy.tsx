import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function SeeWhatYouNeedToSatisfy() {
  const requirementsExample = [
    {
      title: "Identity verified",
      badge: "Ready",
      badgeStyle: "bg-[#EAF2F0] text-[#0A6660] border-[#C5DFDC]",
      hasCheck: true,
      subtitle: "",
    },
    {
      title: "Credential for this service",
      badge: "Action required",
      badgeStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
      hasCheck: false,
      subtitle: "Provide evidence via Verification",
    },
    {
      title: "Buyer approval",
      badge: "Awaiting buyer",
      badgeStyle: "bg-[#F3F4F6] text-[#6B7280] border-[#E5E7EB]",
      hasCheck: false,
      subtitle: "No private approver data shown",
    },
  ];

  const avatars = [
    "/images/statement/29.png",
    "/images/statement/30.png",
    "/images/statement/31.png",
    "/images/statement/32.png",
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Main 2-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
          {/* Left Column: Image with Overlaid Floating Requirements Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[11/11] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
              <Image
                src="/images/eng/13.png"
                alt="Professional working in workspace"
                fill
                className="object-cover"
              />
            </div>

            {/* Overlaid Floating Card */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 max-w-sm sm:max-w-md w-full bg-white/95 backdrop-blur-md rounded-2xl p-6 border border-[#E6E2D8] shadow-xl z-10 flex flex-col gap-4">
              <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase font-semibold">
                YOUR REQUIREMENTS · EXAMPLE
              </span>

              <div className="flex flex-col gap-3">
                {requirementsExample.map((req, index) => (
                  <div
                    key={index}
                    className="flex flex-col gap-1 pb-3 border-b border-[#F2EFE9] last:border-0 last:pb-0"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#1A1A1A]">
                        {req.title}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium border flex items-center gap-1 ${req.badgeStyle}`}
                      >
                        {req.hasCheck && (
                          <Check className="w-3 h-3 text-[#0A6660]" />
                        )}
                        {req.badge}
                      </span>
                    </div>
                    {req.subtitle && (
                      <span className="text-[11px] text-[#777777]">
                        {req.subtitle}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Content, Comparison Cards, Avatars & CTAs */}
          <div className="lg:col-span-6 flex flex-col gap-8 pt-8 lg:pt-0">
            <div>
              {/* Top Tag */}
              <div className="flex items-center gap-3 mb-6">
                <span className="w-6 h-[1px] bg-[#0A6660]"></span>
                <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                  FOR PROFESSIONALS &amp; FIRMS
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08]">
                See what you need to satisfy —{" "}
                <span className="text-[#0A6660] font-semibold block sm:inline">
                  not the buyer&apos;s private logic.
                </span>
              </h1>
            </div>

            {/* Comparison Side-by-Side Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {/* You See Card */}
              <div className="bg-[#EAF2F0]/80 rounded-2xl p-6 border border-[#C5DFDC] flex flex-col gap-2">
                <span className="font-mono text-[9px] text-[#0A6660] tracking-widest uppercase font-semibold">
                  YOU SEE
                </span>
                <p className="text-xs text-[#333333] leading-relaxed">
                  Requirements you must satisfy, permitted status and
                  currentness, and the next step in the source workflow.[cite:
                  16]
                </p>
              </div>

              {/* You Don't See Card */}
              <div className="bg-white rounded-2xl p-6 border border-[#E6E2D8] flex flex-col gap-2 shadow-xs">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase font-semibold">
                  YOU DON&apos;T SEE
                </span>
                <p className="text-xs text-[#555555] leading-relaxed">
                  Private buyer policy logic, internal thresholds, rationale or
                  sensitive evidence.
                </p>
              </div>
            </div>

            {/* Avatars & Social Proof Row */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2 overflow-hidden">
                {avatars.map((avatar, idx) => (
                  <div
                    key={idx}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-[#F7F5F0] overflow-hidden relative bg-neutral-200"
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

            {/* Action Buttons */}
            <div className="flex items-center gap-3 flex-wrap">
              <a
                href="#"
                className="bg-[#111827] hover:bg-[#1F2937] text-white text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-sm"
              >
                Become a Professional
              </a>
              <a
                href="#"
                className="bg-white hover:bg-neutral-50 text-[#1A1A1A] border border-[#E6E2D8] text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-sm"
              >
                Explore Verification
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
