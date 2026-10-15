import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function ResponsibilitiesDependencies() {
  const buyerResponsibilities = [
    "Provide access",
    "Provide approved inputs",
    "Make designated decisions",
    "Supply permitted data",
  ];

  const professionalResponsibilities = [
    "Perform the defined work",
    "Submit agreed deliverables",
    "Surface blockers",
    "Protect permitted information",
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
                RESPONSIBILITIES, DEPENDENCIES & ASSUMPTIONS
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.1]">
              Mutual obligations,{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                visible on both sides.
              </span>
            </h1>
          </div>

          {/* Subtitle / Disclaimer */}
          <p className="text-[#555555] text-sm max-w-xs leading-relaxed md:text-right">
            Generic demo examples — actual obligations are user/template
            authored.
          </p>
        </div>

        {/* Row 1: Two Large Cards (Buyer vs Professional Responsibilities) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 w-full">
          {/* Buyer Responsibilities Card */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#E6E2D8] flex flex-col">
            <div className="relative aspect-[25/9] w-full bg-neutral-200 overflow-hidden">
              <Image
                src="/images/statement/20.png"
                alt="Buyer responsibilities"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-xl font-semibold text-[#1A1A1A] mb-6">
                Buyer responsibilities
              </h3>
              <div className="flex flex-col gap-4">
                {buyerResponsibilities.map((item, index) => (
                  <div key={index} className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-[#0A6660] flex-shrink-0" />
                      <span className="text-sm font-medium text-[#1A1A1A]">
                        {item}
                      </span>
                    </div>
                    {index < buyerResponsibilities.length - 1 && (
                      <div className="w-full h-[1px] bg-[#F2EFE9]"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Professional Responsibilities Card */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#E6E2D8] flex flex-col">
            <div className="relative aspect-[25/9] w-full bg-neutral-200 overflow-hidden">
              <Image
                src="/images/statement/21.png"
                alt="Professional responsibilities"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-xl font-semibold text-[#1A1A1A] mb-6">
                Professional responsibilities
              </h3>
              <div className="flex flex-col gap-4">
                {professionalResponsibilities.map((item, index) => (
                  <div key={index} className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-[#0A6660] flex-shrink-0" />
                      <span className="text-sm font-medium text-[#1A1A1A]">
                        {item}
                      </span>
                    </div>
                    {index < professionalResponsibilities.length - 1 && (
                      <div className="w-full h-[1px] bg-[#F2EFE9]"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Three Cards (Dependencies, Assumptions, Out of Scope) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {/* Dependencies Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6E2D8] flex flex-col justify-between">
            <div>
              <h3 className="text-base font-semibold text-[#1A1A1A] mb-3">
                Dependencies
              </h3>
              <p className="text-[#555555] text-xs leading-relaxed mb-6">
                Third-party access, stakeholder availability, approved
                systems/data, prerequisite decisions.
              </p>
            </div>
            <div>
              <div className="w-full h-[1px] bg-[#F2EFE9] mb-4"></div>
              <p className="text-[#777777] text-[11px] leading-relaxed">
                A material dependency change can require a new version.
              </p>
            </div>
          </div>

          {/* Assumptions Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6E2D8] flex flex-col justify-between">
            <div>
              <h3 className="text-base font-semibold text-[#1A1A1A] mb-3">
                Assumptions
              </h3>
              <p className="text-[#555555] text-xs leading-relaxed mb-6">
                Scope, environment, volume and timing assumptions.
              </p>
            </div>
            <div>
              <div className="w-full h-[1px] bg-[#F2EFE9] mb-4"></div>
              <p className="text-[#777777] text-[11px] leading-relaxed">
                AI may flag missing categories but never invents facts.
              </p>
            </div>
          </div>

          {/* Out of Scope Card */}
          <div className="bg-[#F4EAD7] rounded-2xl p-6 shadow-sm border border-[#E2DDD3] flex flex-col justify-between">
            <div>
              <h3 className="text-base font-semibold text-[#1A1A1A] mb-3">
                Out of scope
              </h3>
              <p className="text-[#555555] text-xs leading-relaxed mb-6">
                Explicit exclusions where the template permits.
              </p>
            </div>
            <div>
              <div className="w-full h-[1px] bg-[#E2DDD3] mb-4"></div>
              <p className="text-[#777777] text-[11px] leading-relaxed">
                Nothing omitted is automatically excluded legally.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
