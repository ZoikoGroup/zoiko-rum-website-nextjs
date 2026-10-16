import React from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

export default function SourceProfessionalExpertise() {
  const steps = [
    {
      title: "Requirement",
      subtitle: "External specialist · v2",
      badge: "Defined",
      badgeStyle: "text-[#1A1A1A] border-[#E6E2D8]",
      isCompleted: true,
    },
    {
      title: "Professional fit",
      subtitle: "Example profile",
      badge: "Shortlisted",
      badgeStyle: "text-[#1A1A1A] border-[#E6E2D8]",
      isCompleted: true,
    },
    {
      title: "Policy",
      subtitle: "Profile · evaluated v2",
      badge: "Action required",
      badgeStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
      isCompleted: false,
      isActive: true,
    },
    {
      title: "Approval",
      subtitle: "Stage 2 · Budget owner",
      badge: "Pending",
      badgeStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
      isCompleted: false,
    },
    {
      title: "Contract",
      subtitle: "SOW v4",
      badge: "Draft",
      badgeStyle: "bg-[#F3F4F6] text-[#6B7280] border-[#E5E7EB]",
      isCompleted: false,
    },
    {
      title: "Payment",
      subtitle: "Where supported",
      badge: "Not funded",
      badgeStyle: "bg-[#F3F4F6] text-[#6B7280] border-[#E5E7EB]",
      isCompleted: false,
    },
    {
      title: "Evidence",
      subtitle: "Source-linked",
      badge: "Partial",
      badgeStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
      isCompleted: false,
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Main Grid: Left Content & Right Image / Floating Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
          {/* Left Column: Headings & Actions */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* Top Tag */}
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                PROCUREMENT TEAMS
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08]">
              Source professional expertise{" "}
              <span className="text-[#0A6660] font-semibold block">
                without losing procurement control.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm text-[#555555] max-w-xl leading-relaxed">
              Discover and engage external professional expertise while keeping
              requirements, approval authority, contracts, supported payment
              state, exceptions and evidence connected to the engagement
              lifecycle.
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-4 flex-wrap pt-2">
              <a
                href="#"
                className="bg-[#111827] hover:bg-[#1F2937] text-white text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-sm flex items-center gap-2"
              >
                Request a Demo
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#"
                className="bg-white hover:bg-neutral-50 text-[#1A1A1A] border border-[#E6E2D8] text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-sm"
              >
                Enterprise Access
              </a>
            </div>

            {/* Bottom Disclaimer Footnote */}
            <p className="text-[11px] text-[#777777] leading-relaxed pt-6 border-t border-[#E6E2D8] max-w-md">
              Verification, professional eligibility, payment mechanisms and
              other capabilities can vary by service, program and jurisdiction.
            </p>
          </div>

          {/* Right Column: Hero Image with Overlay Interactive Card */}
          <div className="lg:col-span-6 relative flex justify-center items-center">
            {/* Main Image Container */}
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] sm:aspect-[11/11] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
              <Image
                src="/images/pro/1.png"
                alt="Procurement team workspace"
                fill
                className="object-cover"
              />
            </div>

            {/* Overlaid Floating Engagement Path Stepper Card */}
            <div className="absolute top-1/2 -translate-y-1/2 left-2 sm:-left-6 max-w-xs sm:max-w-sm w-full bg-white/95 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-[#E6E2D8] shadow-xl z-10 flex flex-col gap-4">
              {/* Card Top Title & Demo Tag */}
              <div className="flex items-center justify-between border-b border-[#F2EFE9] pb-3">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase font-semibold">
                  ENGAGEMENT PATH · EXAMPLE
                </span>
                <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] uppercase font-semibold">
                  DEMO
                </span>
              </div>

              {/* Vertical Stepper List */}
              <div className="relative flex flex-col gap-3">
                {/* Connecting Line */}
                <div className="absolute top-3 bottom-3 left-[11px] w-[1px] bg-[#E6E2D8] z-0" />

                {steps.map((step, idx) => (
                  <div
                    key={idx}
                    className={`relative z-10 flex items-center justify-between gap-3 ${step.isCompleted ?"bg-[#E1EEEB]":"bg-white"}`}
                  >
                    {/* Left Node & Titles */}
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Node Icon */}
                      {step.isCompleted ? (
                        <div className="w-6 h-6 rounded-full bg-[#0A6660] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      ) : (
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 bg-white ${
                            step.isActive
                              ? "border-[#0A6660]"
                              : "border-[#CBD5E1]"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              step.isActive ? "bg-[#0A6660]" : "bg-transparent"
                            }`}
                          />
                        </div>
                      )}

                      {/* Text */}
                      <div className="flex flex-col truncate">
                        <span className="text-xs font-semibold text-[#1A1A1A] leading-tight truncate">
                          {step.title}
                        </span>
                        <span className="text-[10px] text-[#777777] truncate">
                          {step.subtitle}
                        </span>
                      </div>
                    </div>

                    {/* Right Badge */}
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-medium border flex-shrink-0 ${step.badgeStyle}`}
                    >
                      {step.badge}
                    </span>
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
