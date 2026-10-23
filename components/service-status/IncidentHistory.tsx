"use client";

import React, { useState } from "react";

interface IncidentRecord {
  date: string;
  title: string;
  component: string;
  status: string;
  badgeBg: string;
  badgeText: string;
}

const INCIDENT_RECORDS: IncidentRecord[] = [
  {
    date: "[date]",
    title: "[Approved incident title]",
    component: "[Approved component B]",
    status: "Resolved",
    badgeBg: "bg-[#E1EDE8]",
    badgeText: "text-[#0E5A44]",
  },
  {
    date: "[date]",
    title: "[Approved maintenance title]",
    component: "[Approved component C]",
    status: "Completed",
    badgeBg: "bg-[#F6F4EF]",
    badgeText: "text-[#6B7280]",
  },
  {
    date: "[date]",
    title: "[Approved incident title]",
    component: "[Approved component A]",
    status: "Resolved · corrected",
    badgeBg: "bg-[#E1EDE8]",
    badgeText: "text-[#0E5A44]",
  },
] as const;

export default function IncidentHistory() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All months");

  return (
    <section
      id="incident-history"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                INCIDENT HISTORY
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Closed incidents, <br />
              <span className="text-[#0E5A44]">with honest coverage.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            No uptime percentage without an approved dataset, method and scope —
            and history never implies a contractual SLA.
          </p>
        </div>

        {/* History Table Container */}
        <div className="rounded-[28px] border border-black/10 overflow-hidden shadow-[0_4px_12px_#0000001A]">
          {/* Header Bar (#F6F4EF Background) */}
          <div className="bg-[#F6F4EF] p-4 sm:p-5 border-b border-black/10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setSelectedFilter("All months")}
              className="bg-white text-[#111827] border border-black/10 text-xs font-mono font-semibold px-4 py-1.5 rounded-xl shadow-2xs hover:border-black/20 transition-all cursor-pointer"
            >
              {selectedFilter}
            </button>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0E5A44]" />
              <span className="text-[11px] font-mono text-[#6B7280]">
                Example records
              </span>
            </div>
          </div>

          {/* Incident Table Rows */}
          <div className="divide-y divide-black/10 bg-white">
            {INCIDENT_RECORDS.map((record, index) => (
              <div
                key={index}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FCFBF9] transition-colors"
              >
                {/* Left Side: Date & Title */}
                <div className="flex items-center gap-4 sm:gap-8">
                  <span className="text-xs font-mono text-[#9CA3AF] shrink-0">
                    {record.date}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#111827]">
                    {record.title}
                  </span>
                </div>

                {/* Right Side: Component & Status Badge */}
                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  <span className="text-xs font-mono text-[#6B7280]">
                    {record.component}
                  </span>
                  <span
                    className={`text-[10.5px] font-mono font-bold px-3 py-1 rounded-full border border-black/5 ${record.badgeBg} ${record.badgeText}`}
                  >
                    {record.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Table Footer (#FCFBF9 Background) */}
          <div className="bg-[#FCFBF9] p-4 sm:p-5 border-t border-black/10">
            <p className="text-[11px] font-mono text-[#6B7280]">
              History coverage: [source-defined range]. Outside it, "no
              incidents" is never implied.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
