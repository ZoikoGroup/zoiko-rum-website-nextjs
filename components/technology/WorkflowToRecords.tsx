import React from "react";
import Image from "next/image";

interface WorkflowStep {
  number: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: "01",
    title: "Proposal",
    imageSrc: "/images/tech/17.png",
    imageAlt: "Proposal phase discussion",
  },
  {
    number: "02",
    title: "Scope / SOW",
    imageSrc: "/images/tech/18.png",
    imageAlt: "Defining scope and statement of work",
  },
  {
    number: "03",
    title: "Approvals",
    imageSrc: "/images/tech/19.png",
    imageAlt: "Approval process",
  },
  {
    number: "04",
    title: "Milestones",
    imageSrc: "/images/tech/20.png",
    imageAlt: "Milestone tracking",
  },
  {
    number: "05",
    title: "Acceptance & change",
    imageSrc: "/images/tech/21.png",
    imageAlt: "Acceptance and change management",
  },
  {
    number: "06",
    title: "Payment protection",
    imageSrc: "/images/tech/22.png",
    imageAlt: "Payment protection and processing",
  },
  {
    number: "07",
    title: "Engagement records",
    imageSrc: "/images/tech/23.png",
    imageAlt: "Archiving engagement records",
  },
] as const;

export default function WorkflowToRecords() {
  return (
    <section
      id="workflow"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                FROM PROPOSAL TO RECORDS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Carry approved work into{" "}
              <span className="text-[#0E5A44]">
                contracts, delivery and records.
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Exact workflow depends on the engagement and product configuration.
          </p>
        </div>

        {/* 7-Column Cards Row Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5 items-stretch">
          {WORKFLOW_STEPS.map((step) => (
            <div
              key={step.number}
              className="relative w-full aspect-[3/5] rounded-3xl overflow-hidden shadow-xs border border-black/10 flex flex-col justify-end p-4 bg-gray-900 group"
            >
              {/* Background Image */}
              <Image
                src={step.imageSrc}
                alt={step.imageAlt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 14vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Bottom Content overlay */}
              <div className="relative z-10 flex flex-col items-start">
                <span className="text-[10px] font-mono font-bold text-[#9ED6CF] mb-1">
                  {step.number}
                </span>

                <h3 className="text-xs sm:text-sm font-bold text-white leading-snug">
                  {step.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
