"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import SectionKicker from "./SectionKicker";

const SERVICES = ["Financial advisory", "[Service B]"] as const;
const JURISDICTIONS = ["[Jurisdiction A]", "[Jurisdiction B]"] as const;

export default function StandingEligibility() {
  const [service, setService] = useState<(typeof SERVICES)[number]>("Financial advisory");
  const [jurisdiction, setJurisdiction] = useState<(typeof JURISDICTIONS)[number]>(
    "[Jurisdiction A]",
  );

  const eligibility = useMemo(() => {
    const shown = service === "Financial advisory" && jurisdiction === "[Jurisdiction A]";
    return shown
      ? {
          title: "Eligibility shown",
          detail: `Shown for ${service} in ${jurisdiction} only — evaluated [date].`,
        }
      : {
          title: "Not established",
          detail: `Not shown for ${service} in ${jurisdiction} — eligibility is never extrapolated.`,
        };
  }, [jurisdiction, service]);

  return (
    <section id="context" className="mt-14 w-full border-y border-[#E2DDD3] bg-white py-24 lg:py-32">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-16 px-4 sm:px-8">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionKicker label="Standing, eligibility & context" className="mb-5" />
            <h2 className="text-[32px] font-semibold leading-[1.04] tracking-[-0.035em] text-[#141A21] sm:text-[44px] lg:text-[54px] lg:leading-[56.16px]">
              Context matters — <span className="text-[#0A6660]">so</span>
              <br />
              <span className="text-[#0A6660]">it’s never flattened.</span>
            </h2>
          </div>
          <p className="text-[16px] leading-[24.8px] text-[#565D67] lg:col-span-4">
            Change the service or jurisdiction to see how eligibility is shown. Example data.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="flex flex-col gap-3.5 lg:col-span-5">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13.5px] font-semibold leading-[20.93px] text-[#141A21]">
                Service
              </span>
              <span className="relative">
                <select
                  value={service}
                  onChange={(event) =>
                    setService(event.target.value as (typeof SERVICES)[number])
                  }
                  className="w-full appearance-none rounded-xl border border-[#D3CCBF] bg-white py-[11.5px] pr-[30px] pl-[18px] text-[15px] leading-[19px] text-[#141A21]"
                >
                  {SERVICES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#565D67]" />
              </span>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[13.5px] font-semibold leading-[20.93px] text-[#141A21]">
                Jurisdiction
              </span>
              <span className="relative">
                <select
                  value={jurisdiction}
                  onChange={(event) =>
                    setJurisdiction(event.target.value as (typeof JURISDICTIONS)[number])
                  }
                  className="w-full appearance-none rounded-xl border border-[#D3CCBF] bg-white py-[11.5px] pr-[30px] pl-[18px] text-[15px] leading-[19px] text-[#141A21]"
                >
                  {JURISDICTIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#565D67]" />
              </span>
            </label>

            <div className="rounded-[20px] border border-[#B9D7D2] bg-[#E1EEEB] p-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#0D3F3B]">
                Eligibility status
              </p>
              <p className="mt-1.5 text-[20px] font-semibold leading-[31px] text-[#0D3F3B]">
                {eligibility.title}
              </p>
              <p className="mt-1.5 text-[14.5px] leading-[21.75px] text-[#2A313A]">
                {eligibility.detail}
              </p>
            </div>

            <p className="max-w-[483px] text-[13px] leading-[19.5px] text-[#565D67]">
              Buyer-policy fit is a separate evaluation and never rewrites the public professional
              trust record.
            </p>
          </div>

          <div className="relative h-[320px] overflow-hidden rounded-[28px] bg-[#D9D3C8] sm:h-[400px] lg:col-span-7">
            <Image
              src="/images/trust-profile/office-jurisdictions-361f06.png"
              alt="An office serving several jurisdictions"
              fill
              sizes="(max-width: 1024px) 100vw, 738px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
