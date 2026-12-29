"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface RoleRow {
  role: string;
  need: string;
  links: { label: string; href: string }[];
}

const ROLE_ROWS: RoleRow[] = [
  {
    role: "Founder",
    need: "Understand your options for a prototype or first product.",
    links: [
      { label: "Software and integration", href: "#area-software" },
      { label: "Technology advisory", href: "#area-advisory" },
    ],
  },
  {
    role: "Technology lead",
    need: "Find help with architecture, integration or migration.",
    links: [
      { label: "Software and integration", href: "#area-software" },
      { label: "Cloud and infrastructure", href: "#area-cloud" },
    ],
  },
  {
    role: "Data or AI lead",
    need: "Look into model evaluation, data readiness or integration.",
    links: [
      { label: "Data and analytics", href: "#area-data" },
      { label: "AI and automation", href: "#area-ai" },
    ],
  },
  {
    role: "Security or procurement",
    need: "Identify authorized assessment or governance expertise.",
    links: [
      { label: "Cybersecurity", href: "#area-cybersecurity" },
      { label: "Technology advisory", href: "#area-advisory" },
    ],
  },
  {
    role: "Nontechnical buyer",
    need: "Turn a business problem into a type of expertise.",
    links: [
      { label: "Technology advisory", href: "#area-advisory" },
      { label: "AI and automation", href: "#area-ai" },
    ],
  },
];

export default function TechAiRoleMatcher() {
  return (
    <section className="w-full bg-[#F5F5F2] py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
            Not sure which area is yours?
          </h2>
          <p className="mt-[14px] max-w-[680px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
            Find the description closest to you.
          </p>
        </motion.div>

        <div className="mt-[36px] w-full">
          {/* Desktop Table Header */}
          <div className="hidden lg:grid lg:grid-cols-[260px_560px_1fr] pb-[18px]">
            <div className="pr-6 text-[15px] font-semibold leading-[26px] text-[#4B5763]">
              Your role
            </div>
            <div className="pr-6 text-[15px] font-semibold leading-[26px] text-[#4B5763]">
              What you may need
            </div>
            <div className="text-[15px] font-semibold leading-[26px] text-[#4B5763]">
              Good places to start
            </div>
          </div>

          {/* Rows */}
          <div>
            {ROLE_ROWS.map((row) => (
              <div
                key={row.role}
                className="border-t-[0.8px] border-[#C6CCC7] py-[18px] grid grid-cols-1 lg:grid-cols-[260px_560px_1fr] items-center gap-3 lg:gap-0"
              >
                <div className="lg:pr-6 text-[19px] font-bold leading-[26px] text-[#14202B]">
                  {row.role}
                </div>
                <div className="lg:pr-6 text-[17px] font-normal leading-[26px] text-[#14202B]">
                  {row.need}
                </div>
                <div className="flex flex-wrap items-center gap-[10px]">
                  {row.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="inline-flex items-center min-h-[40px] px-[16px] rounded-[20px] bg-white border-[0.8px] border-[#C6CCC7] text-[15.5px] font-semibold leading-[26px] text-[#14202B] transition-colors duration-200 hover:border-[#0B6E69] hover:text-[#085651]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
