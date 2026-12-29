"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const PROCESS_STEPS = [
  {
    title: "Identify the outcome",
    description:
      "Write down the business problem and what should be different afterward.",
  },
  {
    title: "Explore the expertise",
    description: "Match the problem to a topic, then look at firms.",
  },
  {
    title: "Review the evidence",
    description:
      "Check experience, scope and what any verification covers.",
  },
  {
    title: "Choose your next step",
    description:
      "Contact, post a requirement, keep looking, or stop. It’s up to you.",
  },
];

export default function TechAiProcessSteps() {
  return (
    <section className="w-full bg-white py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[500px_1fr] gap-12 lg:gap-[96px] items-center">
          {/* Left Column: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative w-full max-w-[500px] h-[360px] sm:h-[440px] lg:h-[540px] rounded-[24px] overflow-hidden"
          >
            <Image
              src="/images/technology-and-ai/process-team-laptop.webp"
              alt="Three colleagues in a meeting around a laptop"
              fill
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-cover"
            />
          </motion.div>

          {/* Right Column: Steps */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col items-start"
          >
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
              From a problem to a next step
            </h2>

            <ol className="mt-[32px] w-full">
              {PROCESS_STEPS.map((step, idx) => {
                const isLast = idx === PROCESS_STEPS.length - 1;
                return (
                  <li
                    key={step.title}
                    className={`relative flex items-start gap-[22px] ${
                      isLast ? "" : "pb-[28px]"
                    }`}
                  >
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute left-[21px] top-[44px] bottom-0 w-[2px] bg-[#D9DDD8]"
                      />
                    )}

                    <span
                      aria-hidden="true"
                      className="relative z-10 w-[44px] h-[44px] rounded-[22px] bg-[#0B6E69] shrink-0"
                    />

                    <div className="pt-[6px]">
                      <h3 className="text-[22px] font-bold leading-[30px] tracking-[-0.22px] text-[#14202B]">
                        {step.title}
                      </h3>
                      <p className="mt-[4px] text-[17px] font-normal leading-[27px] text-[#4B5763]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
