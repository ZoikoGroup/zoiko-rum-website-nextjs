"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function MilestonesCtaBanner() {
  return (
    <section className="w-full bg-white pb-16 lg:pb-[104px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="bg-[#0B6E69] rounded-[26px] overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_440px] min-h-[341px]"
        >
          {/* Left Content */}
          <div className="px-7 py-10 sm:px-[52px] sm:py-[60px] flex flex-col justify-center items-start">
            <h2 className="max-w-[560px] text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-white">
              Ready to define your next engagement?
            </h2>

            <p className="mt-[16px] text-[19px] font-normal leading-[29px] text-[#DDEBE8]">
              Look for independent professionals, or ask for proposals against a
              clear brief.
            </p>

            <div className="mt-[30px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="/marketplace"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] bg-white border-[0.8px] border-transparent text-[#14202B] text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-[#F5F5F2]"
              >
                Find Professionals
              </Link>

              <Link
                href="/marketplace/post-requirement"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] border-[0.8px] border-white/40 text-white text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-white/10"
              >
                Request Proposals
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative w-full h-[260px] sm:h-[320px] lg:h-[341px]">
            <Image
              src="/images/milestones-and-deliverables/cta-document-review.webp"
              alt="Two people examining a document together"
              fill
              sizes="(max-width: 1024px) 100vw, 440px"
              className="object-cover object-center"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
