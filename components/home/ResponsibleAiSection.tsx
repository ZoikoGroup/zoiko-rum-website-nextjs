"use client";

import { motion } from "framer-motion";
import { Container, SweepLink } from "@/components/shared";
import { LoaderIcon } from "lucide-react";

export default function ResponsibleAiSection() {
  return (
    <section className="relative bg-white py-16 sm:py-20 lg:py-28 border-b border-gray-200/70">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading and What AI never decides card */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-2.5 mb-3.5">
              <span className="w-5 h-0.5 bg-[#0B6E69] rounded-sm" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0B6E69]">
                Smart matching and responsible AI
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl font-['Schibsted_Grotesk'] leading-[1.12]">
              Better discovery,<br />without surrendering<br />judgment.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed font-normal max-w-xl">
              AI helps translate a need into skills, surface relevant professionals, summarize proposals and explain why a match appeared.
            </p>

            {/* What AI never decides Card matching Figma */}
            <div className="mt-8 rounded-2xl border border-gray-200 bg-[#EEEAE3] p-6 w-full">
              <h3 className="text-base font-bold text-gray-950 font-['Schibsted_Grotesk']">
                What AI never decides on Zoikorum
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                Professional selection, contract approval, credential verification, payment release, dispute outcomes and policy exceptions stay with accountable people and defined processes.
              </p>
              <div className="mt-4 pt-3 border-t border-gray-200/60">
                <SweepLink
                  href="/responsible-ai"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6E69] hover:text-[#085551]"
                  fillClassName="bg-cyan-50"
                  hoverTextClassName="group-hover/sweep:text-[#0B6E69]"
                >
                  <span>Responsible AI &amp; Transparency</span>
                  <span aria-hidden className="transition-transform duration-300 group-hover/sweep:translate-x-1">→</span>
                </SweepLink>
              </div>
            </div>
          </div>

          {/* Right Column: Describe your need demo box matching Figma */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-lg rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-xl"
            >
              <h4 className="text-base font-bold text-gray-950 font-['Schibsted_Grotesk']">
                Describe your need
              </h4>

              {/* Textarea preview matching Figma */}
              <div className="mt-3 rounded-2xl border border-gray-300 bg-white p-4 min-h-28">
                <p className="text-sm font-normal text-gray-900 leading-relaxed">
                  We need a fractional CFO to prepare us for Series B and strengthen controls.
                </p>
              </div>

              {/* Action Button matching Figma */}
              <div className="mt-5">
                <SweepLink
                  href="/post-a-requirement"
                  className="w-xm flex items-center justify-center gap-2 rounded-full bg-[#0B6E69] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#085551]"
                  fillClassName="bg-[#10D096]"
                  hoverTextClassName="group-hover/sweep:text-[#0A1A24]"
                >
                  <LoaderIcon className="h-4 w-4 text-white" />
                  <span>Suggest matching factors</span>
                </SweepLink>
              </div>

              {/* Footer reassurance note matching Figma */}
              <p className="mt-4 text-xs text-gray-500 text-center">
                Suggestions are assistive. You confirm or remove each one.
              </p>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
