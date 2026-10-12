"use client";

import React from "react";
import Image from "next/image";

export default function CollaborationAuthority() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#63D6A6]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#63D6A6] uppercase">
              Evaluation, collaboration & authority
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-white mb-4">
            Collaboration is broad. Decision authority stays explicit.
          </h2>

          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            Reviewers contribute context without gaining contract, budget,
            acceptance or payment authority. Formal decisions run in Approval
            Workflows.
          </p>
        </div>

        {/* Image Container */}
        <div className="relative w-full rounded-3xl overflow-hidden">
          <Image
            src="/images/government/4.png"
            alt="Collaboration and decision authority workflow illustration showing structured approval workflows and review chats"
            width={1400}
            height={900}
            className="w-full h-auto object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
