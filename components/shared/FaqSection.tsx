'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  /** Heading lines before the accent word, e.g. ["Escrow", "Protection,"] */
  titleLines: string[];
  accent: string;
  image?: { src: string; alt: string };
  link: { label: string; href: string };
  faqs: FaqItem[];
}

export const FaqSection: React.FC<FaqSectionProps> = ({ titleLines, accent, image, link, faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 lg:py-28 bg-white">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Heading, Image, and Support link */}
          <div className="lg:col-span-5 space-y-6 lg:max-w-[410px]">
            <div>
              <div className="flex items-center gap-2.5 mb-5 text-[#0B6E69]">
                <span className="w-4 h-px bg-[#0B6E69]" />
                <span className="text-xs font-mono uppercase tracking-widest">Questions</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-semibold text-[#0F151B] tracking-tight leading-[1.08]">
                {titleLines.map((line) => (
                  <React.Fragment key={line}>
                    {line}
                    <br />
                  </React.Fragment>
                ))}
                <span className="text-[#0B6E69]">{accent}</span>
              </h2>
            </div>

            {image && (
              <div className="relative h-72 rounded-3xl overflow-hidden bg-stone-300">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 410px"
                />
              </div>
            )}

            <Link
              href={link.href}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0F151B] hover:text-[#0B6E69] transition-colors"
            >
              <span>{link.label}</span>
              <ArrowRight className="w-4 h-4 text-[#0B6E69]" />
            </Link>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7 divide-y divide-[#E6E1D8] border-y border-[#E6E1D8]">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="py-4">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between text-left gap-4 group"
                  >
                    <span className="text-base font-medium text-[#0F151B] group-hover:text-[#0B6E69] transition-colors">
                      {faq.question}
                    </span>
                    <span
                      className={`size-8 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                        isOpen
                          ? 'bg-[#0F151B] border-[#0F151B] text-white rotate-45'
                          : 'border-[#D9D2C5] text-[#5A6169]'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-12 text-sm text-[#5A6169] leading-6">{faq.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
