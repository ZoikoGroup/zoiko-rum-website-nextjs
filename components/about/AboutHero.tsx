"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export default function AboutHero() {
  return (
    <section className="relative w-full bg-gray-900 overflow-hidden pt-36 pb-20 lg:pt-44 lg:pb-28">
      {/* Background radial glow */}
      <div 
        className="w-[892.80px] h-[826.03px] -left-[172.80px] top-[150px] absolute bg-radial from-emerald-300/10 to-emerald-300/0 pointer-events-none" 
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-0 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          {/* Left Column: Heading, Subtitle & Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-[614px] lg:max-w-[614px] flex flex-col items-start"
          >
            {/* Tag Badge */}
            <div className="flex items-center gap-3 mb-5">
              <div className="size-2 bg-emerald-300 rounded-xs shadow-[0px_0px_0px_4px_rgba(95,214,174,0.18)]" />
              <span className="text-emerald-300 text-base font-semibold font-['Schibsted_Grotesk'] leading-6">
                About Zoikorum
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-white text-4xl sm:text-5xl lg:text-[60px] font-extrabold font-['Schibsted_Grotesk'] leading-[1.12] lg:leading-[68px] tracking-tight mb-7">
              Professional <br />
              expertise deserves <br />
              a marketplace <br />
              built for trust.
            </h1>

            {/* Paragraph */}
            <p className="text-neutral-300 text-lg sm:text-xl font-normal font-['Schibsted_Grotesk'] leading-8 mb-9">
              Zoikorum is a global marketplace for professional services, built to help people and organizations discover vetted professionals, establish clear engagements, protect payments, govern delivery and preserve a reliable record of what was agreed and completed.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/find-professionals"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-[999px] bg-emerald-300 hover:bg-emerald-400 text-emerald-950 font-bold font-['Schibsted_Grotesk'] text-base transition-colors"
              >
                <span>Find Professionals</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center px-8 py-4 rounded-[999px] border border-white/60 hover:border-white text-white font-semibold font-['Schibsted_Grotesk'] text-base transition-colors hover:bg-white/5"
              >
                How Zoikorum Works
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Visual with Overlaid Glassmorphism Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-full lg:w-[573px] lg:max-w-[573px] relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[528px]">
              
              {/* Photo Card */}
              <div className="relative w-full h-[460px] sm:h-[520px] rounded-3xl overflow-hidden bg-slate-700 shadow-2xl border border-white/10">
                <Image
                  src="/images/about-us/Gradient (17).png"
                  alt="Editorial photo: an advisor and a buyer reviewing a scope together in natural light"
                  fill
                  className="object-cover object-center"
                  priority
                />
                
                {/* Radial & linear shading overlays */}
                <div className="absolute inset-0 bg-radial-[at_60%_35%] from-gray-300/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-l from-gray-900/60 to-transparent" />

                {/* Editorial photo note tag */}
                <div className="absolute top-4 right-4 bg-gray-900/60 border border-white/30 backdrop-blur-[3px] rounded-[10px] p-3 max-w-[260px] text-zinc-200 text-xs font-normal font-['Schibsted_Grotesk'] leading-4">
                  Editorial photo: an advisor and a<br />buyer reviewing a scope together,<br />natural light. No handshakes.
                </div>
              </div>

              {/* Floating Glassmorphism Engagement Status Card */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -bottom-8 -left-4 sm:-left-8 sm:-bottom-6 w-[310px] sm:w-[320px] bg-neutral-900/80 border border-white/10 backdrop-blur-[6px] rounded-2xl p-5 shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.70)]"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white text-base font-bold font-['Schibsted_Grotesk'] leading-6">
                    Engagement status
                  </h3>
                  <span className="px-3 py-0.5 rounded-[999px] border border-white/40 text-zinc-200 text-xs font-semibold font-['Schibsted_Grotesk'] leading-5">
                    Example
                  </span>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between px-3 py-2 rounded-[10px] bg-white/5">
                    <span className="text-zinc-200 text-sm font-normal font-['Schibsted_Grotesk'] leading-5">
                      Professional
                    </span>
                    <div className="flex items-center gap-1.5 text-green-300 text-sm font-semibold font-['Schibsted_Grotesk'] leading-5">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Identity verified</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-3 py-2 rounded-[10px] bg-white/5">
                    <span className="text-zinc-200 text-sm font-normal font-['Schibsted_Grotesk'] leading-5">
                      Agreement
                    </span>
                    <div className="flex items-center gap-1.5 text-green-300 text-sm font-semibold font-['Schibsted_Grotesk'] leading-5">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Signed · scope v3</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-3 py-2 rounded-[10px] bg-white/5">
                    <span className="text-zinc-200 text-sm font-normal font-['Schibsted_Grotesk'] leading-5">
                      Milestone 2
                    </span>
                    <span className="text-zinc-200 text-sm font-normal font-['Schibsted_Grotesk'] leading-5">
                      Submitted for acceptance
                    </span>
                  </div>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
