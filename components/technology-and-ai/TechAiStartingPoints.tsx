"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const STARTING_PATHS = [
  {
    title: "I want to explore expertise",
    description: "Look through firms at your own pace.",
    cta: "Browse Firms",
    href: "/marketplace",
  },
  {
    title: "I know what I need",
    description: "Describe the work and review it before you submit.",
    cta: "Post a Requirement",
    href: "/marketplace/post-requirement",
  },
  {
    title: "I’m not sure yet",
    description:
      "Read the six topics and see which one sounds like your problem.",
    cta: "See the topics",
    href: "#six-areas",
  },
  {
    title: "I’ve searched before",
    description: "Return to your saved criteria after signing in.",
    cta: "Saved Searches",
    href: "/signin",
  },
];

export default function TechAiStartingPoints() {
  return (
    <section className="w-full bg-[#F5F5F2] pt-[72px] pb-[80px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-[28px] sm:text-[34px] font-bold leading-[40px] tracking-[-0.748px] text-[#14202B]"
        >
          Where are you starting from?
        </motion.h2>

        <div className="mt-[28px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
          {STARTING_PATHS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: "easeOut" }}
            >
              <Link
                href={item.href}
                className="group flex flex-col h-full bg-[#DCEBE8] rounded-[18px] p-[24px] transition-colors duration-200 hover:bg-[#D2E5E1]"
              >
                <h3 className="text-[20px] font-bold leading-[27px] tracking-[-0.2px] text-[#14202B]">
                  {item.title}
                </h3>

                <p className="mt-[7px] pb-[20px] text-[16px] font-normal leading-[24px] text-[#2F3E4A] flex-1">
                  {item.description}
                </p>

                <span className="inline-flex items-center gap-[9px] text-[16px] font-semibold leading-[24px] text-[#085651]">
                  <span>{item.cta}</span>
                  <Image
                    src="/images/technology-and-ai/arrow-right-teal.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="w-[14px] h-[14px] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
