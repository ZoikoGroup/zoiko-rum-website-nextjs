"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ProfessionalTiersWorkspace() {
  return (
    <section className="w-full bg-white border-y border-[#E1E3DD] text-[#10212B] px-6 sm:px-10 lg:px-20 py-20 md:py-28">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5 mb-3.5">
          <span className="w-5 h-[2px] bg-[#0B6657]" />
          <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
            Your current tier
          </span>
        </div>

        {/* Heading & Subtitle */}
        <div className="mb-10 max-w-[820px]">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.09] tracking-tight text-[#10212B] mb-3.5">
            Why you have this tier, and what you can do next.
          </h2>
          <p className="text-[#56636B] text-base md:text-[18px] leading-[1.5] max-w-[640px]">
            Every criterion shows its state, source and date. Nothing is hidden
            behind a number.
          </p>
        </div>

        {/* Outer Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-[#F7F8F5] rounded-[22px] border border-[#E1E3DD] p-8 md:p-12 lg:p-14 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Sign In Info */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <h3 className="text-2xl sm:text-[26px] font-bold text-[#10212B] leading-[1.2] mb-3">
                Sign in to see your tier.
              </h3>
              <p className="text-[#56636B] text-base leading-[1.6] mb-8 max-w-[480px]">
                Your workspace shows your current status, each criterion behind it,
                recent changes and what buyers can see. Nothing personal is shown
                until you sign in.
              </p>
              <Link
                href="https://app.zoikorum.com/login"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#10212B] text-white font-semibold text-[15px] leading-none transition-all duration-200 hover:bg-[#1C3240] hover:shadow-md active:scale-[0.98]"
              >
                Sign In
              </Link>
            </div>

            {/* Right Column: Visual Card */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[536px] rounded-[16px] overflow-hidden border border-[#E1E3DD] shadow-md bg-white">
                <Image
                  src="/images/professional-tiers/workspace-tier-card.png"
                  alt="Workspace tier criteria and status preview"
                  width={1072}
                  height={506}
                  className="w-full h-auto object-cover rounded-[16px]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
