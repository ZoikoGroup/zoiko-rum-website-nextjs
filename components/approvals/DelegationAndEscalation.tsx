"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AlertTriangle } from "lucide-react";

export default function DelegationAndEscalation() {
  const [selectedRow, setSelectedRow] = useState(3); // 3 corresponds to Overdue (03)

  const items = [
    {
      id: "01",
      title: "Upcoming",
      badge: "Reminder",
      badgeStyle: "bg-white text-[#777777] border-[#E6E2D8]",
      description: "Scheduled reminder before deadline.",
    },
    {
      id: "02",
      title: "Due",
      badge: "Notify",
      badgeStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
      description: "Deadline approaching; notification triggered.",
    },
    {
      id: "03",
      title: "Overdue",
      badge: "Re-notify",
      badgeStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
      description:
        "Overdue state shown; re-notify, and notify the requester if appropriate.",
    },
    {
      id: "04",
      title: "Escalated",
      badge: "Approved contact",
      badgeStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
      description: "Escalated to approved backup contact.",
    },
    {
      id: "05",
      title: "Blocked",
      badge: "Remediate",
      badgeStyle: "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]",
      description:
        "Action blocked due to unresolved prerequisites or stale state.",
    },
    {
      id: "06",
      title: "Expired",
      badge: "Close / suspend",
      badgeStyle: "bg-white text-[#777777] border-[#E6E2D8]",
      description: "Window closed without decision; suspended or expired.",
    },
  ];

  const delegationRows = [
    {
      label: "Eligibility",
      value: "The delegate must already satisfy the required authority scope.",
    },
    {
      label: "Effective window",
      value: "Start and end time; optional immediate revocation.",
    },
    {
      label: "Scope",
      value: "Specific approval types, units, amount bands or categories.",
    },
    {
      label: "Evidence",
      value: "Original authority, delegate, delegation reference, timestamp.",
    },
    {
      label: "Visibility",
      value:
        "Requester sees the route is active; professionals see only safe status.",
    },
    {
      label: "Failure state",
      value: "No eligible delegate? The request stays pending and escalates.",
    },
  ];

  const currentItem =
    items.find((item) => Number(item.id) === selectedRow) || items[2];

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              DELEGATION &amp; ESCALATION
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
            Availability handled —{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              without authority leakage.
            </span>
          </h1>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Column: Image & Delegation Table Card */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-[#E6E2D8] shadow-sm overflow-hidden flex flex-col">
            {/* Image Header */}
            <div className="relative aspect-[16/9] w-full bg-neutral-100 border-b border-[#E6E2D8]">
              <Image
                src="/images/app/13.png"
                alt="Delegation and escalation"
                fill
                className="object-cover"
              />
            </div>

            {/* Content Body */}
            <div className="p-8 flex flex-col gap-6">
              <h3 className="text-lg font-semibold text-[#1A1A1A]">
                Delegation is time-bounded, scoped and recorded
              </h3>

              <div className="flex flex-col gap-4">
                {delegationRows.map((row, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 pb-4 border-b border-[#F2EFE9] last:border-0 last:pb-0 text-xs"
                  >
                    <span className="sm:col-span-4 font-semibold text-[#1A1A1A]">
                      {row.label}
                    </span>
                    <span className="sm:col-span-8 text-[#555555] leading-relaxed">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Deadlines, Reminders & Escalation Stack */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Sub-header tag */}
            <div className="flex items-center gap-3 mb-2">
              <span className="w-5 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] font-mono text-[10px] font-semibold tracking-widest uppercase">
                DEADLINES, REMINDERS &amp; ESCALATION
              </span>
            </div>

            {/* Stack Items */}
            <div className="flex flex-col gap-3">
              {items.map((item) => {
                const isSelected = Number(item.id) === selectedRow;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedRow(Number(item.id))}
                    className={`w-full rounded-2xl p-4 border transition-all flex items-center justify-between text-left cursor-pointer shadow-sm ${
                      isSelected
                        ? "bg-[#111827] text-white border-[#111827] shadow-md"
                        : "bg-white text-[#1A1A1A] border-[#E6E2D8] hover:border-[#0A6660]/40"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Number with #F7F5F0 background ONLY as requested */}
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-semibold bg-[#F7F5F0] ${
                          isSelected ? "text-[#1A1A1A]" : "text-[#555555]"
                        }`}
                      >
                        {item.id}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold">
                        {item.title}
                      </span>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${
                        isSelected
                          ? "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]"
                          : item.badgeStyle
                      }`}
                    >
                      {item.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Description Box */}
            <div className="bg-white rounded-2xl p-5 border border-[#E6E2D8] shadow-sm text-xs text-[#555555] leading-relaxed">
              {currentItem.description}
            </div>

            {/* Inaction Warning Banner */}
            <div className="bg-[#111827] text-white rounded-2xl p-4 flex items-center gap-3 border border-white/10 shadow-md">
              <AlertTriangle className="w-4 h-4 text-[#36B3A8] flex-shrink-0" />
              <span className="text-xs font-medium text-white/90">
                Inaction never becomes an approval.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
