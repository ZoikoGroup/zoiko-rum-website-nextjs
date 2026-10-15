import React from "react";
import { KeyRound, FileText, Clock, Layers, AlertTriangle } from "lucide-react";

export default function ApprovalPillars() {
  const pillars = [
    {
      icon: KeyRound,
      title: "Explicit authority",
      description: "Know which role or authority is required for the decision.",
    },
    {
      icon: FileText,
      title: "Context attached",
      description: "Approvers see the object, version, trigger and evidence.",
    },
    {
      icon: Clock,
      title: "Version-aware",
      description: "Approval stays connected to the exact version decided.",
    },
    {
      icon: Layers,
      title: "Decision evidence",
      description:
        "Decisions and material routing events create a durable record.",
    },
    {
      icon: AlertTriangle,
      title: "Controlled exceptions",
      description: "Explicit authority and evidence; no hidden bypass.",
    },
  ];

  return (
    <section className="bg-[#0B0F17] text-white py-16 px-6 md:px-12 flex justify-center font-sans antialiased border-y border-white/10">
      <div className="max-w-7xl w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
        {pillars.map((pillar, index) => {
          const IconComponent = pillar.icon;
          return (
            <div
              key={index}
              className="flex items-start gap-4 p-6 first:pl-0 lg:first:pl-0 last:pr-0 lg:last:pr-0"
            >
              {/* Rounded Dark Teal Icon Box */}
              <div className="w-12 h-12 rounded-2xl bg-[#0F2A2A] border border-[#174D48] flex items-center justify-center flex-shrink-0">
                <IconComponent className="w-5 h-5 text-[#36B3A8]" />
              </div>

              {/* Text Content */}
              <div className="flex flex-col">
                <h3 className="text-sm font-semibold text-white mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
