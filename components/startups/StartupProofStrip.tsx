"use client";

import React from "react";
import Image from "next/image";

interface ProofItem {
  icon: string;
  title: string;
  desc: string;
}

const PROOF_ITEMS: ProofItem[] = [
  {
    icon: "/images/startups/proof-credible-expertise.svg",
    title: "Credible expertise",
    desc: "See explicit professional capabilities and verification facts.",
  },
  {
    icon: "/images/startups/proof-clear-engagements.svg",
    title: "Clear engagements",
    desc: "Keep proposal, scope, contract and milestones connected.",
  },
  {
    icon: "/images/startups/proof-payment-workflows.svg",
    title: "Supported payment workflows",
    desc: "Understand funding, release and payment state where available.",
  },
  {
    icon: "/images/startups/proof-connected-records.svg",
    title: "Connected records",
    desc: "Retain key versions, decisions and payment events with the engagement.",
  },
];

export default function StartupProofStrip() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#10212B] px-6 sm:px-10 lg:px-20 py-12">
      <div className="max-w-[1136px] w-full mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROOF_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="group flex flex-col p-6 rounded-2xl bg-white border border-gray-200/90 hover:border-[#0B6657]/40 transition-all duration-300 shadow-xs hover:shadow-md"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0B6657]/10 flex items-center justify-center mb-5 group-hover:bg-[#0B6657]/15 transition-colors">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={22}
                  height={22}
                  className="w-5 h-5 text-[#0B6657]"
                />
              </div>
              <h3 className="text-base font-bold text-[#10212B] mb-2 leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-[#56636B] leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
