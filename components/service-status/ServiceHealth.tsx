import React from "react";

interface ComponentStatus {
  name: string;
  status: "Operational" | "Degraded";
  updatedText: string;
}

const SERVICE_COMPONENTS: ComponentStatus[] = [
  {
    name: "[Approved component A]",
    status: "Operational",
    updatedText: "Updated [time] · Current",
  },
  {
    name: "[Approved component B]",
    status: "Degraded",
    updatedText: "Updated [time] · Current",
  },
  {
    name: "[Approved component C]",
    status: "Operational",
    updatedText: "Updated [time] · Current",
  },
  {
    name: "[Approved component D]",
    status: "Operational",
    updatedText: "Updated [time] · Current",
  },
  {
    name: "[Approved component E]",
    status: "Operational",
    updatedText: "Updated [time] · Current",
  },
  {
    name: "[Approved component F]",
    status: "Operational",
    updatedText: "Updated [time] · Current",
  },
  {
    name: "[Approved component G]",
    status: "Operational",
    updatedText: "Updated [time] · Current",
  },
  {
    name: "[Approved component H]",
    status: "Operational",
    updatedText: "Updated [time] · Current",
  },
] as const;

export default function ServiceHealth() {
  return (
    <section
      id="service-health"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SERVICE HEALTH
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Component states, <br />
              <span className="text-[#0E5A44]">from the status registry.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Component names and groups come only from the operational registry —
            none are invented here.
          </p>
        </div>

        {/* 4-Column Component Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {SERVICE_COMPONENTS.map((item, index) => {
            const isOperational = item.status === "Operational";

            return (
              <div
                key={index}
                className="bg-white rounded-[20px] p-5 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#111827] mb-3 font-mono">
                    {item.name}
                  </h3>

                  {/* Status Pill Box */}
                  <div className="w-full rounded-xl border border-black/10 px-3 py-2 flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        isOperational ? "bg-[#0E5A44]" : "bg-[#D97706]"
                      }`}
                    />
                    <span className="text-xs font-mono font-medium text-[#374151]">
                      {item.status}
                    </span>
                  </div>
                </div>

                {/* Footer Timestamp */}
                <p className="text-[10.5px] font-mono text-[#6B7280]">
                  {item.updatedText}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer Footnote */}
        <div className="pt-2">
          <p className="text-xs font-mono text-[#6B7280]">
            Component placeholders shown for layout only. Region or environment
            scope appears only if the operational source defines it.
          </p>
        </div>
      </div>
    </section>
  );
}
