"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Eyebrow, IMG, SectionHeading, sectionX } from "./shared";

const STEPS = [
  {
    title: "Define intent",
    q: "What do we need to connect or automate?",
    detail:
      "Choose the business or product integration goal. No private payloads are entered on a public page.",
  },
  {
    title: "Confirm authority",
    q: "Which system owns the relevant state or decision?",
    detail:
      "Identify the system of record before automating around it. Integrations follow authority — they don’t create it.",
  },
  {
    title: "Read the contract",
    q: "What published technical contract applies?",
    detail:
      "Open API Documentation for the published contract. If it isn’t published there, it isn’t promised here.",
  },
  {
    title: "Review security & data",
    q: "What data, identity and security constraints apply?",
    detail:
      "Use Security Overview and Data Protection to confirm identity, access and data-handling boundaries.",
  },
  {
    title: "Follow a pattern",
    q: "How should the integration be implemented?",
    detail:
      "Use Integration Guides for source-approved patterns and prerequisites rather than inventing your own contract.",
  },
  {
    title: "Validate health & change",
    q: "Is the API healthy and current?",
    detail:
      "Check API Status and the lifecycle of the content you rely on before rollout and after every change.",
  },
  {
    title: "Escalate safely",
    q: "What if implementation fails?",
    detail:
      "Use the Help Center for account or integration issues, and Responsible Disclosure for anything security-related.",
  },
] as const;

export default function StartHereSection() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];
  const last = active === STEPS.length - 1;

  return (
    <section id="start-here" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className={sectionX}>
        <Eyebrow>Start here</Eyebrow>
        <SectionHeading
          lead={
            <>
              A source-safe evaluation
              <br className="hidden sm:block" /> sequence
            </>
          }
          accent="in seven steps."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1fr] lg:gap-14">
          <ol className="relative flex flex-col gap-0.5">
            <span
              aria-hidden="true"
              className="absolute bottom-6 left-[23px] top-6 w-0.5 bg-[#E3DCCB]"
            />
            {STEPS.map((s, i) => {
              const on = active === i;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={on ? "step" : undefined}
                    className="group relative flex w-full items-center gap-3 rounded-2xl py-1.5 pr-2.5 text-left"
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold outline outline-2 -outline-offset-2 transition-colors ${
                        on
                          ? "bg-[#0F6B5E] text-white outline-[#0F6B5E] shadow-[0_0_0_6px_rgba(10,102,96,0.14)]"
                          : "bg-white text-[#12181D] outline-[#E3DCCB] group-hover:outline-[#0F6B5E]/50"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block text-base font-semibold text-[#12181D]">
                        {s.title}
                      </span>
                      <span className="block text-xs leading-5 text-[#5B6560]">
                        {s.q}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="relative flex min-h-[480px] items-end overflow-hidden rounded-3xl p-4 sm:p-5">
            <Image
              src={`${IMG}/start-here.webp`}
              alt="A team collaborating around a laptop in a bright office"
              fill
              sizes="(min-width:1024px) 55vw, 100vw"
              className="object-cover"
            />
            <div
              aria-live="polite"
              className="relative w-full rounded-3xl border border-white/70 bg-white/90 p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)] backdrop-blur-lg"
            >
              <p className="font-mono text-sm uppercase tracking-wider text-[#4B5650]">
                Step {active + 1} of {STEPS.length}
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-[#12181D]">
                {step.title}
              </h3>
              <p className="mt-3 text-base text-[#2B3338]">“{step.q}”</p>
              <p className="mt-3 text-sm leading-6 text-[#4B5650]">
                {step.detail}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActive(last ? 0 : active + 1)}
                  className="inline-flex min-h-11 items-center rounded-[10px] bg-[#12181D] px-5 text-base font-medium text-white transition-opacity hover:opacity-90"
                >
                  {last ? "Start over" : "Next step"}
                </button>
                <a
                  href="#destinations"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#12181D] hover:underline"
                >
                  Explore destinations
                  <ArrowRight className="h-4 w-4 text-[#0F6B5E]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
