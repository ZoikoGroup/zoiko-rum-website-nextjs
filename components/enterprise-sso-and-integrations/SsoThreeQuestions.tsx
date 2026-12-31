"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const STARTER_QUESTIONS = [
  {
    eyebrow: "Enterprise sign-in",
    question: "How can employees use their company sign-in?",
    description:
      "A shared company sign-in can put access in one place, if the protocol and your setup are supported.",
    callout: "Signing in doesn’t give anyone authority to approve a purchase.",
    cta: "See the sign-in flow",
    href: "#connections",
  },
  {
    eyebrow: "User lifecycle",
    question: "What happens when people join, move or leave?",
    description:
      "Compare how you add, update and remove users with the integrations available to you.",
    callout: "Don’t assume access is removed instantly or automatically.",
    cta: "See lifecycle questions",
    href: "#lifecycle",
  },
  {
    eyebrow: "Business systems",
    question: "How could procurement data connect with our systems?",
    description:
      "Look at who owns the data, how fields match, and what you need to approve or export.",
    callout:
      "ERP, HR, CRM and procurement tools are examples, not a list of supported integrations.",
    cta: "See what to confirm",
    href: "#confirm-before-connect",
  },
];

export default function SsoThreeQuestions() {
  return (
    <section className="w-full bg-white py-[88px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
            Three questions to start with
          </h2>
          <p className="mt-[14px] max-w-[760px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
            Review common integration considerations, identity lifecycle
            questions and the information needed for a technical evaluation.
          </p>
        </motion.div>

        <div className="mt-[44px] grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-[48px]">
          {STARTER_QUESTIONS.map((item, idx) => (
            <motion.article
              key={item.eyebrow}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: "easeOut" }}
              className="border-t-[1.6px] border-[#0B6E69] pt-[22px] flex flex-col items-start"
            >
              <p className="text-[17px] font-semibold leading-[25px] tracking-[-0.17px] text-[#085651]">
                {item.eyebrow}
              </p>

              <h3 className="mt-[6px] mb-[12px] text-[24px] font-bold leading-[31px] tracking-[-0.24px] text-[#14202B]">
                {item.question}
              </h3>

              <p className="text-[17px] font-normal leading-[27px] text-[#4B5763]">
                {item.description}
              </p>

              <div className="mt-[18px] mb-[20px] bg-[#F5F5F2] rounded-[14px] px-[18px] py-[16px] w-full">
                <p className="text-[16.5px] font-medium leading-[25px] text-[#14202B]">
                  {item.callout}
                </p>
              </div>

              <div className="mt-auto pt-1">
                <Link
                  href={item.href}
                  className="group inline-flex items-center gap-[9px] min-h-[32px] text-[16.5px] font-semibold leading-[24.75px] text-[#085651]"
                >
                  <span>{item.cta}</span>
                  <Image
                    src="/images/enterprise-sso-and-integrations/arrow-right-teal.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="w-[14px] h-[14px] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
