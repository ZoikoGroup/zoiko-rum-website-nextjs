import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface TimelineRecord {
  title: string;
  description: string;
}

const TIMELINE_RECORDS: TimelineRecord[] = [
  {
    title: "Request record",
    description:
      "Who requested, when, reason category, affected scope and exact object/version references.",
  },
  {
    title: "Evaluation record",
    description:
      "Policy/config version, authoritative state references, eligibility, requirements, blockers and evaluated timestamp.",
  },
  {
    title: "Authorization record",
    description: "Approvals, acknowledgements, exceptions and actor authority.",
  },
  {
    title: "Execution record",
    description:
      "Cancellation transition, refund instruction, provider/payment references, retry and failure events.",
  },
  {
    title: "Outcome record",
    description:
      "Final engagement, payment, payout and refund states; completion time; dispute/audit links.",
  },
  {
    title: "Privacy controls",
    description:
      "Field-level access, retention, jurisdiction/program restrictions and export permissions.",
  },
] as const;

export default function RecordsEvidence(): React.JSX.Element {
  return (
    <section
      id="records"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                RECORDS & EVIDENCE
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] leading-tight">
              A durable record,{" "}
              <span className="text-[#0E5A44]">request to outcome.</span>
            </h2>
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors pb-2"
          >
            <span>View record</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44]" />
          </a>
        </div>

        {/* Content Section: Left Image, Right Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image Container */}
          <div className="lg:col-span-6 relative w-full">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-sm border border-black/5 bg-gray-200">
              <Image
                src="/images/refund/19.png"
                alt="Professional reviewing durable records on laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Timeline Records */}
          <div className="lg:col-span-6 relative pl-4 sm:pl-6">
            {/* Timeline Vertical Line */}
            <div className="absolute left-[27px] sm:left-[33px] top-4 bottom-4 w-[1.5px] bg-[#E5E7EB]" />

            <div className="flex flex-col gap-8 relative">
              {TIMELINE_RECORDS.map((record, index) => (
                <div key={index} className="flex items-start gap-6 group">
                  {/* Timeline Circle Node */}
                  <div className="relative z-10 w-5 h-5 rounded-full border-2 border-[#0E5A44] bg-[#F7F5F0] shrink-0 mt-0.5" />

                  {/* Content */}
                  <div className="flex flex-col">
                    <span className="text-base sm:text-lg font-bold text-[#111827] leading-snug mb-1">
                      {record.title}
                    </span>
                    <p className="text-xs sm:text-sm text-[#6B7280] font-normal leading-relaxed">
                      {record.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
