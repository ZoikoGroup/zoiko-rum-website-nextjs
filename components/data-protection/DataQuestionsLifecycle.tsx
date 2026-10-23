"use client";

import React, { useState } from "react";
import Image from "next/image";

interface StageQuestion {
  id: string;
  stageNumber: string;
  title: string;
  question: string;
  sourceBackedFields: string;
  unsupportedText: string;
  imageSrc: string;
  imageAlt: string;
}

const STAGES: StageQuestion[] = [
  {
    id: "collect",
    stageNumber: "01",
    title: "Collect",
    question: "What is being requested or received?",
    sourceBackedFields:
      "CATEGORY/CONTEXT, SOURCE, PURPOSE, VISIBILITY; REQUIRED/OPTIONAL ONLY IF THE SOURCE DEFINES IT.",
    unsupportedText:
      "IF THE SOURCE CAN'T SUPPORT IT UNSUPPORTED FIELDS ARE BLOCKED, OR SOURCE-UNAVAILABLE IS SHOWN.",
    imageSrc: "/images/data/3.png",
    imageAlt: "Team members reviewing data collection on digital tablet",
  },
  {
    id: "validate",
    stageNumber: "02",
    title: "Validate",
    question: "How is the data interpreted?",
    sourceBackedFields:
      "SCHEMA MATCH, TYPE ASSERTION, VALIDATION SOURCE, PARSING METADATA, ERROR BOUNDARY.",
    unsupportedText:
      "UNVERIFIED INPUTS ARE ISOLATED AND PREVENTED FROM ENTERING CANONICAL RECORDS.",
    imageSrc: "/images/data/3.png",
    imageAlt: "Engineers validating system schema and data consistency",
  },
  {
    id: "use",
    stageNumber: "03",
    title: "Use",
    question: "Why does this workflow need it?",
    sourceBackedFields:
      "WORKFLOW ID, PURPOSE BOUNDING, FUNCTIONAL SCOPE, SESSIONS, CONTEXT LIMITS.",
    unsupportedText:
      "OUT-OF-SCOPE USAGE ATTEMPTS ARE FLAGGED AND DENIED BY DOMAIN GOVERNANCE.",
    imageSrc: "/images/data/3.png",
    imageAlt: "Data workflow execution and usage in active workspace",
  },
  {
    id: "access",
    stageNumber: "04",
    title: "Access",
    question: "Who can see it?",
    sourceBackedFields:
      "ROLE-BASED POLICIES, AUTHENTICATION SCOPE, VISIBILITY TIERS, ACTOR IDS.",
    unsupportedText:
      "UNAUTHORIZED ROLES RECEIVE ZERO DATA EXPOSURE AT API BOUNDARIES.",
    imageSrc: "/images/data/3.png",
    imageAlt: "Security controls and access permissions interface review",
  },
  {
    id: "protect",
    stageNumber: "05",
    title: "Protect",
    question: "How is it protected and stored?",
    sourceBackedFields:
      "ENCRYPTION STATE, STORAGE TIER, TLS VERSION, ISOLATION LEVEL, KEYS.",
    unsupportedText:
      "UNENCRYPTED TRANSITS ARE REJECTED AND SECURE STORAGE TIER IS MANDATED.",
    imageSrc: "/images/data/3.png",
    imageAlt: "Data protection and encryption monitoring on workstation",
  },
  {
    id: "share",
    stageNumber: "06",
    title: "Share",
    question: "Is it sent outside the immediate domain?",
    sourceBackedFields:
      "RECIPIENT BOUNDARY, SHARING AGREEMENT, EXPORT REASON, DISCLOSURE SCOPE.",
    unsupportedText:
      "UNAPPROVED CROSS-DOMAIN TRANSFERS ARE RESTRICTED BY DOMAIN POLICIES.",
    imageSrc: "/images/data/3.png",
    imageAlt: "Cross-domain sharing and integration boundary review",
  },
  {
    id: "retain",
    stageNumber: "07",
    title: "Retain",
    question: "What happens after active use?",
    sourceBackedFields:
      "RETENTION WINDOW, LEGAL BASIS, STATUTORY PERIOD, ARCHIVE TIER.",
    unsupportedText:
      "EXPIRED RETENTION SCHEDULES AUTOMATICALLY TRIGGER PURGE PIPELINES.",
    imageSrc: "/images/data/3.png",
    imageAlt: "Archival policies and retention window configuration",
  },
  {
    id: "delete",
    stageNumber: "08",
    title: "Delete",
    question: "Can or should it be removed or transformed?",
    sourceBackedFields:
      "PURGE METHOD, ANONYMIZATION SCOPE, DELETION LOG STAMP, HASH REPLACEMENT.",
    unsupportedText:
      "INCOMPLETE PURGES ARE BLOCKED UNTIL HARD REMOVAL VERIFICATION COMPLETES.",
    imageSrc: "/images/data/3.png",
    imageAlt: "Data deletion and transformation verification process",
  },
  {
    id: "evidence",
    stageNumber: "09",
    title: "Evidence",
    question: "Can the handling be explained later?",
    sourceBackedFields:
      "AUDIT TRAIL, STAMPED LOGS, VERIFICATION REFS, SOURCE ATTRIBUTION.",
    unsupportedText:
      "UNTRACEABLE EVENTS ARE INVALIDATED IN COMPLIANCE REPORTS.",
    imageSrc: "/images/data/3.png",
    imageAlt: "Audit trail and evidence documentation review",
  },
] as const;

export default function DataQuestionsLifecycle() {
  const [activeStageId, setActiveStageId] = useState<string>("collect");

  const activeStage =
    STAGES.find((stage) => stage.id === activeStageId) || STAGES[0];

  return (
    <section
      id="lifecycle-processing-context"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              LIFECYCLE & PROCESSING CONTEXT
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
            Nine questions <span className="text-[#0E5A44]">data</span> <br />
            <span className="text-[#0E5A44]">should be able to answer.</span>
          </h2>
        </div>

        {/* Master-Detail Interactive Stage Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: 9 Stage Navigation Buttons */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {STAGES.map((stage) => {
              const isActive = stage.id === activeStageId;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className={`w-full text-left p-4 rounded-2xl transition-all cursor-pointer flex items-center gap-4 ${
                    isActive
                      ? "bg-white text-[#111827] border border-black/10 shadow-[0_4px_12px_#0000001A]"
                      : "bg-transparent text-[#6B7280] hover:text-[#111827] hover:bg-black/5"
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-mono font-bold shrink-0 ${
                      isActive
                        ? "bg-[#0E5A44] text-white"
                        : "bg-black/5 text-[#6B7280]"
                    }`}
                  >
                    {stage.stageNumber}
                  </span>

                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-bold truncate">
                      {stage.title}
                    </span>
                    <span className="text-xs font-mono text-[#6B7280] truncate">
                      {stage.question}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Stage Detail Display Card */}
          <div className="lg:col-span-8 bg-white rounded-[32px] border border-black/10 overflow-hidden shadow-[0_4px_12px_#0000001A] flex flex-col lg:flex-row">
            {/* Image Pane */}
            <div className="relative w-full lg:w-1/2 min-h-[300px] lg:min-h-[500px] bg-gray-100 shrink-0">
              <Image
                src={activeStage.imageSrc}
                alt={activeStage.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Stage Detail Pane */}
            <div className="w-full lg:w-1/2 p-6 sm:p-10 flex flex-col justify-center gap-6 bg-white">
              <div>
                <span className="text-xs font-mono font-bold tracking-widest text-[#0E5A44] uppercase mb-2 block">
                  STAGE {activeStage.stageNumber}
                </span>

                <h3 className="text-3xl font-bold text-[#111827] mb-3">
                  {activeStage.title}
                </h3>

                <p className="text-base font-semibold text-[#374151] leading-snug">
                  &ldquo;{activeStage.question}&rdquo;
                </p>
              </div>

              <div className="pt-6 border-t border-black/10 flex flex-col gap-4 font-mono text-[10.5px]">
                <div className="flex flex-col gap-1">
                  <span className="text-[#9CA3AF] uppercase font-bold">
                    SOURCE-BACKED FIELDS
                  </span>
                  <p className="text-[#374151] leading-relaxed">
                    {activeStage.sourceBackedFields}
                  </p>
                </div>

                <div className="flex flex-col gap-1 pt-2">
                  <p className="text-[#855B14] leading-relaxed">
                    {activeStage.unsupportedText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
