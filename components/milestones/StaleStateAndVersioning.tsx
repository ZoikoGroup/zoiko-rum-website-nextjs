import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function StaleStateAndVersioning() {
  const scenarios = [
    { id: "01", title: "Changed before work begins", active: false },
    { id: "02", title: "Changed while in progress", active: false },
    { id: "03", title: "Changed while submitted for review", active: true },
    { id: "04", title: "Accepted milestone later amended", active: false },
    { id: "05", title: "SOW version superseded", active: false },
  ];

  const compareGroups = [
    { label: "Objective", active: true },
    { label: "Deliverables", active: false },
    { label: "Evidence expectations", active: false },
    { label: "Timing", active: false },
    { label: "Responsibilities", active: false },
    { label: "Acceptance context", active: false },
    { label: "Commercial references", active: false },
  ];

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              CHANGE, REBASE & VERSIONING
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.1]">
            Stale state is shown,{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              never hidden.
            </span>
          </h1>
        </div>

        {/* Main Workspace Section: Left Interactive Scenarios, Right Visual Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Left Column: Scenario List */}
          <div className="lg:col-span-5 flex flex-col gap-3 justify-center">
            {scenarios.map((scenario) => (
              <div
                key={scenario.id}
                className={`flex items-center justify-between p-4 rounded-2xl transition-all duration-150 ${
                  scenario.active
                    ? "bg-white border border-[#E6E2D8] shadow-sm"
                    : "bg-[#FFFFFF] border border-transparent hover:border-[#E6E2D8]"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-semibold ${
                      scenario.active
                        ? "bg-[#0A6660] text-white"
                        : "bg-[#EAE6DD] text-[#777777]"
                    }`}
                  >
                    {scenario.id}
                  </div>
                  <span
                    className={`text-xs sm:text-sm font-semibold ${
                      scenario.active ? "text-[#1A1A1A]" : "text-[#555555]"
                    }`}
                  >
                    {scenario.title}
                  </span>
                </div>
                {scenario.active && (
                  <ArrowRight className="w-4 h-4 text-[#0A6660]" />
                )}
              </div>
            ))}
          </div>

          {/* Right Column: Hero Image Container with Overlay Card */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto min-h-[380px] bg-neutral-200 border border-[#E6E2D8] shadow-sm flex flex-col justify-end p-6 sm:p-8">
            <Image
              src="/images/milestone/7.png"
              alt="Changed while submitted for review"
              fill
              className="object-cover"
            />

            {/* Floating Info Overlay Card */}
            <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/40 max-w-xl">
              <span className="font-mono text-[10px] text-[#777777] tracking-widest uppercase block mb-2">
                SCENARIO 03
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-[#1A1A1A] mb-2">
                Changed while submitted for review
              </h3>
              <p className="text-xs text-[#555555] leading-relaxed">
                The review context is marked stale and acceptance against the
                obsolete target is disabled until the authoritative workflow
                resolves the change.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Compare Groups Bar */}
        <div className="pt-8 border-t border-[#EAE6DD] flex flex-col gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="font-mono text-[10px] text-[#777777] tracking-widest uppercase">
              COMPARE GROUPS
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              {compareGroups.map((group, idx) => (
                <span
                  key={idx}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    group.active
                      ? "bg-white text-[#1A1A1A] border-[#E6E2D8] shadow-sm"
                      : "bg-[#FFFFFF] text-[#555555] border-[#E6E2D8]"
                  }`}
                >
                  {group.label}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Descriptive Caption */}
          <p className="text-[11px] text-[#777777] leading-relaxed">
            Added / Changed / Removed are labelled in text. A compare view is
            informative — it never approves the change itself.
          </p>
        </div>
      </div>
    </section>
  );
}
