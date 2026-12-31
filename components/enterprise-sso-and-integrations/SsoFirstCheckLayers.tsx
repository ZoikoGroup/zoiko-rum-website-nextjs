"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const ACCESS_CHECKS = [
  {
    eyebrow: "Sign-in",
    heading: "Who are you?",
    description: "Your identity system confirms the person. Nothing more.",
  },
  {
    eyebrow: "Role",
    heading: "What may you use?",
    description:
      "Access follows the role and organization set for that person. A group name alone shouldn’t grant it.",
  },
  {
    eyebrow: "Authority",
    heading: "What may you approve?",
    description: "Decision rights and delegation are handled separately.",
    link: { label: "Approvals & Authority", href: "/approvals-and-authority" },
  },
  {
    eyebrow: "Policy",
    heading: "Which rules apply?",
    description: "Purchasing rules and exceptions have their own owner.",
    link: { label: "Policy Controls", href: "/policy-engine" },
  },
];

export default function SsoFirstCheckLayers() {
  return (
    <section className="w-full bg-[#102029] py-[88px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#EDF4F2]">
            Signing in is only the first check
          </h2>
          <p className="mt-[14px] max-w-[680px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#B9C7C4]">
            If a person’s organization, role or entitlement is missing, the safe
            answer is no.
          </p>
        </motion.div>

        <div className="mt-[44px] bg-[#1B2D37] rounded-[22px] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {ACCESS_CHECKS.map((item, idx) => (
            <motion.div
              key={item.eyebrow}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeOut" }}
              className={`px-[28px] py-[30px] flex flex-col items-start min-h-[240px] lg:min-h-[260px] ${
                idx > 0
                  ? "border-t-[0.8px] lg:border-t-0 lg:border-l-[0.8px] border-white/[0.14]"
                  : ""
              } ${idx === 1 ? "sm:border-t-0 sm:border-l-[0.8px]" : ""} ${
                idx === 3 ? "sm:border-l-[0.8px]" : ""
              }`}
            >
              <p className="text-[16px] font-semibold leading-[24px] text-[#5FD6AE]">
                {item.eyebrow}
              </p>

              <h3 className="mt-[4px] text-[23px] font-bold leading-[30px] tracking-[-0.23px] text-[#EDF4F2]">
                {item.heading}
              </h3>

              <p className="mt-[10px] pb-[18px] text-[16.5px] font-normal leading-[26px] text-[#C6D4D1]">
                {item.description}
              </p>

              {item.link && (
                <div className="mt-auto">
                  <Link
                    href={item.link.href}
                    className="group inline-flex items-center gap-[8px] min-h-[32px] text-[16px] font-semibold leading-[24px] text-[#5FD6AE]"
                  >
                    <span>{item.link.label}</span>
                    <Image
                      src="/images/enterprise-sso-and-integrations/arrow-right-mint.svg"
                      alt=""
                      width={14}
                      height={14}
                      className="w-[14px] h-[14px] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
