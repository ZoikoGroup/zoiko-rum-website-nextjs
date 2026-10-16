import React from "react";
import { ArrowRight } from "lucide-react";

export default function EnterpriseOperatingModel() {
  const cards = [
    {
      title: "Organization governance",
      description:
        "Define which units, spend bands, service categories and risks require approval.",
    },
    {
      title: "Authority administration",
      description:
        "Maintain approver roles and scopes, budget ownership and acceptance authority.",
    },
    {
      title: "Workflow configuration",
      description:
        "Reusable route templates and escalation — without granting decision authority to admins.",
    },
    {
      title: "Engagement execution",
      description:
        "Create decision requests from real engagement objects; surface progress.",
    },
    {
      title: "Evidence & review",
      description:
        "Retain decision evidence; route cross-engagement reporting to Audit & Reporting.",
    },
    {
      title: "Continuous improvement",
      description:
        "Privacy-safe aggregate analytics to reduce unnecessary approvals while keeping required controls.",
    },
  ];

  return (
    <section className="bg-[#0F151B] text-white py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#36B3A8]"></span>
              <span className="text-[#36B3A8] text-xs font-semibold tracking-[0.2em] uppercase">
                ENTERPRISE OPERATING MODEL
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-3xl leading-[1.08]">
              Configure routes.{" "}
              <span className="text-[#36B3A8] font-semibold block sm:inline">
                Keep authority where it belongs.
              </span>
            </h1>
          </div>

          {/* Right Action Button */}
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-white hover:bg-neutral-100 text-[#0F151B] text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-sm self-start md:self-auto mb-2"
          >
            Request Enterprise Demo
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 6-Card Grid (3 columns x 2 rows) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-[#141B22] rounded-3xl p-8 border border-white/10 shadow-sm flex flex-col justify-between hover:border-white/20 transition-all"
            >
              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold text-white">
                  {card.title}
                </h3>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
