import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function PaymentRelationship() {
  const rows = [
    {
      left: "Submitted",
      right: "Funded / released",
      description: "Submission never means funded or released.",
    },
    {
      left: "Accepted",
      right: "Release",
      description:
        "Acceptance may be one input where configured; it is not the release itself.",
    },
    {
      left: "Changes requested",
      right: "Financial hold",
      description:
        "No automatic hold unless the authoritative payment workflow does so.",
    },
    {
      left: "Blocked / disputed",
      right: "Payment outcome",
      description:
        "Source-linked hold/dispute context — never an invented outcome.",
    },
    {
      left: "Cancelled",
      right: "Refund",
      description: "No refund is inferred; route to Refund & Cancellation.",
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
                PAYMENT RELATIONSHIP
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-4xl leading-[1.1]">
              Connected,{" "}
              <span className="text-[#0A6660] font-semibold">
                never conflated.
              </span>
            </h1>
          </div>

          {/* Right Top Action Link */}
          <a
            href="#"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1A1A1A] hover:text-[#0A6660] transition-colors self-start md:self-auto mb-2"
          >
            Explore Payment Protection
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
          {/* Left Column: Comparison Table Rows */}
          <div className="lg:col-span-7 flex flex-col border-t border-[#E6E2D8]">
            {rows.map((row, index) => (
              <div
                key={index}
                className="py-6 border-b border-[#E6E2D8] grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
              >
                {/* Left Condition */}
                <div className="sm:col-span-3 text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                  {row.left}
                </div>

                {/* Not Equal Symbol */}
                <div className="sm:col-span-1 text-xs font-semibold text-[#B45309] flex items-center justify-start sm:justify-center">
                  ≠
                </div>

                {/* Right Condition */}
                <div className="sm:col-span-3 text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                  {row.right}
                </div>

                {/* Description Text */}
                <div className="sm:col-span-5 text-xs text-[#555555] leading-relaxed">
                  {row.description}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Image with Overlapping Floating Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-[1/1] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
              <Image
                src="/images/milestone/8.png"
                alt="Payment relationship context"
                fill
                className="object-cover"
              />

              {/* Floating Card at Bottom Left */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/40 z-10">
                <span className="font-mono text-[10px] text-[#0A6660] tracking-widest uppercase block mb-3">
                  REQUIRED COPY
                </span>
                <p className="text-xs text-[#333333] leading-relaxed">
                  Milestone acceptance and payment status are separate. Where
                  supported, payment workflows can use milestone and approval
                  state as inputs. The current financial state is shown in the
                  authoritative payment record.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
