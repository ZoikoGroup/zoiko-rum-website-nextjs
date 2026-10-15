import React from "react";
import Image from "next/image";

export default function ApproveExactVersion() {
  const versionSteps = [
    {
      title: "Draft ready for review",
      description:
        "A decision request can be created that references the exact contract/SOW version.",
    },
    {
      title: "Approved version",
      description:
        "Decision evidence points to that version; Contracts controls execution readiness.",
    },
    {
      title: "Material edit after approval",
      description:
        "Contracts signals the change; configured reapproval rules can supersede the stale approval.",
    },
    {
      title: "Change order",
      description:
        "The new change object receives its own approval path when required.",
    },
    {
      title: "Signature",
      description:
        "Signature belongs to Contracts. Approval completion is not itself a signature.",
    },
    {
      title: "Executed agreement",
      description:
        "Historical approvals stay immutable; amendments create new governed decisions.",
    },
  ];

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
                CONTRACTS, SOWS &amp; CHANGE CONTROL
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              Approve the exact version —{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                and know when it changes.
              </span>
            </h1>
          </div>

          {/* Right Top Action Button */}
          <a
            href="#"
            className="inline-flex items-center justify-center bg-[#111827] hover:bg-[#1f2937] text-white text-xs font-medium px-6 py-3.5 rounded-xl transition-all shadow-sm self-start md:self-auto mb-2"
          >
            Explore Contracts
          </a>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
          {/* Left Column: Stacked Version Flow Cards */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {versionSteps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-[#E6E2D8] shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
              >
                {/* Left Title */}
                <div className="sm:col-span-5 text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                  {step.title}
                </div>

                {/* Right Description */}
                <div className="sm:col-span-7 text-xs text-[#555555] leading-relaxed">
                  {step.description}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Image with Floating Warning Box */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
              <Image
                src="/images/app/12.png"
                alt="Approve exact version"
                fill
                className="object-cover"
              />
            </div>

            {/* Warning Callout Box */}
            <div className="bg-[#FEF3C7] border border-[#FDE68A] rounded-2xl p-6 shadow-sm flex flex-col gap-2">
              <span className="font-mono text-[10px] text-[#92400E] tracking-widest uppercase font-semibold">
                EXAMPLE WARNING
              </span>
              <p className="text-xs text-[#78350F] leading-relaxed">
                Contract v5 was created after Legal&rsquo;s review of v4. The v4
                approval is preserved in history; v5 needs its own decision.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
