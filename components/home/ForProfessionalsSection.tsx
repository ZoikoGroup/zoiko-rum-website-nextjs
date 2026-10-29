"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container, SweepLink } from "@/components/shared";
import {
  Shield,
  Search,
  File,
  CreditCard,
  SquareText,
  Crosshair,
} from "lucide-react";

const valueProps = [
  {
    title: "Credibility",
    description: "Show verified identity and relevant professional evidence clearly.",
    icon: Shield,
  },
  {
    title: "Qualified demand",
    description: "Be discovered by buyers searching for your expertise and engagement fit.",
    icon: Search,
  },
  {
    title: "Clear scope",
    description: "Structured proposals, milestones and change control reduce ambiguity.",
    icon: File,
  },
  {
    title: "Payment confidence",
    description: "Supported payment workflows tied to agreed engagement state.",
    icon: CreditCard,
  },
  {
    title: "Professional record",
    description: "A durable history of completed engagements and verified outcomes.",
    icon: SquareText,
  },
  {
    title: "Control",
    description: "Choose your availability, services, pricing model and the work you pursue.",
    icon: Crosshair,
  },
];

export default function ForProfessionalsSection() {
  return (
    <section className="relative bg-white py-16 sm:py-20 lg:py-28 border-b border-gray-200/70">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading, 6 Value Pillars, CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-2.5 mb-3.5">
              <span className="w-5 h-0.5 bg-[#0B6E69] rounded-sm" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0B6E69]">
                For professionals and firms
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl font-['Schibsted_Grotesk'] leading-[1.12]">
              Build your<br />professional reputation on evidence, not noise.
            </h2>

            {/* 6 Value Pillars Grid matching Figma */}
            <div className="mt-8 w-full grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {valueProps.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-50 mt-0.5">
                      <IconComponent className="h-3.5 w-3.5 text-[#0B6E69]" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-gray-950 font-['Schibsted_Grotesk']">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTAs matching Figma */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full">
              <SweepLink
                href="/become-a-professional"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B6E69] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300"
                fillClassName="bg-[#10D096]"
                hoverTextClassName="group-hover/sweep:text-[#0A1A24]"
              >
                <span>Join as a Professional</span>
              </SweepLink>
              <SweepLink
                href="/become-a-professional"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm hover:border-gray-900 transition-all duration-300"
                fillClassName="bg-[#0B1520]"
                hoverTextClassName="group-hover/sweep:text-white"
              >
                <span>Join as a Firm</span>
              </SweepLink>
            </div>
          </div>

          {/* Right Column: Photo with Floating Readiness Checklist Card matching Figma */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-[500px]"
            >
              {/* Photo */}
              <div className="relative aspect-[4/4.5] w-full rounded-3xl overflow-hidden border border-gray-200 bg-gray-100 shadow-xl">
                <Image
                  src="/images/home/Gradient (12).png"
                  alt="Specialist professional reviewing multi-display system"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 500px"
                />
              </div>

              {/* Floating Profile Readiness Card matching Figma */}
              <div className="absolute -bottom-6 sm:bottom-6 -left-2 sm:-left-6 w-72 sm:w-80 rounded-2xl border border-gray-200 bg-white p-5 shadow-[0px_22px_44px_-18px_rgba(20,32,43,0.30)] text-gray-900">
                <div className="flex items-baseline justify-between pb-2">
                  <p className="text-sm font-bold text-gray-950 font-['Schibsted_Grotesk']">Profile readiness</p>
                  <p className="text-xs text-gray-500">2 of 5 complete</p>
                </div>

                {/* Progress bar */}
                <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden mb-3">
                  <div className="h-full w-2/5 bg-[#0B6E69] rounded-full" />
                </div>

                {/* Checklist matching Figma */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center gap-2.5 py-1 text-gray-500 line-through">
                    <span className="flex h-4 w-4 items-center justify-center rounded-md bg-[#0B6E69] text-[10px] text-white font-bold">✓</span>
                    <span>Create your profile</span>
                  </div>
                  <div className="flex items-center gap-2.5 py-1 text-gray-500 line-through">
                    <span className="flex h-4 w-4 items-center justify-center rounded-md bg-[#0B6E69] text-[10px] text-white font-bold">✓</span>
                    <span>Verify identity</span>
                  </div>
                  <div className="flex items-center gap-2.5 py-1 text-gray-900">
                    <span className="flex h-4 w-4 items-center justify-center rounded-md border border-gray-300" />
                    <span>Validate credentials where applicable</span>
                  </div>
                  <div className="flex items-center gap-2.5 py-1 text-gray-900">
                    <span className="flex h-4 w-4 items-center justify-center rounded-md border border-gray-300" />
                    <span>Publish services and pricing model</span>
                  </div>
                  <div className="flex items-center gap-2.5 py-1 text-gray-900">
                    <span className="flex h-4 w-4 items-center justify-center rounded-md border border-gray-300" />
                    <span>Set availability</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
