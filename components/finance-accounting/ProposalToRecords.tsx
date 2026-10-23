import React from "react";
import Image from "next/image";
import Link from "next/link";

interface WorkflowStep {
  step: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Proposal",
    imageSrc: "/images/tech/17.png",
    imageAlt: "Team member preparing client proposal",
  },
  {
    step: "02",
    title: "Scope / SOW",
    imageSrc: "/images/tech/18.png",
    imageAlt: "Overhead view of statement of work planning",
  },
  {
    step: "03",
    title: "Approvals",
    imageSrc: "/images/tech/19.png",
    imageAlt: "Individual giving contract approval",
  },
  {
    step: "04",
    title: "Milestones",
    imageSrc: "/images/tech/20.png",
    imageAlt: "Laptop displaying project milestones",
  },
  {
    step: "05",
    title: "Acceptance & change",
    imageSrc: "/images/tech/21.png",
    imageAlt: "Acceptance and scope change documentation",
  },
  {
    step: "06",
    title: "Payment protection",
    imageSrc: "/images/tech/22.png",
    imageAlt: "Secure payment protection workflow on desk",
  },
  {
    step: "07",
    title: "Engagement records",
    imageSrc: "/images/tech/23.png",
    imageAlt: "Archived engagement records and compliance documents",
  },
] as const;

export default function ProposalToRecords() {
  return (
    <section
      id="proposal-to-records"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Top Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                FROM PROPOSAL TO RECORDS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Carry approved <br />
              work into <span className="text-[#0E5A44]">contracts,</span>{" "}
              <br />
              <span className="text-[#0E5A44]">payments and records.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Exact workflow depends on the engagement and product configuration.
          </p>
        </div>

        {/* 7-Step Horizontal Workflow Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 items-stretch">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative w-full rounded-[24px] overflow-hidden aspect-[3/4] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-4 group"
            >
              {/* Background Image */}
              <Image
                src={item.imageSrc}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 15vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

              {/* Card Label Content */}
              <div className="relative z-10 flex flex-col items-start">
                <span className="text-[10px] font-mono text-gray-300 font-semibold mb-0.5">
                  {item.step}
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-white leading-tight">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom 2 Large Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Bottom Left Card: Reviews & Reputation */}
          <div className="relative w-full rounded-[32px] overflow-hidden min-h-[380px] sm:min-h-[420px] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group">
            <Image
              src="/images/tech/14.png"
              alt="Colleagues discussing experience evidence in meeting room"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

            <div className="relative z-10 flex flex-col items-start">
              <span className="text-[10px] font-mono font-bold tracking-widest text-gray-300 uppercase mb-2">
                REVIEWS & REPUTATION
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Experience evidence, governed
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed">
                Reviews complement verification — they never replace it. No
                fabricated ratings, client logos or &quot;trusted by&quot;
                claims.
              </p>
            </div>
          </div>

          {/* Bottom Right Card: Offer Finance & Accounting Services CTA */}
          <div className="relative w-full rounded-[32px] overflow-hidden min-h-[380px] sm:min-h-[420px] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group">
            <Image
              src="/images/tech/15.png"
              alt="Team working on finance and accounting services"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

            <div className="relative z-10 flex flex-col items-start">
              <span className="text-[10px] font-mono font-bold tracking-widest text-gray-300 uppercase mb-2">
                FOR PROFESSIONALS & FIRMS
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Offer finance & accounting services
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed mb-6">
                Join, verify the credentials that apply, and publish services
                within the approved taxonomy.
              </p>

              <Link
                href="/become-a-professional"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#111827] text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition-colors shadow-xs"
              >
                Become a Professional
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
