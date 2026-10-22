"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Info } from "lucide-react";
import SectionKicker from "./SectionKicker";

const STEPS = [
  { n: "01", label: "Preview" },
  { n: "02", label: "Understand source" },
  { n: "03", label: "Fix upstream truth" },
  { n: "04", label: "Control permitted visibility" },
  { n: "05", label: "Re-preview" },
] as const;

const LOCKED_ROWS = [
  {
    title: "Identity checked",
    source: "Source: Verification",
    note: "Can’t be hidden — required public signal",
  },
  {
    title: "Credential checked",
    source: "Source: Verification",
    note: "Managed in Verification",
  },
  {
    title: "Eligibility status",
    source: "Source: Trust & Verification",
    note: "Context-bound by source",
  },
] as const;

export default function OwnerPreview() {
  const [visible, setVisible] = useState(true);

  return (
    <section id="owner-preview" className="w-full px-4 pt-[72px] sm:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-5">
        <div className="max-w-[737px] pb-11">
          <SectionKicker label="Signed-in owner preview" className="mb-5" />
          <h2 className="text-[32px] font-semibold leading-[1.04] tracking-[-0.035em] text-[#141A21] sm:text-[44px] lg:text-[54px] lg:leading-[56.16px]">
            You manage presentation
            <br />
            — <span className="text-[#0A6660]">not trust truth.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-[22px] border border-[rgba(20,26,33,0.08)] bg-white sm:grid-cols-5">
          {STEPS.map((step, index) => (
            <div
              key={step.n}
              className={`flex flex-col gap-1 px-[18px] py-[15px] ${
                index < STEPS.length - 1 ? "border-b border-[#E2DDD3] sm:border-r sm:border-b-0" : ""
              }`}
            >
              <span className="font-mono text-[11px] leading-[17px] text-[#0A6660]">{step.n}</span>
              <span className="text-[15px] font-semibold leading-[23.25px] text-[#141A21]">
                {step.label}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="overflow-hidden rounded-[26px] border border-[rgba(20,26,33,0.08)] bg-white lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#E2DDD3] bg-[#F6F4EF] px-[22px] py-4">
              <h3 className="text-[16px] font-semibold leading-[24.8px] text-[#141A21]">
                Your public Trust Profile · preview
              </h3>
              <span className="rounded-full border border-[#B9D7D2] bg-[#E1EEEB] px-2.5 py-0.5 text-[12px] font-semibold leading-[18.6px] text-[#0A6660]">
                Published
              </span>
            </div>

            {LOCKED_ROWS.map((row) => (
              <div
                key={row.title}
                className="flex flex-col gap-3 border-b border-[#E2DDD3] px-[22px] py-3.5 sm:flex-row sm:items-center sm:justify-center sm:gap-3.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[14.5px] font-semibold leading-[22.48px] text-[#141A21]">
                    {row.title}
                  </p>
                  <p className="text-[12px] leading-[18.6px] text-[#565D67]">{row.source}</p>
                </div>
                <p className="flex items-center gap-1.5 text-[12px] leading-[18.6px] text-[#565D67] sm:w-[200px] sm:justify-end">
                  <Info className="h-4 w-4 shrink-0 text-[#565D67]" />
                  {row.note}
                </p>
              </div>
            ))}

            <div className="flex flex-col gap-3 border-b border-[#E2DDD3] px-[22px] py-3.5 sm:flex-row sm:items-center sm:justify-center sm:gap-3.5">
              <div className="min-w-0 flex-1">
                <p className="text-[14.5px] font-semibold leading-[22.48px] text-[#141A21]">
                  Optional credential detail
                </p>
                <p className="text-[12px] leading-[18.6px] text-[#565D67]">
                  Source: Verification · policy-configurable
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={visible}
                onClick={() => setVisible((value) => !value)}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#D3CCBF] bg-white py-2 pr-3 pl-1.5"
              >
                <span
                  className={`relative h-5 w-[34px] rounded-full p-[3px] transition-colors ${
                    visible ? "bg-[#0A6660]" : "bg-[#D3CCBF]"
                  }`}
                >
                  <span
                    className={`block h-3.5 w-3.5 rounded-full bg-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.2)] transition-transform ${
                      visible ? "translate-x-[14px]" : "translate-x-0"
                    }`}
                  />
                </span>
                <span className="text-[13px] font-semibold leading-[20.15px] text-[#2A313A]">
                  {visible ? "Visible" : "Hidden"}
                </span>
              </button>
            </div>

            <div
              id="reviews"
              className="flex flex-col gap-3 px-[22px] py-3.5 sm:flex-row sm:items-center sm:justify-center sm:gap-3.5"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[14.5px] font-semibold leading-[22.48px] text-[#141A21]">
                  Review summary
                </p>
                <p className="text-[12px] leading-[18.6px] text-[#565D67]">
                  Source: Reviews & Reputation
                </p>
              </div>
              <p className="flex items-center gap-1.5 text-[12px] leading-[18.6px] text-[#565D67]">
                <Info className="h-4 w-4 shrink-0" />
                Owned by Reviews & Reputation
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4 lg:col-start-9">
            <div className="relative h-[240px] overflow-hidden rounded-[24px] bg-[#D9D3C8]">
              <Image
                src="/images/trust-profile/professional-previewing.png"
                alt="A professional previewing their profile"
                fill
                sizes="(max-width: 1024px) 100vw, 413px"
                className="object-cover"
              />
            </div>
            <Link
              href="/verification"
              className="inline-flex items-center justify-center rounded-[10px] bg-[#141A21] px-5 py-3 text-[15px] font-semibold tracking-[-0.005em] text-white"
            >
              Manage verification
            </Link>
            <Link
              href="/professionals/availability"
              className="inline-flex items-center justify-center rounded-[10px] border border-[#D3CCBF] bg-white px-5 py-2.5 text-[15px] font-semibold tracking-[-0.005em] text-[#141A21]"
            >
              Manage services & availability
            </Link>
            <div className="rounded-[18px] border border-[#E2DDD3] bg-white px-[18px] py-4">
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#0A6660]">
                Privacy
              </p>
              <p className="mt-1 text-[13.5px] leading-[20.25px] text-[#141A21]">
                Public views never show raw evidence. Some signals can’t be hidden — the reason is
                shown.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
