"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";

export type LifecycleState = {
  label: string;
  icon: LucideIcon;
  body: string;
  tone: string;
};

// Shared tone classes for lifecycle cards.
export const TONE = {
  teal: "border-[#0F6B5E]/25 bg-[#E2EEEA] text-[#0D3F38]",
  blue: "border-[#3B6EA5]/25 bg-[#E4ECF5] text-[#1E3A5C]",
  amber: "border-[#B8802A]/30 bg-[#F7EBD7] text-[#5B4113]",
  grey: "border-[#12181D]/15 bg-[#EEEDEA] text-[#2B3338]",
  red: "border-[#B4423A]/25 bg-[#F7E3E0] text-[#5C1E19]",
} as const;

export default function LifecyclePicker({
  states,
  note,
  image,
}: {
  states: LifecycleState[];
  note: ReactNode;
  image: { src: string; alt: string };
}) {
  const [active, setActive] = useState(0);
  const state = states[active];
  const Icon = state.icon;

  return (
    <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_412px] lg:gap-32">
      <div>
        <div
          role="radiogroup"
          aria-label="Lifecycle state"
          className="flex flex-wrap gap-2"
        >
          {states.map((s, i) => (
            <button
              key={s.label}
              type="button"
              role="radio"
              aria-checked={active === i}
              onClick={() => setActive(i)}
              className={`min-h-[38px] rounded-lg border px-3 text-sm transition-colors ${
                active === i
                  ? "border-[#12181D] bg-[#12181D] text-white"
                  : "border-[#D9D5CB] bg-white text-[#2B3338] hover:border-[#12181D]/50"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div
          aria-live="polite"
          className={`mt-3 rounded-2xl border px-5 py-4 transition-colors ${state.tone}`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
          <p className="mt-3 font-semibold">{state.label}</p>
          <p className="text-sm leading-6">{state.body}</p>
        </div>

        <p className="mt-3 rounded-2xl border border-[#B8802A]/25 bg-[#F5E8D2] px-4 py-3 text-sm leading-6 text-[#4A3510]">
          {note}
        </p>
      </div>

      <div className="relative h-[320px] overflow-hidden rounded-3xl">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width:1024px) 412px, 100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
