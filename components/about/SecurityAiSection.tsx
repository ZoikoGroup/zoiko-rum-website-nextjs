"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Lock, 
  EyeOff, 
  Fingerprint, 
  History, 
  DatabaseZap, 
  Check, 
  X 
} from "lucide-react";

export default function SecurityAiSection() {
  return (
    <section className="relative w-full bg-white py-20 lg:py-24 border-y border-zinc-200 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
            <span className="text-emerald-800 text-sm font-semibold tracking-wide uppercase">
              Security, privacy and responsible AI
            </span>
          </div>
          <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight">
            Trust requires more than commercial controls.
          </h2>
        </div>

        {/* 2 Big Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1: Security and privacy */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-8 sm:p-10 border border-zinc-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 className="text-gray-900 text-2xl font-bold mb-3">
                Security and privacy
              </h3>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                Zoikorum is designed around these controls, with clear separation between operational records and public marketplace information.
              </p>

              {/* Grid of badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                <div className="p-4 rounded-xl bg-stone-50 border border-zinc-200 flex items-center gap-3">
                  <Lock className="w-4 h-4 text-teal-700 flex-shrink-0" />
                  <span className="text-gray-900 text-sm font-semibold">Role-based access</span>
                </div>
                <div className="p-4 rounded-xl bg-stone-50 border border-zinc-200 flex items-center gap-3">
                  <EyeOff className="w-4 h-4 text-teal-700 flex-shrink-0" />
                  <span className="text-gray-900 text-sm font-semibold">Data minimization</span>
                </div>
                <div className="p-4 rounded-xl bg-stone-50 border border-zinc-200 flex items-center gap-3">
                  <Fingerprint className="w-4 h-4 text-teal-700 flex-shrink-0" />
                  <span className="text-gray-900 text-sm font-semibold">Secure identity</span>
                </div>
                <div className="p-4 rounded-xl bg-stone-50 border border-zinc-200 flex items-center gap-3">
                  <History className="w-4 h-4 text-teal-700 flex-shrink-0" />
                  <span className="text-gray-900 text-sm font-semibold">Traceable admin actions</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 border border-zinc-200 flex items-center gap-3 mb-8">
                <DatabaseZap className="w-4 h-4 text-teal-700 flex-shrink-0" />
                <span className="text-gray-900 text-sm font-semibold">
                  Operational records separated from public marketplace data
                </span>
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-200 text-gray-500 text-xs sm:text-sm">
              Security and privacy claims reflect implemented controls and current legal obligations, not marketing aspiration.
            </div>
          </motion.div>

          {/* Card 2: Responsible AI */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-3xl p-8 sm:p-10 border border-zinc-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 className="text-gray-900 text-2xl font-bold mb-3">
                Responsible AI
              </h3>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                Where AI materially influences an outcome, transparency, evaluation, human oversight and auditability apply.
              </p>

              {/* Side-by-side sub panels */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* AI may assist with */}
                <div className="bg-[#F0FAF7] rounded-2xl p-5 border border-teal-200/70">
                  <div className="text-emerald-800 text-xs font-bold uppercase tracking-wider mb-4">
                    AI may assist with
                  </div>
                  <ul className="space-y-3">
                    {["Search", "Matching", "Summarization", "Drafting", "Risk signals"].map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-gray-900 text-sm font-medium">
                        <Check className="w-4 h-4 text-teal-700 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* AI is not the final authority for */}
                <div className="bg-[#FFF9F2] rounded-2xl p-5 border border-amber-200/70">
                  <div className="text-amber-900 text-xs font-bold uppercase tracking-wider mb-4">
                    AI is not authority for
                  </div>
                  <ul className="space-y-3">
                    {[
                      "Releasing funds",
                      "Resolving disputes",
                      "Approving contracts",
                      "Verifying credentials",
                      "Suspending professionals",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-gray-900 text-sm font-medium">
                        <X className="w-4 h-4 text-amber-700 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>

            <div className="pt-6 border-t border-zinc-200 mt-6 text-gray-500 text-xs sm:text-sm">
              Critical governance decisions remain reserved for human decision-makers.
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
