import React from "react";
import Image from "next/image";
import { ArrowRight, FileCheck, Check } from "lucide-react";

export default function ApprovalWorkflows() {
  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading, Subtitle and CTAs */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                APPROVAL WORKFLOWS · MULTI-LEVEL APPROVALS
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-left tracking-tight leading-[1.08] mb-8">
              Get every governed decision to the{" "}
              <span className="text-[#0A6660] block sm:inline">
                right authority.
              </span>
            </h1>

            {/* Sub-badge pill */}
            <div className="inline-flex items-center gap-2 self-start bg-[#EAF2F0] border border-[#C5DFDC] rounded-full px-3.5 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0A6660]"></span>
              <span className="font-mono text-[10px] text-[#0A6660] tracking-widest uppercase font-semibold">
                ROUTE GOVERNED DECISIONS TO AUTHORIZED APPROVERS.
              </span>
            </div>

            {/* Subheading Description */}
            <p className="text-[#555555] text-xs sm:text-sm leading-relaxed mb-8">
              Route professional-services decisions through explicit approval
              paths connected to policy, contracts, milestones, changes and
              supported payment states. Approvers get the context they need; the
              engagement keeps a clear record of who decided what, when, and
              under which authority.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-[#111827] hover:bg-[#1f2937] text-white text-xs font-medium px-6 py-3.5 rounded-xl transition-all shadow-sm"
              >
                Request Enterprise Demo
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center bg-white hover:bg-[#FAF8F5] text-[#1A1A1A] border border-[#E2DDD3] text-xs font-medium px-6 py-3.5 rounded-xl transition-all shadow-sm"
              >
                See Approval Workflow
              </a>
            </div>
          </div>

          {/* Right Column: Hero Graphic with Floating Approver Nodes & Decision Request Card */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden min-h-[620px] sm:min-h-[680px] bg-neutral-200 border border-[#E6E2D8] shadow-sm flex flex-col justify-between p-6 sm:p-8">
            {/* Background Image */}
            <Image
              src="/images/app/1.png"
              alt="Approval Workflows"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/10 z-0" />

            {/* Top Multi-node Workflow Visual overlay */}
            <div className="relative z-10 flex flex-col gap-4">
              {/* Approvers Node Hierarchy */}
              <div className="flex items-center justify-between max-w-lg mx-auto w-full pt-4 px-2">
                {/* Node 1: Procurement Lead */}
                <div className="flex flex-col items-center">
                  <div className="relative w-16 h-16 rounded-full border-2 border-[#0A6660] p-0.5 mb-2 bg-white shadow-md">
                    <div className="relative w-full h-full rounded-full overflow-hidden">
                      <Image
                        src="/images/app/2.png"
                        alt="Procurement Lead"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#0A6660] border-2 border-white flex items-center justify-center text-white">
                      <Check className="w-3 h-3" />
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-white drop-shadow-md">
                    Procurement Lead
                  </span>
                  <span className="font-mono text-[10px] text-white/80 drop-shadow">
                    Approved · 10:42
                  </span>
                </div>

                {/* Connecting Line 1 */}
                <div className="flex-1 h-[1px] bg-white/40 mx-2 -mt-6"></div>

                {/* Node 2: Budget Owner + Legal */}
                <div className="flex flex-col items-center">
                  <div className="flex items-center -space-x-3 mb-2">
                    <div className="relative w-12 h-12 rounded-full border-2 border-white overflow-hidden bg-neutral-300 shadow-md">
                      <Image
                        src="/images/app/3.png"
                        alt="Budget Owner"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="relative w-14 h-14 rounded-full border-2 border-white overflow-hidden bg-neutral-300 shadow-lg z-10">
                      <Image
                        src="/images/app/4.png"
                        alt="Legal"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-white drop-shadow-md">
                    Budget Owner + Legal
                  </span>
                  <span className="font-mono text-[10px] text-white/80 drop-shadow">
                    1 of 2 · In review
                  </span>
                </div>

                {/* Connecting Line 2 */}
                <div className="flex-1 h-[1px] bg-white/40 border-dashed border-t border-white/60 mx-2 -mt-6"></div>

                {/* Node 3: Execution readiness (Icon only - No image as requested) */}
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-[#111827]/80 border-2 border-white/30 backdrop-blur-md flex items-center justify-center mb-2 shadow-md">
                    <FileCheck className="w-6 h-6 text-[#6EE7B7]" />
                  </div>
                  <span className="text-xs font-semibold text-white drop-shadow-md">
                    Execution readiness
                  </span>
                  <span className="font-mono text-[10px] text-white/80 drop-shadow">
                    System state · upcoming
                  </span>
                </div>
              </div>

              {/* Status Bar Banner */}
              <div className="bg-[#111827]/90 backdrop-blur-md text-white rounded-2xl p-4 border border-white/10 flex items-center justify-between shadow-lg">
                <p className="text-xs font-medium text-white/90">
                  <span className="font-semibold text-white">
                    Stage 2 · Budget Owner + Legal
                  </span>{" "}
                  — Required · parallel · all required. Budget Owner approved;
                  Legal pending.
                </p>
                <span className="font-mono text-[10px] bg-white/15 px-2.5 py-1 rounded-md text-white font-medium flex-shrink-0 ml-3">
                  1 of 2
                </span>
              </div>
            </div>

            {/* Bottom Decision Request Card */}
            <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-white/60 flex flex-col gap-4 mt-6">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#F2EFE9] pb-3">
                <div>
                  <span className="font-mono text-[10px] text-[#777777] tracking-widest uppercase block">
                    DECISION REQUEST · CONTRACT APPROVAL
                  </span>
                  <h3 className="text-base font-semibold text-[#1A1A1A]">
                    External Finance Advisory
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-medium bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">
                  ILLUSTRATIVE
                </span>
              </div>

              {/* Object vs Why Required */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-[#F7F5F0] rounded-xl p-3 border border-[#E6E2D8]">
                  <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase block mb-1">
                    OBJECT
                  </span>
                  <span className="text-xs font-semibold text-[#1A1A1A]">
                    Contract v4 + SOW v2
                  </span>
                </div>
                <div className="bg-[#F7F5F0] rounded-xl p-3 border border-[#E6E2D8]">
                  <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase block mb-1">
                    WHY REQUIRED
                  </span>
                  <span className="text-xs font-medium text-[#333333]">
                    Policy Profile &ldquo;Regulated Advisory&rdquo; - commercial
                    threshold
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="flex flex-col gap-1.5">
                <div className="h-2 w-full bg-[#EAE6DD] rounded-full overflow-hidden flex">
                  <div className="h-full bg-[#0A6660] w-1/2"></div>
                  <div className="h-full bg-[#F59E0B] w-1/4"></div>
                </div>
                <span className="font-mono text-[10px] text-[#777777] text-right">
                  Stage 2 · 1 of 2 complete
                </span>
              </div>

              {/* Approver Status Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-[#F7F5F0] rounded-xl p-3 border border-[#E6E2D8] flex flex-col justify-between">
                  <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase block mb-1">
                    BUDGET OWNER
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#0A6660] bg-[#EAF2F0] px-2 py-0.5 rounded border border-[#C5DFDC] self-start">
                    APPROVED · 11:06
                  </span>
                </div>
                <div className="bg-[#F7F5F0] rounded-xl p-3 border border-[#E6E2D8] flex flex-col justify-between">
                  <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase block mb-1">
                    LEGAL
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#92400E] bg-[#FEF3C7] px-2 py-0.5 rounded border border-[#FDE68A] self-start">
                    PENDING · DUE OCT 2
                  </span>
                </div>
              </div>

              {/* Changed attributes badges */}
              <div className="flex items-center gap-2 flex-wrap text-xs pt-1">
                <span className="text-[#777777] text-[11px]">
                  Changed since prior version:
                </span>
                <span className="bg-[#F7F5F0] text-[#1A1A1A] border border-[#E6E2D8] px-2.5 py-1 rounded-lg text-[11px] font-medium">
                  Fee cap
                </span>
                <span className="bg-[#F7F5F0] text-[#1A1A1A] border border-[#E6E2D8] px-2.5 py-1 rounded-lg text-[11px] font-medium">
                  Liability clause
                </span>
                <span className="bg-[#F7F5F0] text-[#1A1A1A] border border-[#E6E2D8] px-2.5 py-1 rounded-lg text-[11px] font-medium">
                  Delivery date
                </span>
              </div>

              {/* Bottom Card Actions */}
              <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-[#F2EFE9]">
                <button className="bg-[#111827] hover:bg-[#1f2937] text-white text-xs font-medium px-4 py-2 rounded-xl transition-all">
                  Open decision packet
                </button>
                <button className="bg-white hover:bg-[#FAF8F5] text-[#1A1A1A] border border-[#E2DDD3] text-xs font-medium px-4 py-2 rounded-xl transition-all">
                  Compare changes
                </button>
                <button className="bg-white hover:bg-[#FAF8F5] text-[#1A1A1A] border border-[#E2DDD3] text-xs font-medium px-4 py-2 rounded-xl transition-all">
                  View approval history
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
