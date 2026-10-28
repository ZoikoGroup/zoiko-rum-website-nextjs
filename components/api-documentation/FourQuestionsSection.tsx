"use client";

import { useState } from "react";
import Image from "next/image";
import { Eyebrow, SectionHeading, sectionX } from "@/components/developers/shared";
import { API_IMG } from "./shared";

const STATES = [
  {
    label: "Documented",
    meaning: "A public technical contract exists.",
    rule: "Does not imply every organization can use it.",
  },
  {
    label: "Available",
    meaning: "Offered in the applicable product/market state.",
    rule: "Does not imply your organization is entitled to it.",
  },
  {
    label: "Entitled",
    meaning: "Org/user/machine has approved access.",
    rule: "Does not imply setup is complete.",
  },
  {
    label: "Configured",
    meaning: "Required setup is complete.",
    rule: "Does not imply the service is healthy right now.",
  },
  {
    label: "Healthy",
    meaning: "The runtime service is operating.",
    rule: "Comes only from API Status — never from documentation.",
  },
  {
    label: "Preview",
    meaning: "Limited lifecycle or availability.",
    rule: "Shown with its limits — never as generally available.",
  },
  {
    label: "Unavailable",
    meaning: "No current access in this context.",
    rule: "States the gap without guessing at the reason.",
  },
  {
    label: "Unknown",
    meaning: "Source missing or unreachable.",
    rule: "Shown as unknown — never filled in with a guess.",
  },
] as const;

export default function FourQuestionsSection() {
  const [active, setActive] = useState(0);
  const current = STATES[active];

  return (
    <section className="bg-[#F6F4EE] py-20 lg:py-28">
      <div className={sectionX}>
        <Eyebrow>Documented ≠ Available ≠ Entitled ≠ Healthy</Eyebrow>
        <SectionHeading
          lead={
            <>
              Four different questions
              <br className="hidden sm:block" />
            </>
          }
          accent="— four different owners."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_414px] lg:gap-32">
          <ol className="flex flex-col gap-2">
            {STATES.map((s, i) => {
              const on = active === i;
              return (
                <li key={s.label}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActive(i)}
                    className={`grid min-h-[70px] w-full grid-cols-[44px_1fr] items-center gap-x-3.5 gap-y-1 rounded-2xl border bg-white px-3.5 py-3 text-left transition-colors sm:grid-cols-[44px_140px_1fr] ${
                      on
                        ? "border-[#0F6B5E] ring-1 ring-[#0F6B5E]"
                        : "border-[#12181D]/10 hover:border-[#0F6B5E]/50"
                    }`}
                  >
                    <span
                      className={`row-span-2 flex h-11 w-11 items-center justify-center rounded-lg font-mono text-sm font-semibold sm:row-span-1 ${
                        on ? "bg-[#0F6B5E] text-white" : "bg-[#F0EDE5] text-[#12181D]"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-semibold text-[#12181D]">
                      {s.label}
                    </span>
                    <span className="text-sm text-[#2B3338]">{s.meaning}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="flex flex-col gap-3">
            <div className="relative h-[360px] overflow-hidden rounded-3xl lg:h-[530px]">
              <Image
                src={`${API_IMG}/four-questions.webp`}
                alt="Developers working on laptops around a shared table"
                fill
                sizes="(min-width:1024px) 414px, 100vw"
                className="object-cover"
              />
            </div>
            <div
              aria-live="polite"
              className="rounded-2xl bg-[#11181F] px-4 py-4 text-white"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4FD1BE]">
                UI rule · {current.label}
              </p>
              <p className="mt-1.5 text-sm">{current.rule}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
