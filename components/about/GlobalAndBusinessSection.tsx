"use client";

import React from "react";
import { motion } from "framer-motion";

export default function GlobalAndBusinessSection() {
  return (
    <section className="relative w-full bg-[#F5F5F4] py-20 lg:py-28 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 lg:gap-4.5">
          
          {/* Left Card: Global by design (w-[631px]) */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-[631px] lg:max-w-[631px] bg-gray-900 text-white rounded-3xl p-8 sm:p-10 border border-white/10 shadow-xl flex flex-col justify-between flex-shrink-0"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
                <span className="text-emerald-300 text-base font-semibold tracking-wide">
                  Global by design
                </span>
              </div>

              <h3 className="text-white text-3xl sm:text-4xl font-bold leading-10 mb-4">
                Expertise crosses borders. The<br />rules don’t disappear at them.
              </h3>

              <p className="text-neutral-300 text-base font-normal leading-7 mb-8">
                Law, professional licensing, payments, tax, privacy and contracting rules still apply across borders. Zoikorum is designed as a global marketplace with jurisdiction-aware controls and explicit feature availability.
              </p>

              {/* Jurisdictional Pills */}
              <div className="flex flex-wrap gap-2.5 mb-8">
                {["Licensing", "Payments", "Tax", "Privacy", "Contracting"].map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2.5 rounded-[999px] bg-white/10 text-zinc-200 text-sm font-semibold leading-5 outline outline-1 outline-offset-[-1px] outline-white/10"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 text-gray-400 text-base font-normal leading-7">
              Global reach is never presented as universal regulatory equivalence.
            </div>
          </motion.div>

          {/* Right Card: Our business model (w-[631px]) */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full lg:w-[631px] lg:max-w-[631px] bg-white rounded-3xl p-8 sm:p-10 border border-zinc-300 outline outline-1 outline-offset-[-1px] outline-zinc-300 shadow-sm flex flex-col justify-between flex-shrink-0"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
                <span className="text-emerald-800 text-base font-semibold tracking-wide">
                  Our business model
                </span>
              </div>

              <h3 className="text-gray-900 text-3xl sm:text-4xl font-bold leading-10 mb-4">
                A commercial marketplace,<br />with pricing disclosed up front.
              </h3>

              <p className="text-gray-700 text-base font-normal leading-7 mb-6">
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
                    className="px-4 py-2.5 rounded-[999px] bg-stone-100 text-gray-700 text-sm font-semibold leading-5 outline outline-1 outline-offset-[-1px] outline-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-300 text-gray-700 text-base font-normal leading-7">
              Pricing and fee responsibility are disclosed before you commit to any paid action.
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
