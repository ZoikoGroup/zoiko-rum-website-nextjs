import React from "react";
import { ArrowRight } from "lucide-react";

export default function MilestonesAcceptanceAndPayment() {
  const cards = [
    {
      title: "Milestone acceptance",
      approvalWorkflows:
        "Routes acceptance authority, shows evidence, records the decision.",
      owningDomain: "Milestone and engagement state updates acceptance.",
    },
    {
      title: "Payment release prerequisite",
      approvalWorkflows: "Records required business approval where configured.",
      owningDomain:
        "Payment Protection validates conditions and executes or blocks release.",
    },
    {
      title: "Active dispute",
      approvalWorkflows:
        "Shows that a decision may be blocked or routed differently.",
      owningDomain: "Dispute / Payment Protection own hold and resolution.",
    },
    {
      title: "Refund / cancellation",
      approvalWorkflows:
        "May route a required authority decision if configured.",
      owningDomain:
        "Refund & Cancellation applies policy and financial action.",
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
                MILESTONES, ACCEPTANCE &amp; PAYMENT
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              A decision, <span className="text-[#0A6660]">not</span>{" "}
              <span className="text-[#0A6660] block sm:inline">
                money movement.
              </span>
            </h1>
          </div>

          {/* Right Action Link */}
          <a
            href="#"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1A1A1A] hover:text-[#0A6660] transition-colors self-start md:self-auto mb-2"
          >
            Payment Protection
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 4-Column Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 border border-[#E6E2D8] shadow-sm flex flex-col justify-between"
            >
              <div className="flex flex-col gap-6">
                {/* Title */}
                <h3 className="text-lg font-semibold text-[#1A1A1A]">
                  {card.title}
                </h3>

                {/* Approval Workflows section */}
                <div className="flex flex-col gap-1.5 pb-6 border-b border-[#F2EFE9]">
                  <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                    APPROVAL WORKFLOWS
                  </span>
                  <p className="text-xs text-[#333333] leading-relaxed">
                    {card.approvalWorkflows}
                  </p>
                </div>

                {/* Owning Domain section */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                    OWNING DOMAIN
                  </span>
                  <p className="text-xs text-[#333333] leading-relaxed">
                    {card.owningDomain}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
