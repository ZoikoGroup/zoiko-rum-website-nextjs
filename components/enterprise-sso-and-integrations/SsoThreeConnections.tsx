"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface ConnectionRow {
  title: string;
  description: string;
  optionalNote?: string;
  dashed: boolean;
  steps: { title: string; subtitle: string }[];
}

const CONNECTIONS: ConnectionRow[] = [
  {
    title: "Signing in",
    description: "Checks who someone is.",
    dashed: false,
    steps: [
      {
        title: "Your identity provider",
        subtitle: "The system your people already sign in to",
      },
      {
        title: "Trust check",
        subtitle: "Confirms the sign-in is genuine and meant for ZoikoRum",
      },
      {
        title: "ZoikoRum",
        subtitle: "Matches the person to an account in your organization",
      },
    ],
  },
  {
    title: "Managing users",
    description: "Keeps accounts up to date as people join, move or leave.",
    optionalNote: "Optional, needs confirming",
    dashed: true,
    steps: [
      {
        title: "Your directory",
        subtitle: "The record of who works for you",
      },
      {
        title: "User updates",
        subtitle: "Adds, changes or disables accounts",
      },
      {
        title: "ZoikoRum",
        subtitle: "Applies the update to the matching account",
      },
    ],
  },
  {
    title: "Sharing business data",
    description: "Exchanges agreed procurement information.",
    optionalNote: "Optional, needs confirming",
    dashed: true,
    steps: [
      {
        title: "Your business systems",
        subtitle: "Where the original records live",
      },
      {
        title: "Approved exchange",
        subtitle: "Sends only the agreed fields, for an agreed purpose",
      },
      {
        title: "ZoikoRum",
        subtitle: "Shares or receives the agreed data",
      },
    ],
  },
];

export default function SsoThreeConnections() {
  return (
    <section
      id="connections"
      className="w-full bg-[#F5F5F2] py-[88px] scroll-mt-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
            Three connections, three separate jobs
          </h2>
          <p className="mt-[14px] max-w-[760px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
            Having one doesn’t mean you have the others. This is a concept to
            discuss, not a diagram of a live setup.
          </p>
        </motion.div>

        <div className="mt-[44px] w-full">
          {CONNECTIONS.map((row, idx) => (
            <motion.div
              key={row.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeOut" }}
              className="border-t-[0.8px] border-[#C6CCC7] py-[28px] grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-8 lg:gap-[40px] items-center"
            >
              {/* Left Summary */}
              <div>
                <h3 className="text-[23px] font-bold leading-[30px] tracking-[-0.23px] text-[#14202B]">
                  {row.title}
                </h3>
                <p className="mt-[4px] text-[17px] font-normal leading-[26px] text-[#4B5763]">
                  {row.description}
                </p>
                {row.optionalNote && (
                  <p className="mt-[10px] text-[15px] font-semibold leading-[22px] text-[#085651]">
                    {row.optionalNote}
                  </p>
                )}
              </div>

              {/* Right 3-Step Flow */}
              <div className="grid grid-cols-1 md:grid-cols-[1fr_44px_1fr_44px_1fr] items-stretch gap-3 md:gap-0">
                {row.steps.map((step, stepIdx) => (
                  <React.Fragment key={step.title + stepIdx}>
                    <div
                      className={`bg-white rounded-[18px] px-[22px] py-[20px] border-[1.6px] ${
                        row.dashed
                          ? "border-dashed border-[#7E918C]"
                          : "border-solid border-[#0B6E69]"
                      }`}
                    >
                      <p className="text-[18.5px] font-bold leading-[26px] text-[#14202B]">
                        {step.title}
                      </p>
                      <p className="mt-[4px] text-[16px] font-normal leading-[24px] text-[#4B5763]">
                        {step.subtitle}
                      </p>
                    </div>

                    {stepIdx < row.steps.length - 1 && (
                      <div className="flex items-center justify-center py-1 md:py-0">
                        <Image
                          src="/images/enterprise-sso-and-integrations/arrow-flow-teal.svg"
                          alt=""
                          width={20}
                          height={20}
                          className="w-[20px] h-[20px] rotate-90 md:rotate-0"
                        />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <div className="border-t-[0.8px] border-[#C6CCC7] pt-[22px] flex flex-wrap items-center gap-6 sm:gap-[36px]">
          <div className="flex items-center gap-[11px]">
            <span
              aria-hidden="true"
              className="w-[28px] h-[16px] rounded-[5px] border-[1.6px] border-solid border-[#0B6E69]"
            />
            <span className="text-[16px] font-normal leading-[24px] text-[#4B5763]">
              Solid outline: the basic sign-in idea
            </span>
          </div>

          <div className="flex items-center gap-[11px]">
            <span
              aria-hidden="true"
              className="w-[28px] h-[16px] rounded-[5px] border-[1.6px] border-dashed border-[#7E918C]"
            />
            <span className="text-[16px] font-normal leading-[24px] text-[#4B5763]">
              Dashed outline: optional, and needs confirming
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
