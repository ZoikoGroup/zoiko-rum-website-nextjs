"use client";

import React from "react";
import { Key, FileText, Clock, Sparkles, AlertTriangle, File, Diamond, Triangle } from "lucide-react";

const capabilities = [
  {
    title: "Explicit authority",
    description: "Know which role or authority scope is required for every decision.",
    icon: <Key className="size-4 text-emerald-200" strokeWidth={1.8} />,
  },
  {
    title: "Context attached",
    description: "Approvers see the object, version, diff, trigger, and supporting evidence.",
    icon: <File className="size-4 text-emerald-200" strokeWidth={1.8} />,
  },
  {
    title: "Version-aware",
    description: "Approvals stay irrevocably bound to the exact document version decided.",
    icon: <Clock className="size-4 text-emerald-200" strokeWidth={1.8} />,
  },
  {
    title: "Decision evidence",
    description: "Decisions and material routing events create an immutable audit record.",
    icon: <Diamond className="size-4 text-emerald-200" strokeWidth={1.8} />,
  },
  {
    title: "Controlled exceptions",
    description: "Explicit exception authority and recorded reasons; no silent bypass.",
    icon: <Triangle className="size-4 text-emerald-200" strokeWidth={1.8} />,
  },
];

export default function ApprovalWorkflowsCapabilities() {
  return (
    <section className="w-full bg-neutral-900 border-t border-b border-slate-800">
      <div className="max-w-[1376px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-slate-800">
          {capabilities.map((item, idx) => (
            <div
              key={idx}
              className="px-6 pt-7 pb-8 lg:pb-12 flex justify-start items-start gap-3.5"
            >
              <div className="size-9 bg-gray-800 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-slate-700 flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div className="flex flex-col justify-start items-start gap-1.5">
                <div className="text-white text-base font-semibold font-['Geist'] leading-6">
                  {item.title}
                </div>
                <div className="text-gray-400 text-xs font-normal font-['Geist'] leading-5">
                  {item.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

