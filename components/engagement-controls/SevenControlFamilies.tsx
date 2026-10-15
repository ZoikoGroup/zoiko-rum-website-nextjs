import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function SevenControlFamilies() {
  const cards = [
    {
      image: "/images/eng/2.png",
      category: "TRUST & ELIGIBILITY",
      title: "Identity, credentials and standing in context",
      description:
        "Required identity, credential, standing or jurisdiction checks can be surfaced in context.",
      linkText: "Verification",
      colSpan: "lg:col-span-6",
    },
    {
      image: "/images/eng/3.png",
      category: "POLICY",
      title: "Organization rules, applied",
      description:
        "Organization rules can determine what must be true before an engagement proceeds.",
      linkText: "Policy Engine",
      colSpan: "lg:col-span-6",
    },
    {
      image: "/images/eng/4.png",
      category: "AUTHORITY & APPROVALS",
      title: "Decision rights stay explicit",
      description: "Decision rights and approval requirements remain explicit.",
      linkText: "Approval Workflows",
      colSpan: "lg:col-span-4",
    },
    {
      image: "/images/eng/5.png",
      category: "CONTRACT & SCOPE",
      title: "The governing version, connected",
      description:
        "The governing agreement and current scope/version remain connected to control state.",
      linkText: "Contracts / SOW",
      colSpan: "lg:col-span-4",
    },
    {
      image: "/images/eng/6.png",
      category: "DELIVERY & ACCEPTANCE",
      title: "Evidence drives readiness",
      description:
        "Milestone evidence and acceptance state can drive downstream readiness.",
      linkText: "Milestones",
      colSpan: "lg:col-span-4",
    },
    {
      image: "/images/eng/7.png",
      category: "PAYMENT DEPENDENCIES",
      title: "Reflecting authoritative state",
      description:
        "Where supported, funding, release and hold conditions can reflect authoritative engagement state.",
      linkText: "Payment Protection",
      colSpan: "lg:col-span-6",
    },
    {
      image: "/images/eng/8.png",
      category: "EVIDENCE & RECORDS",
      title: "Traceable and exportable",
      description:
        "Control decisions, changes and authority can remain traceable and exportable.",
      linkText: "Records & Exports",
      colSpan: "lg:col-span-6",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                WHAT ENGAGEMENT CONTROLS GOVERN
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-3xl leading-[1.08]">
              Seven control families,{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                each with a specialist owner.
              </span>
            </h1>
          </div>

          {/* Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            This page surfaces control state. The source domain stays
            authoritative.
          </p>
        </div>

        {/* Bounded Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`${card.colSpan} relative rounded-3xl overflow-hidden aspect-[16/10] sm:aspect-[16/11] lg:aspect-[25/10] bg-[#0B0F17] border border-[#E6E2D8] shadow-sm flex flex-col justify-between p-8 text-white group`}
            >
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F151BE0] via-[#0F151B59] to-[#0F151B0D]" />
              </div>

              {/* Top Category Tag */}
              <div className="relative z-10">
                <span className="font-mono text-[9px] text-[#36B3A8] tracking-widest uppercase font-semibold">
                  {card.category}
                </span>
              </div>

              {/* Bottom Content & Link */}
              <div className="relative z-10 flex flex-col gap-3">
                <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed max-w-xl">
                  {card.description}
                </p>

                <div className="pt-2">
                  <a
                    href="#"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#36B3A8] transition-colors"
                  >
                    {card.linkText}
                    <ArrowRight className="w-3.5 h-3.5 text-[#36B3A8]" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
