"use client";

import { useState } from "react";
import Lines from "@/components/request-demo/Lines";

export type FaqItem = {
  q: { d: string[]; m?: string[] };
  /** Answer copy. The Figma design provides none, so panels are empty unless supplied. */
  a?: string;
};

function PlusMinusIcon({ open }: { open: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" className="size-4">
      <path
        d={open ? "M3.33333 8H12.6667" : "M8 3.33333V12.6667M3.33333 8H12.6667"}
        stroke="#141A21"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function RecordsFaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="flex flex-col border-t border-[#d3ccbf] lg:col-span-7 lg:col-start-6">
      {items.map((item, i) => {
        const open = openIndex === i;
        const btnId = `records-faq-q-${i}`;
        const panelId = `records-faq-a-${i}`;
        return (
          <div key={btnId} className="border-b border-[#e2ddd3]">
            <h3>
              <button
                type="button"
                id={btnId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : i)}
                className="flex min-h-[64px] w-full items-center justify-between gap-4 py-3 text-left text-[16.5px] font-semibold leading-[25.58px] tracking-[-0.165px] text-[#141a21] lg:py-4 lg:text-[18px] lg:leading-[27.9px] lg:tracking-[-0.18px]"
              >
                <span className="whitespace-nowrap">
                  <Lines d={item.q.d} m={item.q.m} />
                </span>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-2xl border border-[#d3ccbf]">
                  <PlusMinusIcon open={open} />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} hidden={!open}>
              {item.a ? <p className="pb-4 text-[15px] leading-[23.25px] text-[#565d67]">{item.a}</p> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
