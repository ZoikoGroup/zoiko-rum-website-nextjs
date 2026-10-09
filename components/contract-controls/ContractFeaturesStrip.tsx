"use client";

import React from "react";
import { FileText, ShieldCheck, History, Link as LinkIcon, CircleCheck, Clock, Diamond } from "lucide-react";

const features = [
  {
    title: "Structured Scope",
    description: "Define work, deliverables, and acceptance context without ambiguity.",
    icon: FileText,
  },
  {
    title: "Explicit Authority",
    description: "Clear visibility on who can request, approve, sign, and accept.",
    icon: CircleCheck,
  },
  {
    title: "Version History",
    description: "Active versions and material change tracking are recorded permanently.",
    icon: Clock,
  },
  {
    title: "Connected Record",
    description: "Executed contracts stay permanently connected to delivery evidence.",
    icon: Diamond,
  },
];

export default function ContractFeaturesStrip() {
  return (
    <section className="w-full bg-white border-t border-b border-stone-300">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="py-6 sm:py-7 px-4 lg:px-6 flex items-start gap-4 first:pl-0 last:pr-0"
              >
                <div className="size-10 rounded-[10px] bg-slate-200 outline outline-1 outline-offset-[-1px] outline-slate-300 flex items-center justify-center text-teal-800 flex-shrink-0">
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </div>
                <div>
                  <h3 className="text-gray-900 text-base font-bold leading-6 mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm font-normal leading-5">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
