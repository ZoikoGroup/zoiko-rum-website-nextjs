"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface WhereAreYouCard {
  readonly title: string;
  readonly description: string;
  readonly cta: string;
  readonly href: string;
}

const WHERE_ARE_YOU_CARDS: readonly WhereAreYouCard[] = [
  {
    title: "I know what I need",
    description: "Describe the work and review it before you submit.",
    cta: "Post a Requirement",
    href: "/requirements/new",
  },
  {
    title: "I want to explore first",
    description: "Look for a person, a firm or a service.",
    cta: "Find Expertise",
    href: "/services",
  },
  {
    title: "I already have a request",
    description: "Sign in to see your own requests and any responses.",
    cta: "Sign In",
    href: "/sign-in",
  },
  {
    title: "I'm not sure yet",
    description: "See what to think through before you ask.",
    cta: "Read the checklist",
    href: "#proposal-checklist",
  },
] as const;

export default function RequestProposalsHeroSection() {
  return (
    <section
      id="request-proposals-hero"
      className="w-full bg-white py-14 sm:py-16 lg:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-14">
        {/* Top Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Breadcrumb, Heading, Summary, CTAs & Disclaimer */}
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium"
            >
              <Link
                href="/"
                className="text-[#52605D] hover:text-[#102029] transition-colors"
              >
                Home
              </Link>
              <span className="text-[#9BA5A2]" aria-hidden="true">
                /
              </span>
              <Link
                href="/for-buyers"
                className="text-[#52605D] hover:text-[#102029] transition-colors"
              >
                For Buyers
              </Link>
              <span className="text-[#9BA5A2]" aria-hidden="true">
                /
              </span>
              <span className="text-[#0E5A44] font-semibold">
                Request Proposals
              </span>
            </nav>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-[#102029] leading-[1.06]">
              Request Proposals
            </h1>

            <p className="text-base sm:text-lg lg:text-[19px] text-[#34403D] leading-relaxed max-w-xl font-normal">
              Explain what you need and explore the next steps for receiving and
              reviewing proposals from independent professionals.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/requirements/new"
                className="inline-flex items-center justify-center rounded-full bg-[#0E6A58] hover:bg-[#0B5547] px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                Post a Requirement
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white hover:bg-[#F5F5F2] px-6 py-3 text-sm font-semibold text-[#102029] transition-colors"
              >
                Find Expertise
              </Link>
            </div>

            <div className="w-full border-t border-black/10 pt-4 flex flex-col gap-2 text-xs text-[#52605D] leading-relaxed">
              <p>
                Proposals are prepared by independent professionals. Responses,
                scope, fees and timing vary. No proposal or outcome is
                guaranteed.
              </p>
              <p>
                Still choosing who to ask?{" "}
                <Link
                  href="/for-buyers/compare-professionals"
                  className="font-semibold text-[#0E5A44] underline underline-offset-2 hover:text-[#094333]"
                >
                  Compare Professionals
                </Link>
              </p>
            </div>
          </div>

          {/* Right Column: Requirement vs. Proposal Diagram Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[28px] bg-[#091514] border border-black/10 p-6 sm:p-8 lg:p-10 overflow-hidden min-h-[320px] sm:min-h-[360px] flex items-center justify-center">
              <div className="relative w-full max-w-xl flex items-start justify-start">
                {/* Back Card: Your requirement */}
                <div className="w-[62%] rounded-2xl bg-white p-5 sm:p-6 shadow-[0_16px_40px_#00000055] flex flex-col gap-3.5 text-[#102029]">
                  <h2 className="text-sm sm:text-base font-bold text-[#102029]">
                    Your requirement
                  </h2>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold text-[#0E6A58]">
                      Outcome
                    </span>
                    <div className="h-2 w-4/5 rounded-full bg-[#DCE0DE]" />
                    <div className="h-2 w-3/5 rounded-full bg-[#E8ECEA]" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold text-[#0E6A58]">
                      Scope
                    </span>
                    <div className="h-2 w-5/6 rounded-full bg-[#DCE0DE]" />
                    <div className="h-2 w-2/3 rounded-full bg-[#E8ECEA]" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold text-[#0E6A58]">
                      Timing
                    </span>
                    <div className="h-2 w-3/4 rounded-full bg-[#DCE0DE]" />
                  </div>
                </div>

                {/* Front Overlapping Card: A proposal */}
                <div className="w-[54%] -ml-[16%] mt-10 sm:mt-12 rounded-2xl bg-white border-t-4 border-[#34D1BF] p-5 sm:p-6 shadow-[0_20px_48px_#00000066] flex flex-col gap-3.5 text-[#102029] z-10">
                  <h2 className="text-sm sm:text-base font-bold text-[#102029]">
                    A proposal
                  </h2>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold text-[#0E6A58]">
                      Approach
                    </span>
                    <div className="h-2 w-full rounded-full bg-[#DCE0DE]" />
                    <div className="h-2 w-4/5 rounded-full bg-[#E8ECEA]" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold text-[#0E6A58]">
                      Deliverables
                    </span>
                    <div className="h-2 w-11/12 rounded-full bg-[#DCE0DE]" />
                    <div className="h-2 w-3/4 rounded-full bg-[#E8ECEA]" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold text-[#0E6A58]">
                      Terms
                    </span>
                    <div className="h-2 w-4/5 rounded-full bg-[#DCE0DE]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Triage Strip */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#102029]">
            Where are you now?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {WHERE_ARE_YOU_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group rounded-2xl bg-[#DCEBE6] hover:bg-[#D1E4DE] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-sm font-bold text-[#102029]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#52605D] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E5A44] group-hover:text-[#094333] transition-colors">
                  <span>{card.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
