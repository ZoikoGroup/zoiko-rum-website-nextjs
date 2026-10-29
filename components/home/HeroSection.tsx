"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Container, SweepLink } from "@/components/shared";

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [location, setLocation] = useState("global");

  return (
    <section className="relative overflow-hidden bg-[#0A1A22] text-white pt-10 pb-16 lg:pt-16 lg:pb-0">
      {/* Background radial glows matching Figma */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-28 h-[800px] w-[800px] rounded-full bg-[#5FD6AE]/[0.08] blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/4 right-0 h-[700px] w-[700px] rounded-full bg-[#0B6E69]/25 blur-[160px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0D2E38]/30 via-[#0A1A22]/90 to-[#0A1A22]"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Eyebrow matching Figma: Spring green dot with 4px ring + text */}
            <div className="inline-flex items-center gap-2.5">
              <div className="h-2 w-2 rounded-sm bg-[#5FD6AE] shadow-[0px_0px_0px_4px_rgba(95,214,174,0.18)]" />
              <span className="text-base font-semibold text-[#5FD6AE] font-['Schibsted_Grotesk'] leading-6">
                Professional services
              </span>
            </div>

            {/* H1 Headline matching Figma */}
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[56px] xl:text-[60px] font-bold text-white font-['Schibsted_Grotesk'] leading-[1.1] lg:leading-[66px] tracking-tight">
              Professional Services<br className="hidden sm:inline" /> Engagements Governed<br className="hidden sm:inline" /> From Start to Finish
            </h1>

            {/* Subtitle matching Figma */}
            <p className="mt-6 text-base sm:text-lg lg:text-xl font-normal text-[#86C2D6] font-['Schibsted_Grotesk'] leading-relaxed lg:leading-8 max-w-[620px]">
              Engage verified experts under enforceable contracts, escrow-protected payments, and audit-grade documentation. Zoikorum reduces preventable risk in professional services procurement — at enterprise scale.
            </p>

            {/* Action Buttons matching Figma */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              {/* Button 1: Request Enterprise Demo */}
              <SweepLink
                href="/request-demo"
                className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-[#5FD6AE] px-7 py-3.5 text-base font-bold text-[#061D22] shadow-[0_0_20px_rgba(95,214,174,0.3)] transition-all duration-300 font-['Schibsted_Grotesk'] hover:shadow-[0_0_25px_rgba(95,214,174,0.45)]"
                fillClassName="bg-white"
                hoverTextClassName="group-hover/sweep:text-[#061D22]"
              >
                <span>Request Enterprise Demo</span>
                <span aria-hidden className="transition-transform duration-300 group-hover/sweep:translate-x-1">
                  →
                </span>
              </SweepLink>

              {/* Button 2: Browse Verified Professionals with search icon */}
              <SweepLink
                href="/find-professionals"
                className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border border-white/40 bg-transparent px-7 py-3.5 text-base font-semibold text-white transition-all duration-300 font-['Schibsted_Grotesk'] hover:border-white/80"
                fillClassName="bg-white/10"
                hoverTextClassName="group-hover/sweep:text-white"
              >
                <svg className="h-4 w-4 text-white shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>Browse Verified Professionals</span>
              </SweepLink>
            </div>
          </motion.div>

          {/* Right Hero Image Column with Floating Sarah Johnson Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[540px]">
              {/* Photo */}
              <div className="relative aspect-[4/4.5] w-full rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-b from-[#102A38] to-[#0A1A24] shadow-2xl">
                <Image
                  src="/images/home/image 1.png"
                  alt="Finance or legal professional at work overlooking city dusk"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 540px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A22] via-transparent to-black/20" />
              </div>

              {/* Floating Sarah Johnson CPA Card on lower-left of photo matching Figma */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-6 sm:bottom-4 -left-2 sm:-left-8 w-[290px] sm:w-[320px] rounded-2xl border border-white/20 bg-[#081820]/90 p-4 backdrop-blur-lg shadow-2xl text-white"
              >
                {/* Header row */}
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white border border-cyan-400/40 text-black font-bold text-xs">
                      SJ
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white font-['Schibsted_Grotesk'] leading-tight">
                        Sarah Johnson, CPA
                      </p>
                      <p className="text-[10px] text-slate-400 font-normal leading-tight">
                        Fractional Compliance Specialist
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-dashed border-white/20 bg-white/5 px-3 py-0.5 text-[9px] font-medium text-gray-300">
                    Example profile
                  </span>
                </div>

                {/* 2x2 Checklist Grid matching Figma */}
                <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] font-medium">
                  <div className="flex items-center gap-1.5 text-gray-200">
                    <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                      ✓
                    </span>
                    <span className="truncate">Identity verified</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-200">
                    <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                      ✓
                    </span>
                    <span className="truncate">Credential validated</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-200">
                    <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                      ✓
                    </span>
                    <span className="truncate">Jurisdiction verified</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-200">
                    <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                      ✓
                    </span>
                    <span className="truncate">Insurance verified</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Floating Governed Search Bar matching Figma */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 sm:mt-20"
        >
          <div className="rounded-2xl border border-gray-100 bg-white p-3 sm:p-2 shadow-[0px_2px_8px_0px_rgba(6,14,20,0.10),0px_30px_60px_-30px_rgba(6,14,20,0.55)] text-gray-900">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              {/* Part 1: I need help with… */}
              <div className="md:col-span-5 flex items-center gap-3 px-3 py-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 border border-cyan-100 text-[#0B6E69]">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <div className="w-full">
                  <label htmlFor="search-input" className="block text-sm font-bold text-[#0E2938] font-['Schibsted_Grotesk'] leading-5">
                    I need help with…
                  </label>
                  <input
                    id="search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. Fractional CFO, Cybersecurity Audit, M&A Advisory"
                    className="w-full bg-transparent text-xs sm:text-sm font-normal text-gray-900 placeholder:text-gray-400 focus:outline-none font-['Schibsted_Grotesk']"
                  />
                </div>
              </div>

              {/* Part 2: Category */}
              <div className="md:col-span-3 flex items-center gap-2 px-4 py-2 border-t md:border-t-0 md:border-l border-gray-200">
                <div className="w-full">
                  <label htmlFor="cat-select" className="block text-sm font-bold text-[#0E2938] font-['Schibsted_Grotesk'] leading-5">
                    Category
                  </label>
                  <select
                    id="cat-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-transparent text-sm font-normal text-[#0E2938] focus:outline-none cursor-pointer font-['Schibsted_Grotesk']"
                  >
                    <option value="all">Select a category</option>
                    <option value="strategy">Strategy & Consulting</option>
                    <option value="tech">Technology & AI</option>
                    <option value="finance">Finance & Accounting</option>
                    <option value="legal">Legal & Compliance</option>
                    <option value="marketing">Marketing & Growth</option>
                    <option value="design">Design & Creative</option>
                    <option value="hr">People & HR</option>
                    <option value="engineering">Engineering & Architecture</option>
                  </select>
                </div>
              </div>

              {/* Part 3: Location */}
              <div className="md:col-span-2 flex items-center gap-2 px-4 py-2 border-t md:border-t-0 md:border-l border-gray-200">
                <div className="w-full">
                  <label htmlFor="loc-select" className="block text-sm font-bold text-[#0E2938] font-['Schibsted_Grotesk'] leading-5">
                    Location
                  </label>
                  
                  <select
                    id="loc-select"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-transparent text-sm font-normal text-[#0E2938] focus:outline-none cursor-pointer font-['Schibsted_Grotesk']"
                  >
                    <option value="global">Global / Remote</option>
                    <option value="uk">United Kingdom</option>
                    <option value="us">United States</option>
                    <option value="eu">European Union</option>
                    <option value="apac">Asia-Pacific</option>
                  </select>
                </div>
              </div>

              {/* Part 4: Find Professionals Button */}
              <div className="md:col-span-2">
                <SweepLink
                  href={`/marketplace?q=${encodeURIComponent(searchQuery)}&category=${category}&location=${location}`}
                  className="w-full flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-[#0B6E69] px-5 py-3.5 text-base font-semibold text-white shadow-md transition-all duration-300 font-['Schibsted_Grotesk'] hover:bg-[#085551]"
                  fillClassName="bg-[#10D096]"
                  hoverTextClassName="group-hover/sweep:text-[#061D22]"
                >
                  <span>Find Professionals</span>
                  <span aria-hidden className="transition-transform duration-300 group-hover/sweep:translate-x-1">
                    →
                  </span>
                </SweepLink>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
