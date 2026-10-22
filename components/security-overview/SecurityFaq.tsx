import React from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

interface SecurityFaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: SecurityFaqItem[] = [
  {
    question: "How does ZoikoRum approach platform security?",
    answer:
      "ZoikoRum structures security around clear, scope-bounded statements linked to authoritative sources, avoiding blanket claims or unverified secure badges.",
  },
  {
    question: "Does ZoikoRum use role-based access?",
    answer:
      "Yes. Access follows secure identity, role awareness, and current authorization boundaries to ensure no role silently gains ungranted permissions.",
  },
  {
    question: "Is ZoikoRum certified?",
    answer:
      "Specific certifications and security statements are disclosed only where supported by current, verified evidence for the stated scope.",
  },
  {
    question: "Is security the same as privacy?",
    answer:
      "No. Platform security safeguards system access and technical data integrity, whereas the Privacy Center governs data handling notices and individual privacy rights.",
  },
  {
    question: "Does a secure platform mean every professional is verified?",
    answer:
      "No. System security controls protect infrastructure and data, while professional identity and credential verification remain a separate Trust & Safety capability.",
  },
  {
    question: "Where do I report a security vulnerability?",
    answer:
      "Vulnerabilities should be submitted through our Responsible Disclosure channel to ensure technical details are reviewed securely by our team.",
  },
  {
    question: "Where can I see whether the service is currently available?",
    answer:
      "Real-time operational health and incident communications are published separately on our Service Status page.",
  },
  {
    question: "Can enterprise buyers request security evidence?",
    answer:
      "Yes. Enterprise buyers can request permissioned access to restricted evidence paths and compliance documentation.",
  },
] as const;

export default function SecurityFaq() {
  return (
    <section
      id="faq"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Title & Responsible Disclosure Link */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            {/* Subtitle Kicker */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-8">
              Security, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          {/* Responsible Disclosure Link */}
          <Link
            href="/responsible-disclosure"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>Responsible Disclosure</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: FAQ Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {FAQ_ITEMS.map((item, index) => (
            <div key={index} className="py-5 sm:py-6">
              <div className="w-full flex items-start justify-between text-left gap-4 group cursor-pointer">
                <div className="flex flex-col">
                  <h3 className="text-base sm:text-lg font-bold text-[#111827] leading-snug mb-1">
                    {item.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal mt-1">
                    {item.answer}
                  </p>
                </div>
                <div className="w-7 h-7 rounded-full border border-black/15 flex items-center justify-center shrink-0 text-[#6B7280] mt-0.5 group-hover:border-[#0E5A44] group-hover:text-[#0E5A44] transition-colors">
                  <Plus className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
