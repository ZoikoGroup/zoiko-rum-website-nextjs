"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, Target, Sparkles } from "lucide-react";

export default function VisionMissionSection() {
  return (
    <section className="relative w-full bg-gray-900 py-20 lg:py-28 text-white overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-0.5 bg-emerald-300 rounded-full" />
            <span className="text-emerald-300 text-base font-semibold tracking-wide">
              Vision, mission and purpose
            </span>
          </div>
          <h2 className="text-white text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.15] lg:leading-[53px] tracking-tight">
            Why we build, and what<br />we are building toward.
          </h2>
        </div>

        {/* 2-Column Layout: Left 735px, Right 525px, Gap 20px (Total 1280px) */}
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 lg:gap-5">
          
          {/* Left Column: Vision Photo Card (w-[735px] h-[606px]) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-[735px] lg:max-w-[735px] h-[520px] sm:h-[606px] relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-slate-900 flex-shrink-0 flex flex-col justify-end p-8 sm:p-10"
          >
            <Image
              src="/images/about-us/Article.png"
              alt="Our vision: To create a world in which trusted professional expertise can be discovered and engaged across borders with clarity, accountability and confidence"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 735px"
            />
            {/* Ambient gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/40 to-transparent" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-300/20 text-emerald-300 text-base font-bold mb-4">
                <Compass className="w-4 h-4" />
                <span>Our vision</span>
              </div>
              <p className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight lg:leading-10">
                To create a world in which trusted professional expertise can be discovered and engaged across borders with clarity, accountability and confidence.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Mission & Purpose stacked cards (w-[525px]) */}
          <div className="w-full lg:w-[525px] lg:max-w-[525px] flex flex-col justify-between gap-5 flex-shrink-0">
            
            {/* Card 1: Our Mission */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-full bg-white/5 rounded-3xl p-8 lg:p-9 border border-white/10 flex flex-col justify-center"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-300/20 text-emerald-300 text-base font-bold mb-4 self-start">
                <Target className="w-4 h-4" />
                <span>Our mission</span>
              </div>
              <p className="text-zinc-200 text-base sm:text-lg font-normal leading-7">
                To build the global marketplace and engagement infrastructure that connects buyers with vetted professionals and governs the journey from discovery and contracting through delivery, payment and recordkeeping.
              </p>
            </motion.div>

            {/* Card 2: Our Purpose */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full bg-white/5 rounded-3xl p-8 lg:p-9 border border-white/10 flex flex-col justify-center"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-300/20 text-emerald-300 text-base font-bold mb-4 self-start">
                <Sparkles className="w-4 h-4" />
                <span>Our purpose</span>
              </div>
              <p className="text-zinc-200 text-base sm:text-lg font-normal leading-7">
                To reduce preventable friction and risk in professional services while expanding access to credible expertise. We want excellent professionals to be easier to discover and easier to trust, and we want buyers to have stronger controls over how important engagements are established and managed.
              </p>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
