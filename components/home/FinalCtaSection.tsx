"use client";

import { motion } from "framer-motion";
import { Container, SweepLink } from "@/components/shared";

export default function FinalCtaSection() {
  return (
    <section className="relative bg-[#F8FAFC] py-16 sm:py-20 lg:py-28">
      <Container>
        {/* Header matching Figma */}
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl font-['Schibsted_Grotesk'] leading-[1.12]">
            Professional expertise.<br />
            A better way to engage.
          </h2>
        </div>

        {/* 2 Dual Cards matching Figma */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-8xl mx-auto items-stretch">
          {/* Card 1: I need expertise (Dark Teal Card) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-3xl bg-[#0B6E69] text-white p-8 sm:p-10 shadow-xl relative overflow-hidden group"
          >
            <div>
              <p className="text-sm font-bold text-white/80 uppercase tracking-wider">
                I need expertise
              </p>
              <h3 className="mt-4 text-2xl font-bold text-white font-['Schibsted_Grotesk'] leading-snug">
                Search vetted<br />professionals and services.
              </h3>
              <p className="mt-3 text-sm text-cyan-100/90 leading-relaxed font-normal">
                Compare what’s verified, request proposals and contract with confidence.
              </p>
            </div>

            <div className="mt-8 pt-4">
              <SweepLink
                href="/find-professionals"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-950 shadow-md transition-all duration-300"
                fillClassName="bg-[#10D096]"
                hoverTextClassName="group-hover/sweep:text-[#0A1A24]"
              >
                <span>Find Professionals</span>
                <span aria-hidden className="transition-transform duration-300 group-hover/sweep:translate-x-1">→</span>
              </SweepLink>
            </div>
          </motion.div>

          {/* Card 2: I offer expertise (White Card) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-between rounded-3xl bg-white text-gray-900 p-8 sm:p-10 shadow-xl border border-gray-200 relative overflow-hidden group"
          >
            <div>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">
                I offer expertise
              </p>
              <h3 className="mt-4 text-2xl font-bold text-gray-950 font-['Schibsted_Grotesk'] leading-snug">
                Create a professional<br />or firm presence.
              </h3>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed font-normal">
                Get discovered for the work you do best, on evidence rather than noise.
              </p>
            </div>

            <div className="mt-8 pt-4">
              <SweepLink
                href="/become-a-professional"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0A1A24] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-black"
                fillClassName="bg-[#10D096]"
                hoverTextClassName="group-hover/sweep:text-[#0A1A24]"
              >
                <span>Join Zoikorum</span>
                <span aria-hidden className="transition-transform duration-300 group-hover/sweep:translate-x-1">→</span>
              </SweepLink>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-between rounded-3xl bg-white text-gray-900 p-8 sm:p-10 shadow-xl border border-gray-200 relative overflow-hidden group"
          >
            <div>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">
I manage professional services at scale
              </p>
              <h3 className="mt-4 text-2xl font-bold text-gray-950 font-['Schibsted_Grotesk'] leading-snug">
Apply governance,
approvals and
records across teams.              </h3>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed font-normal">
Policy profiles, authority and audit-ready
evidence for every engagement.              </p>
            </div>

            <div className="mt-8 pt-4">
              <SweepLink
                href="/enterprises"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-md transition-all duration-300 hover:bg-black"
                fillClassName="bg-[#10D096]"
                hoverTextClassName="group-hover/sweep:text-[#0A1A24]"
              >
                <span>Explore Enterprise</span>
                <span aria-hidden className="transition-transform duration-300 group-hover/sweep:translate-x-1">→</span>
              </SweepLink>
            </div>
            
          </motion.div>
          <div className="flex flex-nowrap items-center justify-center gap-5 text-sm text-gray-500 font-medium whitespace-nowrap  mx-auto text-center">
  <span>Vetted expertise</span>
  <span>Clear engagements</span>
  <span>Protected payment workflows</span>
  <span>Defensible records</span>
</div>
        </div>

      </Container>
    </section>
  );
}
