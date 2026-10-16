"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  FileText,
  Activity,
  RefreshCw,
  Flag,
  Lock,
  AlertTriangle,
} from "lucide-react";

export default function WhereApprovalWorkflowsApplies() {
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      id: 0,
      title: "Scope / proposal",
      subtitle: "Where required",
      icon: FileText,
      tag: "SCOPE / PROPOSAL",
      quote:
        "“Is the proposed scope, baseline, and commercial alignment verified?”",
      downstream:
        "Establishes initial baseline constraints before contract creation.",
      image: "/images/app/11.png",
    },
    {
      id: 1,
      title: "Contract execution",
      subtitle: "Where required",
      icon: Activity,
      tag: "CONTRACT EXECUTION",
      quote: "“Is this exact contract/SOW version approved for signature?”",
      downstream:
        "May unlock execution readiness when all required conditions are satisfied.",
      image: "/images/app/11.png",
    },
    {
      id: 2,
      title: "Change order",
      subtitle: "Where required",
      icon: RefreshCw,
      tag: "CHANGE ORDER",
      quote: "“Are scope, timeline, and fee adjustments authorized?”",
      downstream:
        "Rebases the governing baseline and flags stale pending reviews.",
      image: "/images/app/11.png",
    },
    {
      id: 3,
      title: "Milestone acceptance",
      subtitle: "Where required",
      icon: Flag,
      tag: "MILESTONE ACCEPTANCE",
      quote: "“Is deliverable evidence inspected and accepted by authority?”",
      downstream:
        "Records milestone completion and notifies connected payment workflows.",
      image: "/images/app/11.png",
    },
    {
      id: 4,
      title: "Payment authority",
      subtitle: "Where required",
      icon: Lock,
      tag: "PAYMENT AUTHORITY",
      quote: "“Are commercial release conditions validated for disbursement?”",
      downstream:
        "Executes financial release in accordance with engagement rules.",
      image: "/images/app/11.png",
    },
    {
      id: 5,
      title: "Policy exception",
      subtitle: "Where required",
      icon: AlertTriangle,
      tag: "POLICY EXCEPTION",
      quote: "“Is a documented bypass authorized under explicit delegation?”",
      downstream:
        "Logs an immutable exception audit trail with elevated authority.",
      image: "/images/app/11.png",
    },
  ];

  const currentStep = steps[activeStep];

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
                WHERE APPROVAL WORKFLOWS APPLIES
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              Governed decisions,{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                where configured.
              </span>
            </h1>
          </div>

          {/* Right Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            Representative decision points across the engagement. Not every
            engagement requires every approval.
          </p>
        </div>

        {/* Timeline Stepper Nodes */}
        <div className="relative mb-12">
          {/* Horizontal Connecting Line */}
          <div className="absolute top-6 left-8 right-8 h-[1px] bg-[#E2DDD3] z-0 hidden md:block" />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 relative z-10">
            {steps.map((step) => {
              const IconComponent = step.icon;
              const isActive = activeStep === step.id;

              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className="flex flex-col items-center text-center group cursor-pointer focus:outline-none"
                >
                  {/* Icon Node Container */}
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 mb-3 border shadow-sm ${
                      isActive
                        ? "bg-[#0A6660] border-[#0A6660] text-white ring-4 ring-[#0A6660]/10 scale-105"
                        : "bg-white border-[#E6E2D8] text-[#555555] group-hover:border-[#0A6660] group-hover:text-[#0A6660]"
                    }`}
                  >
                    <IconComponent className="w-5 h-5 stroke-[1.75]" />
                  </div>

                  {/* Title */}
                  <span
                    className={`text-xs font-semibold leading-tight mb-1 transition-colors ${
                      isActive
                        ? "text-[#1A1A1A]"
                        : "text-[#555555] group-hover:text-[#1A1A1A]"
                    }`}
                  >
                    {step.title}
                  </span>

                  {/* Subtitle */}
                  <span className="text-[11px] text-[#777777]">
                    {step.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detail Display Card */}
        <div className="bg-white rounded-3xl overflow-hidden border border-[#E6E2D8] shadow-sm grid grid-cols-1 lg:grid-cols-12 w-full">
          {/* Left Column Image */}
          <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto min-h-[280px] bg-neutral-200">
            <Image
              src={currentStep.image}
              alt={currentStep.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Right Column Text Details */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center gap-6">
            {/* Tag */}
            <div className="flex items-center gap-3">
              <span className="w-5 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                {currentStep.tag}
              </span>
            </div>

            {/* Quote / Main Question */}
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#1A1A1A] tracking-tight leading-snug">
              {currentStep.quote}
            </h2>

            {/* Downstream Effect Explanation */}
            <div className="flex flex-col gap-1.5 pt-4 border-t border-[#F2EFE9]">
              <span className="font-mono text-[10px] text-[#777777] tracking-widest uppercase">
                DOWNSTREAM EFFECT
              </span>
              <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                {currentStep.downstream}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
