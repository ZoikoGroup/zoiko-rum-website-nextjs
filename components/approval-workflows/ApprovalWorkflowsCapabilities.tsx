"use client";

import React from "react";
import { Shield, FileText, GitCommit, Award, AlertTriangle, Key, File, Clock, Diamond, Triangle } from "lucide-react";

const capabilities = [
  {
    title: "Explicit authority",
    description: "Know which role or authority scope is required for every decision.",
    icon: <Key className="size-4 text-emerald-300" strokeWidth={1.8} />,
  },
  {
    title: "Context attached",
    description: "Approvers see the object, version, diff, trigger, and supporting evidence.",
    icon: <File className="size-4 text-emerald-300" strokeWidth={1.8} />,
  },
  {
    title: "Version-aware",
    description: "Approvals stay irrevocably bound to the exact document version decided.",
    icon: <Clock className="size-4 text-emerald-300" strokeWidth={1.8} />,
  },
  {
    title: "Decision evidence",
    description: "Decisions and material routing events create an immutable audit record.",
    icon: <Diamond className="size-4 text-emerald-300" strokeWidth={1.8} />,
  },
  {
    title: "Controlled exceptions",
    description: "Explicit exception authority and recorded reasons; no silent bypass.",
    icon: <Triangle className="size-4 text-emerald-300" strokeWidth={1.8} />,
  },
];

export default function ApprovalWorkflowsCapabilities() {
  return (
    <section className="w-full bg-[#111822] border-t border-b border-slate-800">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-slate-800/80 py-2">
          {capabilities.map((item, idx) => (
            <div
              key={idx}
              className="py-7 px-5 lg:px-6 flex items-start gap-4 transition-colors hover:bg-slate-800/20"
            >
              <div className="size-9 rounded-[10px] bg-gray-800/90 border border-slate-700/80 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                {item.icon}
              </div>
              <div className="flex flex-col">
                <h3 className="text-white text-base font-semibold   leading-6">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-xs font-normal   leading-5 mt-1.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
