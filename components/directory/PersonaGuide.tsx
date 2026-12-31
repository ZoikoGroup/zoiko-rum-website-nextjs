"use client";

import { useState } from "react";
import Image from "next/image";
import { heading, lead, wrap } from "./styles";

export interface Guide {
  title: string;
  steps: string[];
  note: string;
}

export default function PersonaGuide({ title, guides }: { title: string; guides: Guide[] }) {
  const [active, setActive] = useState(0);
  const guide = guides[active];

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className={wrap}>
        <h2 className={heading}>{title}</h2>
        <p className={`${lead} text-[#4A5560]`}>Choose the description closest to you.</p>
        <div className="mt-[41px] grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[240px_340px_minmax(0,1fr)] xl:grid-cols-[302px_400px_minmax(0,1fr)] xl:gap-10">
          <ul className="flex flex-col gap-1">
            {guides.map((item, i) => (
              <li key={item.title}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={`h-12 w-full cursor-pointer rounded-xl px-[18px] text-left text-[16.5px] font-semibold transition-colors ${
                    i === active ? "bg-[#14202B] text-white" : "text-[#4A5560] hover:bg-[#F5F5F2] hover:text-[#14202B]"
                  }`}
                >
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
          <Image
            src="/images/directory/guide-desk.webp"
            alt="A woman at her desk considering her options"
            width={400}
            height={356}
            className="h-auto w-full max-w-[400px] self-start rounded-3xl"
          />
          <div aria-live="polite" className="self-center md:col-span-2 lg:col-span-1">
            <h3 className="text-[28px] font-bold leading-9 tracking-tight">{guide.title}</h3>
            <ol className="mt-4 space-y-3">
              {guide.steps.map((step) => (
                <li key={step} className="flex items-center gap-3.5 text-[17px]">
                  <span aria-hidden className="h-8 w-8 shrink-0 rounded-full bg-[#DCEBE8]" />
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[15.5px] text-[#4A5560]">{guide.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
