import React from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

interface TechFaqItem {
  question: string;
  answer: string;
}

const TECH_FAQ_ITEMS: TechFaqItem[] = [
  {
    question:
      "Does ZoikoRum provide software development, AI, data, cloud, product or cybersecurity services itself?",
    answer:
      "No. ZoikoRum provides marketplace and professional-engagement infrastructure; services are delivered by independent professionals and firms.",
  },
  {
    question: "What technology services can I find?",
    answer:
      "You can find independent professionals and firms across source-approved areas such as software, AI/ML, data, cloud, product, and cybersecurity.",
  },
  {
    question: "How do I know a technology professional is qualified?",
    answer:
      "Through source-backed verification of identity and exact certifications, never through inferred competence or unverified vendor badges.",
  },
  {
    question: "Can I search by certification or technology skill?",
    answer:
      "Yes. Search and filters match exact skills, service areas, and verified credentials as recorded in the system.",
  },
  {
    question: "Does finding a cybersecurity professional authorize testing?",
    answer:
      "No. Finding a professional does not grant authorization to test, exploit, or access systems; authorization must be established separately.",
  },
  {
    question:
      "Does AI/ML expertise mean a model will be accurate or compliant?",
    answer:
      "No. Expertise or taxonomy matching does not imply model accuracy, safety, compliance, or outcome guarantees.",
  },
  {
    question: "How are technology engagements handled?",
    answer:
      "Engagements follow a structured workflow from proposals, statements of work, and approvals to milestones, acceptance, and governed records.",
  },
  {
    question:
      "Does ZoikoRum guarantee code quality, security or delivery outcomes?",
    answer:
      "No. ZoikoRum provides infrastructure and transparency tools, but does not guarantee code quality, delivery speed, or project success.",
  },
  {
    question: "Can my organization govern external technology services?",
    answer:
      "Yes. Enterprise access allows organizations to implement procurement policies, review routes, and source-linked audit records at scale.",
  },
  {
    question: "Where do I find ZoikoRum API documentation or service status?",
    answer:
      "API documentation, API status, and live platform service health are available through dedicated developer and status channels.",
  },
] as const;

export default function TechFaq() {
  return (
    <section
      id="tech-faq"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Title & Link */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-8">
              Technology, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <Link
            href="/find-professionals"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>Find professionals</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: FAQ Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {TECH_FAQ_ITEMS.map((item, index) => (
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
