import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function ForBuyersAndProfessionals() {
  const buyerPoints = [
    "See what each stage expects and which SOW version governs.",
    "Review inspectable evidence, not just a file count.",
    "Decide with explicit authority, against the right version.",
  ];

  const professionalPoints = [
    "Know the expectation before work starts.",
    "Submit evidence that stays traceable.",
    "Receive explicit decisions and next actions.",
  ];

  const avatars = [
    "/images/statement/31.png",
    "/images/statement/32.png",
    "/images/statement/33.png",
    "/images/statement/34.png",
  ];

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Tag & Main Heading */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              FOR BUYERS & PROFESSIONALS
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.1]">
            Clear stages,{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              on both sides.
            </span>
          </h1>
        </div>

        {/* 2-Column Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full mb-12">
          {/* Card 1: For buyers */}
          <div className="bg-white rounded-3xl overflow-hidden border border-[#E6E2D8] shadow-sm flex flex-col justify-between">
            <div>
              {/* Image Header */}
              <div className="relative aspect-[25/9] w-full bg-neutral-100">
                <Image
                  src="/images/milestone/9.png"
                  alt="For buyers"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content Body */}
              <div className="p-8 flex flex-col">
                <h3 className="text-xl font-semibold text-[#1A1A1A] mb-6">
                  For buyers
                </h3>

                <div className="flex flex-col gap-4">
                  {buyerPoints.map((point, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 pb-4 border-b border-[#F2EFE9] last:border-0 last:pb-0"
                    >
                      <Check className="w-4 h-4 text-[#0A6660] flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="px-8 pb-8 pt-2">
              <a
                href="#"
                className="inline-flex items-center justify-center bg-[#111827] hover:bg-[#1f2937] text-white text-xs font-medium px-6 py-3 rounded-xl transition-all shadow-sm"
              >
                Find Professionals
              </a>
            </div>
          </div>

          {/* Card 2: For professionals & firms */}
          <div className="bg-white rounded-3xl overflow-hidden border border-[#E6E2D8] shadow-sm flex flex-col justify-between">
            <div>
              {/* Image Header */}
              <div className="relative aspect-[25/9] w-full bg-neutral-100">
                <Image
                  src="/images/milestone/10.png"
                  alt="For professionals & firms"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content Body */}
              <div className="p-8 flex flex-col">
                <h3 className="text-xl font-semibold text-[#1A1A1A] mb-6">
                  For professionals &amp; firms
                </h3>

                <div className="flex flex-col gap-4">
                  {professionalPoints.map((point, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 pb-4 border-b border-[#F2EFE9] last:border-0 last:pb-0"
                    >
                      <Check className="w-4 h-4 text-[#0A6660] flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="px-8 pb-8 pt-2">
              <a
                href="#"
                className="inline-flex items-center justify-center bg-[#111827] hover:bg-[#1f2937] text-white text-xs font-medium px-6 py-3 rounded-xl transition-all shadow-sm"
              >
                Become a Professional
              </a>
            </div>
          </div>
        </div>

        {/* Footer Avatar Bar */}
        <div className="flex items-center gap-3">
          <div className="flex items-center -space-x-2">
            {avatars.map((avatar, idx) => (
              <div
                key={idx}
                className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-white bg-neutral-200"
              >
                <Image
                  src={avatar}
                  alt="User illustration"
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <span className="text-xs text-[#777777]">
            Buyers, professionals and firms · Illustrative photography
          </span>
        </div>
      </div>
    </section>
  );
}
