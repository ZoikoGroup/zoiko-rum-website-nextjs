"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, UserCheck, Lock, Award, CircleCheck, DollarSign, File } from "lucide-react";

const protectionFeatures = [
  {
    title: "Scope Protection",
    description:
      "Material change requests automatically spawn clean amendments rather than sliding into unpaid scope creep.",
    icon: Shield,
  },
  {
    title: "Named Approvers",
    description:
      "Know exactly which stakeholder has authority to sign off on your deliverables and release escrow milestones.",
    icon: CircleCheck,
  },
  {
    title: "Payment Alignment",
    description:
      "Link contract milestones directly with secured Payment Protection funds before commencing delivery.",
    icon: DollarSign,
  },
  {
    title: "Verified Portfolio",
    description:
      "Completed, governed contracts build your verifiable delivery track record within the ZoikoRum network.",
    icon: File,
  },
];

export default function ContractIndependentFirms() {
  return (
    <section className="w-full bg-[#F5F5F4] py-20 lg:py-24 text-gray-900">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Image of Professional reviewing agreements */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative w-full h-[400px] sm:h-[480px] rounded-3xl overflow-hidden shadow-[0px_30px_60px_-20px_rgba(15,21,27,0.18)] outline outline-1 outline-offset-[-1px] outline-stone-300 bg-stone-200">
              <Image
                src="/images/contract-controls/image (7).png"
                alt="Independent professional reviewing governed contracts at desk"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Right Column: Narrative + 2x2 Feature Grid + Button */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Top Tag */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-0.5 bg-teal-800 rounded-full" />
              <span className="text-teal-800 text-xs font-semibold font-mono uppercase tracking-wider">
                FOR INDEPENDENT PROFESSIONALS &amp; FIRMS
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-gray-900 text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] mb-5">
              Commit with confidence.<br />
              <span className="text-teal-800 font-serif font-normal italic">
                Protect your delivery.
              </span>
            </h2>

            {/* Subtitle */}
            <p className="text-gray-600 text-base font-normal leading-7 mb-8 max-w-[620px]">
              Never second-guess what was agreed. Clearly structured deliverables,
              acceptance owners, and milestone funding ensure you get paid
              without scope disputes.
            </p>

            {/* 2x2 Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
              {protectionFeatures.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-start"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="size-6 rounded-md bg-stone-100 flex items-center justify-center text-teal-800">
                        <Icon className="w-3.5 h-3.5 stroke-[2]" />
                      </div>
                      <h3 className="text-gray-900 text-base font-bold leading-6">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 text-sm font-normal leading-5">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <Link
              href="/become-a-professional"
              className="px-5 py-3 bg-teal-800 hover:bg-teal-900 text-white text-sm font-semibold rounded-[10px] transition-colors shadow-sm"
            >
              Join as a Verified Professional
            </Link>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
