"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe2, BadgeDollarSign } from "lucide-react";

export default function GlobalAndBusinessSection() {
  return (
    <section className="relative w-full bg-[#F5F5F4] py-20 lg:py-24 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Left Card: Global by design (Dark Card) */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#0E1726] text-white rounded-3xl p-8 sm:p-10 border border-white/10 shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-5 h-0.5 bg-emerald-400 rounded-full" />
                <span className="text-emerald-300 text-sm font-semibold tracking-wide uppercase">
                  Global by design
                </span>
              </div>

              <h3 className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-4">
                Expertise crosses borders. The rules don’t disappear at them.
              </h3>

              <p className="text-zinc-300 text-base leading-relaxed mb-8">
                Law, professional licensing, payments, tax, privacy and contracting rules still apply across borders. Zoikorum is designed as a global marketplace with jurisdiction-aware controls and explicit feature availability.
              </p>

              {/* Jurisdictional Pills */}
              <div className="flex flex-wrap gap-2.5 mb-8">
                {["Licensing", "Payments", "Tax", "Privacy", "Contracting"].map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-full bg-white/10 text-zinc-200 text-sm font-semibold border border-white/10"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 text-zinc-400 text-xs sm:text-sm">
              Global reach is never presented as universal regulatory equivalence.
            </div>
          </motion.div>

          {/* Right Card: Our business model (White Card) */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-3xl p-8 sm:p-10 border border-zinc-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
                <span className="text-emerald-800 text-sm font-semibold tracking-wide uppercase">
                  Our business model
                </span>
              </div>

              <h3 className="text-gray-900 text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-4">
                A commercial marketplace, with pricing disclosed up front.
              </h3>

              <p className="text-gray-700 text-base leading-relaxed mb-6">
                Zoikorum is a commercial marketplace and professional engagement platform. Revenue may come from:
              </p>

              {/* Revenue Pills */}
              <div className="flex flex-wrap gap-2.5 mb-8">
                {[
                  "Marketplace or transaction fees",
                  "Professional or organizational plans",
                  "Enterprise capabilities",
                  "Verification or trust services",
                  "Value-added platform services",
                ].map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-full bg-stone-100 text-gray-800 text-sm font-semibold border border-zinc-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-200 text-gray-500 text-xs sm:text-sm">
              Pricing and fee responsibility are disclosed before you commit to any paid action.
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
