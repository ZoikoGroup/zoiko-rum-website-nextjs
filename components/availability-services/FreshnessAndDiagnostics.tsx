import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface DiagnosticReason {
  id: string;
  code: string;
  title: string;
  description: string;
  actionText: string;
  isSelected?: boolean;
}

const DIAGNOSTIC_REASONS: DiagnosticReason[] = [
  {
    id: "service-paused",
    code: "01",
    title: "Service paused",
    description:
      "This service is currently set to paused mode and is hidden from catalog discovery.",
    actionText: "Resume service",
  },
  {
    id: "availability-stale",
    code: "02",
    title: "Availability stale",
    description:
      "Your availability needs reconfirmation before it can be shown as current.",
    actionText: "Update availability",
    isSelected: true,
  },
  {
    id: "taxonomy-issue",
    code: "03",
    title: "Taxonomy issue",
    description:
      "The selected primary category requires review or updated mapping to render properly.",
    actionText: "Fix taxonomy",
  },
  {
    id: "eligibility-constraint",
    code: "04",
    title: "Eligibility constraint",
    description:
      "Required jurisdiction or professional license credentials are under review.",
    actionText: "View eligibility",
  },
  {
    id: "commercial-display-invalid",
    code: "05",
    title: "Commercial display invalid",
    description:
      "Commercial pricing mode configuration is incomplete or missing required parameters.",
    actionText: "Edit pricing mode",
  },
  {
    id: "marketplace-configuration",
    code: "06",
    title: "Marketplace configuration",
    description:
      "Marketplace publishing controls or account verification steps require attention.",
    actionText: "Check settings",
  },
] as const;

export default function FreshnessAndDiagnostics() {
  const selectedReason =
    DIAGNOSTIC_REASONS.find((r) => r.isSelected) || DIAGNOSTIC_REASONS[1];

  return (
    <section
      id="diagnostics"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                FRESHNESS & DIAGNOSTICS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-2xl">
              “Why am I{" "}
              <span className="text-[#0E5A44]">not discoverable?”</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            A plain reason category and the next action — no ranking weights,
            fraud signals or private policy.
          </p>
        </div>

        {/* Diagnostic Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Navigation Reason Buttons */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {DIAGNOSTIC_REASONS.map((reason) => {
              const isSelected = reason.isSelected;
              return (
                <div
                  key={reason.id}
                  className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-white border border-black/15 shadow-md text-[#111827]"
                      : "bg-white hover:bg-[#F6F4EF]/50 text-[#374151]"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                        isSelected
                          ? "bg-[#0E5A44] text-white"
                          : "bg-[#F6F4EF] text-[#6B7280]"
                      }`}
                    >
                      {reason.code}
                    </span>
                    <span className="text-sm font-bold">{reason.title}</span>
                  </div>

                  {isSelected && (
                    <ArrowRight className="w-4 h-4 text-[#0E5A44] shrink-0" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Image Container with Overlay Reason Box */}
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-[32px] overflow-hidden shadow-lg border border-black/10 bg-gray-100 flex flex-col justify-end p-6 sm:p-8">
              {/* Background Image */}
              <Image
                src="/images/avail/18.png"
                alt="Professional reviewing diagnostic status on laptop and phone"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />

              {/* Floating Overlay Detail Box */}
              <div className="relative z-10 w-full max-w-lg bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-7 shadow-xl border border-black/10 flex flex-col items-start">
                <span className="text-[10px] font-bold tracking-widest text-[#6B7280] uppercase font-mono mb-2">
                  REASON {selectedReason.code}
                </span>

                <h3 className="text-xl font-bold text-[#111827] mb-2">
                  {selectedReason.title}
                </h3>

                <p className="text-xs text-[#4B5563] leading-relaxed font-normal mb-5">
                  {selectedReason.description}
                </p>

                <button className="bg-[#111827] hover:bg-black text-white text-xs font-semibold px-5 py-3 rounded-xl transition-colors shadow-xs">
                  {selectedReason.actionText}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
