"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

const PHOTOS = [
  {
    src: "/images/corporate/1.png",
    alt: "Professional in a suit working at a long wooden desk, seen from above",
    cls: "col-start-1 row-start-1 row-span-8", // Spans full height of the 8-row grid
  },
  {
    src: "/images/corporate/2.png",
    alt: "Man smiling while working on a laptop in a modern office",
    cls: "col-start-2 col-span-2 row-start-1 row-span-3",
  },
  {
    src: "/images/corporate/3.png",
    alt: "Person with headphones coding on a laptop",
    cls: "col-start-2 row-start-4 row-span-5",
  },
  {
    src: "/images/corporate/4.png",
    alt: "Bright open office with floor-to-ceiling windows",
    cls: "col-start-3 row-start-4 row-span-2",
  },
  {
    src: "/images/corporate/5.png",
    alt: "Colleagues working at a table outdoors",
    cls: "col-start-3 row-start-6 row-span-3",
  },
] as const;

export default function CorporateHeroSection() {
  return (
    <section className="w-full bg-[#F7F5F0] font-sans text-[#14201C] antialiased">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:px-[44px]">
        {/* Left Column Content */}
        <div className="flex flex-col justify-center">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#0B5E55] sm:text-sm">
            <span className="block h-px w-6 bg-[#0B5E55]" />
            Company · Corporate structure
          </p>

          <h1 className="mt-5 text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-[56px] lg:text-[64px]">
            Understand the company{" "}
            <span className="text-[#0B5E55]">behind Zoikorum.</span>
          </h1>

          <p className="mt-6 max-w-[520px] text-base leading-[1.7] text-[#3C4A44]">
            <strong className="font-semibold text-[#14201C]">
              Zoikorum™ is operated by Zoiko Tech Inc., a Zoiko Group company.
            </strong>{" "}
            This page explains that public corporate placement and the
            boundaries between the marketplace, its operator and independent
            service providers.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#"
              className="inline-flex items-center gap-3 rounded-lg bg-[#0B5E55] px-6 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90"
            >
              View About Zoikorum
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#"
              className="inline-flex items-center rounded-lg border border-[#DAD6CA] bg-white px-6 py-3.5 text-base font-semibold transition-colors hover:bg-[#F0EEE7]"
            >
              Contact Zoikorum
            </Link>
          </div>

          <Link
            href="#"
            className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-70"
          >
            Legal &amp; Regulatory Notices
            <ArrowRight className="h-4 w-4 text-[#0B5E55]" aria-hidden="true" />
          </Link>

          <p className="mt-6 flex max-w-[520px] items-start gap-3 rounded-xl border border-[#EBDDB8] bg-[#FBF1D8] px-4 py-3 text-sm leading-snug text-[#3C4A44]">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#8A5A12]"
              aria-hidden="true"
            />
            Corporate facts shown here are source-controlled and do not imply
            undisclosed ownership, subsidiaries or governance arrangements.
          </p>
        </div>

        {/* Right Asymmetric Grid Column */}
        <ul className="grid min-h-[420px] grid-cols-2 grid-rows-3 gap-3 sm:min-h-[520px] lg:min-h-[560px] lg:grid-cols-[1.05fr_1fr_0.85fr] lg:grid-rows-[repeat(8,minmax(0,1fr))]">
          {PHOTOS.map((p) => (
            <li
              key={p.src}
              className={`relative overflow-hidden rounded-[22px] bg-gray-900 max-lg:!col-auto max-lg:!row-auto ${p.cls}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 18vw, 50vw"
                className="object-cover"
                priority
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
