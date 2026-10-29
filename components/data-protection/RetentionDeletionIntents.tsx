"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface DeletionIntent {
  id: string;
  title: string;
  owner: string;
  whatHappens: string;
  whatItWontDo: string;
  buttonText: string;
  buttonHref: string;
}

const INTENTS: DeletionIntent[] = [
  {
    id: "profile-shows",
    title: "Change what my profile shows",
    owner: "PROFILE / VISIBILITY SETTINGS",
    whatHappens: "UPDATES THE PUBLIC PROJECTION OF YOUR PROFILE.",
    whatItWontDo: "DOESN'T DELETE THE UNDERLYING SOURCE RECORD.",
    buttonText: "Open profile settings",
    buttonHref: "/profile/settings",
  },
  {
    id: "export-file",
    title: "Delete an export file",
    owner: "DATA EXPORT MANAGER",
    whatHappens:
      "REMOVES THE GENERATED EXPORT PACKAGE FROM YOUR DOWNLOAD STASH.",
    whatItWontDo: "DOESN'T DELETE ACTIVE WORKSPACE RECORDS OR SOURCE DATA.",
    buttonText: "Open export manager",
    buttonHref: "/exports/manage",
  },
  {
    id: "close-account",
    title: "Close my account",
    owner: "ACCOUNT LIFECYCLE GOVERNANCE",
    whatHappens:
      "INITIATES ACCOUNT CLOSURE AND TERMINATES ACTIVE SESSION ACCESS.",
    whatItWontDo:
      "DOESN'T BYPASS STATUTORY RETENTION OR OPEN ENGAGEMENT OBLIGATIONS.",
    buttonText: "Account closure route",
    buttonHref: "/account/close",
  },
  {
    id: "source-record",
    title: "Delete a source record",
    owner: "AUTHORITATIVE DOMAIN OWNER",
    whatHappens: "TRIGGERS DELETION WITHIN THE DOMAIN THAT CREATED THE TRUTH.",
    whatItWontDo:
      "DOESN'T PURGE ENCRYPTION BACKUPS UNTIL THE RETENTION WINDOW EXPIRES.",
    buttonText: "Source domain rules",
    buttonHref: "/data/source-rules",
  },
  {
    id: "privacy-rights",
    title: "Make a privacy-rights request",
    owner: "PRIVACY CENTER & LEGAL WORKFLOW",
    whatHappens:
      "SUBMITS A FORMAL STATUTORY PRIVACY REQUEST FOR VERIFICATION AND PROCESSING.",
    whatItWontDo:
      "DOESN'T INSTANTLY PURGE ACTIVE CONTRACTUAL ENGAGEMENT RECORDS.",
    buttonText: "Privacy Center",
    buttonHref: "/privacy-center",
  },
] as const;

export default function RetentionDeletionIntents() {
  const [activeIntentId, setActiveIntentId] = useState<string>("profile-shows");

  const activeIntent =
    INTENTS.find((item) => item.id === activeIntentId) || INTENTS[0];

  return (
    <section
      id="retention-and-deletion"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                RETENTION & DELETION
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              &ldquo;Delete&rdquo; can mean <br />
              <span className="text-[#0E5A44]">different things.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Choose what you&apos;re trying to do — each intent routes to its
            authoritative owner.
          </p>
        </div>

        {/* Master-Detail Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Intent Buttons List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {INTENTS.map((intent) => {
              const isActive = intent.id === activeIntentId;

              return (
                <button
                  key={intent.id}
                  type="button"
                  onClick={() => setActiveIntentId(intent.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    isActive
                      ? "bg-white text-[#111827] border-2 border-[#0E5A44] shadow-md"
                      : "bg-white text-[#4B5563] border border-black/10 hover:border-black/30 shadow-2xs"
                  }`}
                >
                  <span className="text-xs sm:text-sm font-bold">
                    {intent.title}
                  </span>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isActive
                        ? "text-[#0E5A44] translate-x-0.5"
                        : "text-[#9CA3AF]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Detail Display Card & Conflate Box */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Detail Card */}
            <div className="bg-white rounded-[28px] border border-black/10 p-6 sm:p-8 shadow-[0_4px_12px_#0000001A] flex flex-col gap-6">
              <h3 className="text-xl sm:text-2xl font-bold text-[#111827]">
                {activeIntent.title}
              </h3>

              <div className="grid grid-cols-1 gap-5 font-mono text-xs">
                <div className="flex flex-col gap-1">
                  <span className="text-[#9CA3AF] uppercase text-[10px] font-bold">
                    OWNER
                  </span>
                  <span className="text-[#111827] font-bold">
                    {activeIntent.owner}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[#9CA3AF] uppercase text-[10px] font-bold">
                    WHAT HAPPENS
                  </span>
                  <span className="text-[#111827] font-bold">
                    {activeIntent.whatHappens}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[#9CA3AF] uppercase text-[10px] font-bold">
                    WHAT IT WON&apos;T DO
                  </span>
                  <span className="text-[#855B14] font-bold">
                    {activeIntent.whatItWontDo}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-black/10 flex items-center justify-start">
                <Link
                  href={activeIntent.buttonHref}
                  className="inline-flex items-center justify-center bg-[#111827] hover:bg-black text-white text-xs font-semibold px-6 py-3 rounded-xl transition-colors shadow-xs"
                >
                  {activeIntent.buttonText}
                </Link>
              </div>
            </div>

            {/* Dark Conflation Warning Card */}
            <div className="bg-[#0F151B] rounded-[24px] p-6 border border-white/10 shadow-lg text-white flex flex-col gap-3">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase">
                DO NOT CONFLATE
              </span>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                A product export is a permissioned package of product records
                for your current role and context. A privacy-rights request is a
                separate legal/privacy process whose scope, eligibility,
                verification and response are governed by the authoritative
                Privacy Center/Legal workflow. One does not automatically
                satisfy the other.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
