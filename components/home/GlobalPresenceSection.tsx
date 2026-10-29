"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Container, SweepLink } from "@/components/shared";

const regions = [
  { name: "Americas", count: "2,940 professionals" },
  { name: "Europe", count: "3,240 professionals" },
  { name: "Middle East", count: "890 professionals" },
  { name: "Africa", count: "460 professionals" },
  { name: "Asia-Pacific", count: "1,820 professionals" },
];

export default function GlobalPresenceSection() {
  const [activeRegion, setActiveRegion] = useState("Americas");

  return (
    <section className="relative overflow-hidden bg-[#EEEAE3] py-16 sm:py-20 lg:py-28 text-gray-900 border-b border-gray-200/70">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Visual: Container (1).png matching Figma 648x621 image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6 relative flex items-center justify-center"
        >
          <div className="relative aspect-[648/621] w-full max-w-[560px] rounded-3xl overflow-hidden shadow-xl border border-gray-200/80 bg-white">
            <Image
              src="/images/home/Container (1).png"
              alt="Global professional network map and verified locations"
              fill
              className="object-contain p-2"
              sizes="(max-width: 768px) 100vw, 560px"
            />
          </div>
        </motion.div>

        {/* Right Content */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <div className="inline-flex items-center gap-2.5 mb-3.5">
            <span className="w-5 h-0.5 bg-[#0B6E69] rounded-sm" />
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0B6E69]">
              Global professional services
            </span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl font-['Schibsted_Grotesk'] leading-[1.12]">
            Expertise can be global.<br />
            Eligibility must still be<br />
            precise.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed font-normal max-w-xl">
            Regulated services don’t travel freely across borders. Zoikorum shows where each professional is eligible to work before you engage.
          </p>

          {/* Region Tabs matching Figma */}
          <div className="mt-6 flex w-full gap-2 overflow-x-auto pb-2 scrollbar-none sm:flex-wrap">
            {regions.map((reg) => {
              const isActive = activeRegion === reg.name;
              return (
                <button
                  key={reg.name}
                  type="button"
                  onClick={() => setActiveRegion(reg.name)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#0A1A24] text-white shadow-md ring-1 ring-[#0A1A24]"
                      : "border border-gray-200 bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50"
                  }`}
                >
                  {reg.name}
                </button>
              );
            })}
          </div>

          {/* 3 Value Cards matching Figma */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
            <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-sm">
              <h3 className="text-sm font-bold text-gray-950 font-['Schibsted_Grotesk'] leading-snug">
                Jurisdiction-aware<br />profiles
              </h3>
              <p className="mt-2 text-xs text-gray-600 leading-relaxed">
                Location, service geography and eligibility where applicable.
              </p>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-sm">
              <h3 className="text-sm font-bold text-gray-950 font-['Schibsted_Grotesk'] leading-snug">
                Cross-border terms
              </h3>
              <p className="mt-2 text-xs text-gray-600 leading-relaxed">
                Contract, currency and data-handling constraints when they matter.
              </p>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-sm">
              <h3 className="text-sm font-bold text-gray-950 font-['Schibsted_Grotesk'] leading-snug">
                Language and time<br />zone
              </h3>
              <p className="mt-2 text-xs text-gray-600 leading-relaxed">
                Filter discovery by how and when you work.
              </p>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-8">
            <SweepLink
              href="/find-professionals"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:border-gray-900"
              fillClassName="bg-[#0B1520]"
              hoverTextClassName="group-hover/sweep:text-white"
            >
              <span>Explore Professionals by Location</span>
            </SweepLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
