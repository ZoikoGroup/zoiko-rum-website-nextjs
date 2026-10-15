import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function GetStartedCTA() {
  const cards = [
    {
      label: "CONTROLS",
      title: "Policy Engine",
      href: "#",
    },
    {
      label: "AGREEMENTS",
      title: "Contracts",
      href: "#",
    },
    {
      label: "EVIDENCE",
      title: "Audit & Reporting",
      href: "#",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col items-center">
        {/* Main Large Rounded Container Box */}
        <div className="bg-[#0B0F17] rounded-[2.55rem] overflow-hidden border border-white/10 shadow-2xl w-full grid grid-cols-1 lg:grid-cols-12 relative">
          {/* Left Column: Dark Content Area */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-between gap-12 text-white z-10">
            <div>
              {/* Top Tag */}
              <div className="flex items-center gap-3 mb-6">
                <span className="w-6 h-[1px] bg-[#36B3A8]"></span>
                <span className="text-[#36B3A8] text-xs font-semibold tracking-[0.2em] uppercase">
                  GET STARTED
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] mb-6">
                Every decision, <span className="text-[#36B3A8]">to</span>{" "}
                <span className="text-[#36B3A8] block">
                  the right authority.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm text-[#9CA3AF] max-w-lg leading-relaxed">
                See how approval plans, decision packets and durable evidence
                fit your organization.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 flex-wrap">
              <a
                href="#"
                className="bg-white hover:bg-neutral-100 text-[#0B0F17] text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-sm"
              >
                Request Enterprise Demo
              </a>
              <a
                href="#"
                className="hover:bg-white/15 text-white border border-[#3A4651] text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-sm"
              >
                Enterprise Access
              </a>
            </div>

            {/* Bottom 3 Navigation Cards inside Dark Area */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
              {cards.map((card, index) => (
                <a
                  key={index}
                  href={card.href}
                  className="bg-[#141B22] hover:bg-[#1C242D] border border-white/10 rounded-2xl p-4 flex flex-col justify-between gap-3 transition-all group shadow-sm"
                >
                  <span className="font-mono text-[9px] text-[#9CA3AF] tracking-widest uppercase">
                    {card.label}
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#36B3A8] transition-colors">
                      {card.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#36B3A8] transition-colors" />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="lg:col-span-5 relative min-h-[360px] lg:min-h-full bg-neutral-900">
            <Image
              src="/images/app/20.png"
              alt="Every decision to the right authority"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Disclaimer Legal Footer Text */}
        <p className="text-[11px] text-[#777777] text-center max-w-4xl mt-12 leading-relaxed">
          Routing patterns, delegation and escalation shown here are recommended
          designs and appear in the product only where implemented and approved.
          Approval Workflows records business decisions; it does not move money
          or sign agreements. Approval status represents the scope of an
          authoritative workflow decision; it does not replace legal,
          regulatory, procurement or professional judgment and does not by
          itself execute payment or milestone acceptance.
        </p>
      </div>
    </section>
  );
}
