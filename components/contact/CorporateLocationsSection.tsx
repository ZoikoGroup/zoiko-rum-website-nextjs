"use client";

import React from "react";
import Image from "next/image";
import { MapPin, ArrowUpRight } from "lucide-react";

interface Headquarters {
  label: string;
  lines: string[];
  image: string;
  mapHref: string;
}

const HEADQUARTERS_DATA: Headquarters[] = [
  {
    label: "U.S. Headquarters",
    lines: [
      "1401 21st Street, Suite R",
      "Sacramento, CA 95811",
      "United States",
    ],
    mapHref:
      "https://maps.google.com/?q=1401+21st+Street+Suite+R+Sacramento+CA+95811",
    image: "/images/footer/1.png",
  },
  {
    label: "European Headquarters",
    lines: [
      "167–169 Great Portland Street, 5th Floor",
      "London W1W 5PF",
      "United Kingdom",
    ],
    mapHref:
      "https://maps.google.com/?q=167+Great+Portland+Street+London+W1W+5PF",
    image: "/images/footer/2.png",
  },
  {
    label: "India Office",
    lines: [
      "No. 17, 2nd Floor, 7th Main Road",
      "Hoysala Nagar, Indiranagar",
      "Bengaluru, Karnataka 560038",
      "India",
    ],
    mapHref:
      "https://maps.google.com/?q=Indiranagar+Bengaluru+Karnataka+560038",
    image: "/images/footer/3.png",
  },
];

export default function CorporateLocationsSection() {
  return (
    <section
      id="corporate-locations"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                CORPORATE LOCATIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight leading-[1.08]">
              Where we&apos;re{" "}
              <span className="text-[#0E5A44]">headquartered.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-md leading-relaxed">
            Addresses are informational. Support, privacy, security and media
            requests continue through their specialist routes — no walk-in
            support or office hours are implied.
          </p>
        </div>

        {/* 3-Column Headquarters Grid with Blended Image Masking */}
        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {HEADQUARTERS_DATA.map((hq) => (
            <div
              key={hq.label}
              className="group relative flex min-h-[290px] overflow-hidden rounded-3xl border border-white/10 bg-[#111A22] shadow-[0_4px_16px_#0000002A]"
            >
              {/* Image starts from the center, blended on the left */}
              <div
                className="pointer-events-none absolute inset-y-0 left-1/2 right-0"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 30%, #000 70%)",
                  maskImage:
                    "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 30%, #000 70%)",
                }}
                aria-hidden="true"
              >
                <Image
                  src={hq.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="object-cover object-center opacity-60 transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>

              {/* Card Foreground Content */}
              <div className="relative flex w-full flex-col justify-between gap-6 p-7 z-10">
                <div className="flex items-start gap-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#133A3C] border border-[#34D1BF]/20">
                    <MapPin
                      className="h-6 w-6 text-[#34D1BF]"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <h4 className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-neutral-300">
                      {hq.label}
                    </h4>
                    <address className="mt-4 text-base sm:text-lg not-italic leading-relaxed text-white font-sans">
                      {hq.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>

                <a
                  href={hq.mapHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 pl-[76px] text-sm sm:text-base font-mono font-medium text-white transition-colors hover:text-[#34D1BF]"
                >
                  <span>View on map</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#34D1BF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
