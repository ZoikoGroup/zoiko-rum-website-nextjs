import React from "react";
import Image from "next/image";

interface DimensionTab {
  id: string;
  label: string;
  active?: boolean;
}

const DIMENSION_TABS: DimensionTab[] = [
  { id: "01", label: "Identity", active: true },
  { id: "02", label: "Credentials" },
  { id: "03", label: "Standing & eligibility" },
  { id: "04", label: "Firm / entity" },
] as const;

export default function Meaning() {
  return (
    <section
      id="meaning"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                WHAT PROFESSIONAL VERIFICATION MEANS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Verification is useful{" "}
              <span className="text-[#0E5A44]">when it stays specific.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-md leading-relaxed">
            Identity, credentials, professional standing, service eligibility
            and firm/entity information are shown separately — so you can see
            what a current state establishes and what remains outside its scope.
          </p>
        </div>

        {/* Interactive Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Vertical Tabs List */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {DIMENSION_TABS.map((tab) => (
              <div
                key={tab.id}
                className={`flex items-center justify-between p-4 rounded-2xl transition-all cursor-pointer ${
                  tab.active
                    ? "bg-white shadow-md border border-black/10"
                    : "bg-transparent hover:bg-black/5 text-[#4B5563]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${
                      tab.active
                        ? "bg-[#0E5A44] text-white"
                        : "bg-[#E5E0D8] text-[#6B7280]"
                    }`}
                  >
                    {tab.id}
                  </span>
                  <span className="text-sm font-bold text-[#111827]">
                    {tab.label}
                  </span>
                </div>
                {tab.active && (
                  <span className="text-xs text-[#0E5A44] font-bold">→</span>
                )}
              </div>
            ))}
          </div>

          {/* Dimension Details Card with Edge-to-Edge Image */}
          <div className="lg:col-span-8 bg-white rounded-[32px] border border-black/10 shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
            {/* Image Column - Zero Padding */}
            <div className="md:col-span-6 relative min-h-[300px] md:min-h-[420px]">
              <Image
                src="/images/prof/2.png"
                alt="Team members reviewing documentation"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Content Details Column */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-3 h-[1.5px] bg-[#0E5A44]" />
                  <span className="text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase font-mono">
                    IDENTITY
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#111827] leading-snug mb-4">
                  Confirming identity is one trust dimension — not every trust
                  question.
                </h3>

                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed mb-6 font-normal">
                  Where supported, an identity state shows that the applicable
                  identity verification process is current for the subject.
                </p>
              </div>

              {/* Scope Box Pair */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-black/10">
                <div className="bg-[#E1EDE8] p-3.5 rounded-xl border border-black/5">
                  <span className="text-[9px] font-mono font-bold text-[#0E5A44] uppercase tracking-wider block mb-1">
                    MEANS
                  </span>
                  <p className="text-[10px] font-mono text-[#111827] leading-tight">
                    THE IDENTITY PROCESS IS CURRENT FOR THIS SUBJECT AND MARKET.
                  </p>
                </div>

                <div className="bg-[#F5ECE0] p-3.5 rounded-xl border border-black/5">
                  <span className="text-[9px] font-mono font-bold text-[#855B14] uppercase tracking-wider block mb-1">
                    DOES NOT MEAN
                  </span>
                  <p className="text-[10px] font-mono text-[#374151] leading-tight">
                    QUALIFICATIONS, STANDING, ELIGIBILITY, EXPERIENCE QUALITY OR
                    FUTURE CONDUCT.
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
