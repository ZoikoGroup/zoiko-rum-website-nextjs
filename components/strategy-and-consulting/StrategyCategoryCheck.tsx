"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const CATEGORY_LINKS = [
  {
    title: "Systems, data or AI",
    description: "Technical architecture, implementation and data work",
    cta: "Technology & AI",
    href: "/technology-and-ai",
  },
  {
    title: "Accounts, tax or financial advice",
    description: "Accounting, finance-specific or regulated financial questions",
    cta: "Finance & Accounting",
    href: "/marketplace",
  },
  {
    title: "Legal advice or drafting",
    description: "Legal diligence, contracts and legal opinions",
    cta: "Legal",
    href: "/marketplace",
  },
  {
    title: "Campaigns or creative work",
    description: "Campaign execution and creative production",
    cta: "Marketing & Creative",
    href: "/marketplace",
  },
  {
    title: "Something else",
    description: "Work that doesn’t fit the categories above",
    cta: "Other Professional Services",
    href: "/marketplace",
  },
];

export default function StrategyCategoryCheck() {
  return (
    <section className="w-full bg-[#F5F5F2] py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-12 lg:gap-[80px] items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
              Is this the right category?
            </h2>
            <p className="mt-[14px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
              Some questions look like strategy but need a different specialist.
              Choose the category that fits your need.
            </p>
          </motion.div>

          {/* Right Column */}
          <ul className="w-full">
            {CATEGORY_LINKS.map((item, idx) => {
              const isLast = idx === CATEGORY_LINKS.length - 1;
              return (
                <li
                  key={item.title}
                  className={`border-t-[0.8px] border-[#C6CCC7] ${
                    isLast ? "border-b-[0.8px]" : ""
                  }`}
                >
                  <Link
                    href={item.href}
                    className="group py-[20px] flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-[28px]"
                  >
                    <div>
                      <h3 className="text-[19px] font-bold leading-[27px] text-[#14202B]">
                        {item.title}
                      </h3>
                      <p className="mt-[2px] text-[16.5px] font-normal leading-[25px] text-[#4B5763]">
                        {item.description}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-[9px] min-h-[44px] px-[18px] rounded-[22px] bg-white border-[0.8px] border-[#C6CCC7] text-[15.5px] font-semibold leading-[23.25px] text-[#14202B] shrink-0 self-start sm:self-center transition-colors duration-200 group-hover:border-[#0B6E69] group-hover:text-[#085651]">
                      <span>{item.cta}</span>
                      <Image
                        src="/images/strategy-and-consulting/arrow-right-dark.svg"
                        alt=""
                        width={14}
                        height={14}
                        className="w-[14px] h-[14px] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
