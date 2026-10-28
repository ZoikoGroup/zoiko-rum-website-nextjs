"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { Eyebrow, sectionX } from "./shared";

export type FaqItem = { q: string; a: string };

export default function FaqSection({
  title,
  accent,
  items,
  link,
  idPrefix,
}: {
  title: ReactNode;
  accent: string;
  items: readonly FaqItem[];
  link: { label: string; href: string };
  idPrefix: string;
}) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="scroll-mt-24 border-t border-[#E7E4DA] bg-white py-20 lg:py-32"
    >
      <div
        className={`${sectionX} grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16`}
      >
        <div>
          <Eyebrow>Questions</Eyebrow>
          <h2 className="mt-5 text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-[#12181D] sm:text-[54px]">
            {title}
            <br />
            <span className="text-[#0F6B5E]">{accent}</span>
          </h2>
          <Link
            href={link.href}
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#12181D] hover:underline"
          >
            {link.label}
            <ArrowRight className="h-4 w-4 text-[#0F6B5E]" aria-hidden="true" />
          </Link>
        </div>

        <ul className="border-t border-[#E3DFD3]">
          {items.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${idPrefix}-faq-${i}`;
            return (
              <li key={item.q} className="border-b border-[#E3DFD3]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-[17px] font-medium text-[#12181D]"
                  >
                    {item.q}
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-[#0F6B5E] bg-[#0F6B5E] text-white"
                          : "border-[#12181D]/20 text-[#12181D] group-hover:border-[#0F6B5E]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="pb-5 pr-12 text-sm leading-6 text-[#4B5650]"
                >
                  {item.a}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
