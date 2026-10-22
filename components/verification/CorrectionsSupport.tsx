import React from "react";
import { ArrowRight } from "lucide-react";

interface RecoveryCard {
  title: string;
  description: string;
}

const RECOVERY_CARDS: RecoveryCard[] = [
  {
    title: "Incorrect data",
    description:
      "Request a correction with field selection, explanation and optional evidence — an auditable case.",
  },
  {
    title: "Unable to verify",
    description:
      "A reason category and next supported action — never fraud-detection logic, never implied misconduct.",
  },
  {
    title: "Evidence rejected",
    description: "Replace and resubmit with precise input guidance.",
  },
  {
    title: "Provider issue",
    description: "A neutral service-issue state — no fault assigned to you.",
  },
  {
    title: "Eligibility question",
    description:
      "Source scope explained; legal interpretation routed to guidance — not an AI conclusion.",
  },
  {
    title: "Long review",
    description:
      "Current status and a support route; elapsed time never implies approval.",
  },
  {
    title: "Withdrawal",
    description:
      "Where policy permits, with public-status consequences explained first.",
  },
] as const;

export default function CorrectionsSupport() {
  return (
    <section
      id="corrections-support"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              CORRECTIONS & SUPPORT
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1]">
            Fair, traceable <span className="text-[#0E5A44]">recovery.</span>
          </h2>
        </div>

        {/* 4x2 Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Light Informational Cards */}
          {RECOVERY_CARDS.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-black/10 shadow-2xs flex flex-col justify-start"
            >
              <h3 className="text-base sm:text-lg font-bold text-[#111827] mb-3">
                {card.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal">
                {card.description}
              </p>
            </div>
          ))}

          {/* Last Card: Dark CTA Box (#0F151B) */}
          <div className="bg-[#0F151B] text-white rounded-3xl p-6 sm:p-7 border border-white/10 shadow-md flex flex-col justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-3">
                Need help now?
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal mb-6">
                Professional support with your case reference.
              </p>
            </div>

            <div>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-[#0E5A44] transition-colors group"
              >
                <span>Professional support</span>
                <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
