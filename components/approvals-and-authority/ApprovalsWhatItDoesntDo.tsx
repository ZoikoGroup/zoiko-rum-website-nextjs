"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const BOUNDARY_ITEMS = [
  {
    title: "Checking delivered work?",
    description: "Acceptance follows the criteria you agreed.",
    linkLabel: "Milestones & Deliverables",
    href: "/milestones-and-deliverables",
  },
  {
    title: "Asking about payment?",
    description: "Holds, releases and refunds have their own terms.",
    linkLabel: "Payment Protection",
    href: "/escrow-protection",
  },
  {
    title: "Setting company-wide rules?",
    description:
      "This page covers one engagement. Organization-wide rules and delegation have their own page.",
    linkLabel: "Enterprise Approvals & Authority",
    href: "/approval-workflows",
  },
];

export default function ApprovalsWhatItDoesntDo() {
  return (
    <section className="w-full bg-[#0B6E69] text-white py-[80px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-white">
            What an approval doesn’t do
          </h2>
          <p className="mt-[14px] max-w-[980px] text-[20px] sm:text-[24px] font-normal leading-[1.54] lg:leading-[37px] text-[#E3F6EF]">
            Approvals record authorized decisions. Contract changes, acceptance
            and payment follow their applicable terms and supported workflows.
          </p>
        </motion.div>

        <div className="mt-[44px] grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-[40px]">
          {BOUNDARY_ITEMS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: "easeOut" }}
              className="border-t-[0.8px] border-white/45 pt-[20px] flex flex-col items-start"
            >
              <h3 className="text-[21px] font-bold leading-[28px] tracking-[-0.21px] text-white">
                {item.title}
              </h3>

              <p className="mt-[5px] pb-[12px] text-[17px] font-normal leading-[27px] text-[#E3F6EF]">
                {item.description}
              </p>

              <div className="mt-auto pt-2">
                <Link
                  href={item.href}
                  className="group inline-flex items-center gap-[9px] min-h-[44px] text-[16.5px] font-semibold leading-[24.75px] text-white underline underline-offset-4"
                >
                  <span>{item.linkLabel}</span>
                  <Image
                    src="/images/approvals-and-authority/arrow-right-white.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="w-[14px] h-[14px] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
