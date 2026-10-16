"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function RequesterApproverProfessional() {
  const [activeTab, setActiveTab] = useState<
    "requester" | "approver" | "professional"
  >("approver");

  const contentMap = {
    requester: {
      title: "For requesters",
      points: [
        "Submit decision requests connected to real SOW, contract, or milestone versions.",
        "Track routing progress and active approver states in real time.",
        "Receive explicit outcomes, returned notes, or escalation updates clearly.",
        "Never guess who holds the pen or when review is complete.",
      ],
    },
    approver: {
      title: "For approvers",
      points: [
        "A queue ordered by actionability and due state, not notification noise.",
        "A decision packet with version, changes, reason, evidence, authority and impact.",
        "Approve, reject, return, request context or delegate — only as permitted.",
        "Stale requests are blocked or superseded, so old approvals are never guessed at.",
      ],
    },
    professional: {
      title: "For professionals & firms",
      points: [
        "Know the exact expectations and governing version before work begins.",
        "Submit traceable evidence directly tied to milestone requirements.",
        "Receive transparent status updates on acceptance and decisions.",
        "Operate with clarity across every stage of the engagement.",
      ],
    },
  };

  const currentData = contentMap[activeTab];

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
                REQUESTER, APPROVER &amp; PROFESSIONAL
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              Fast for every side —{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                safe for each one.
              </span>
            </h1>
          </div>

          {/* Tab Switcher */}
          <div className="bg-[#EAE6DD]/70 p-1.5 rounded-2xl border border-[#E6E2D8] inline-flex items-center gap-1 self-start md:self-auto mb-2">
            <button
              onClick={() => setActiveTab("requester")}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                activeTab === "requester"
                  ? "bg-white text-[#1A1A1A] shadow-sm font-semibold"
                  : "text-[#6B7280] hover:text-[#1A1A1A]"
              }`}
            >
              Requester
            </button>
            <button
              onClick={() => setActiveTab("approver")}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                activeTab === "approver"
                  ? "bg-white text-[#1A1A1A] shadow-sm font-semibold"
                  : "text-[#6B7280] hover:text-[#1A1A1A]"
              }`}
            >
              Approver
            </button>
            <button
              onClick={() => setActiveTab("professional")}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                activeTab === "professional"
                  ? "bg-white text-[#1A1A1A] shadow-sm font-semibold"
                  : "text-[#6B7280] hover:text-[#1A1A1A]"
              }`}
            >
              Professional
            </button>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full">
          {/* Left Column: Image */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto min-h-[360px] bg-neutral-200 border border-[#E6E2D8] shadow-sm">
            <Image
              src="/images/app/14.png"
              alt="Requester, Approver & Professional"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Column: Content Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-12 border border-[#E6E2D8] shadow-sm flex flex-col justify-center">
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1A1A1A] mb-8">
              {currentData.title}
            </h3>

            <div className="flex flex-col gap-5">
              {currentData.points.map((point, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 pb-5 border-b border-[#F2EFE9] last:border-0 last:pb-0"
                >
                  <div className="w-5 h-5 rounded-full bg-[#EAF2F0] border border-[#C5DFDC] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#0A6660]" />
                  </div>
                  <span className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
