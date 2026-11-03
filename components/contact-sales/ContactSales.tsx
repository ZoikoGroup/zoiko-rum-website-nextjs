import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PILLS = [
  "Minimum information",
  "Specialist routing",
  "Public trust resources remain ungated",
] as const;

export default function ContactSales() {
  return (
    <section className="w-full bg-[#F7F5F0] font-sans text-[#14201C]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:px-[44px]">
        <div>
          <div className="border-t-2 border-[#14201C] pt-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0B5E55]">
              Global &amp; support · Contact sales
            </p>
          </div>

          <h1 className="mt-5 text-[44px] font-bold leading-[1.02] tracking-[-0.045em] sm:text-[56px] lg:text-[75px]">
            Talk with ZoikoRum about{" "}
            <span className="text-[#0B5E55]">your commercial needs.</span>
          </h1>

          <p className="mt-6 max-w-[540px] text-base leading-[1.7] text-[#4B5650]">
            Use Contact Sales for general commercial coordination and help
            choosing the right ZoikoRum buyer or enterprise path. Product demos,
            support, professional onboarding, security disclosures and privacy
            requests use their dedicated destinations.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#"
              className="inline-flex items-center gap-3 rounded-lg bg-[#0B5E55] px-6 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90"
            >
              Start a Sales Inquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#"
              className="inline-flex items-center rounded-lg border border-[#DAD6CA] bg-white px-6 py-3.5 text-base font-semibold transition-colors hover:bg-[#F0EEE7]"
            >
              Request a Demo
            </Link>
            <Link
              href="#"
              className="inline-flex items-center rounded-lg border border-[#DAD6CA] bg-white px-6 py-3.5 text-base font-semibold transition-colors hover:bg-[#F0EEE7]"
            >
              Explore Enterprise
            </Link>
          </div>

          <p className="mt-5 text-sm text-[#3C4A44]">
            Already use ZoikoRum?{" "}
            <Link
              href="#"
              className="font-semibold text-[#0B5E55] hover:underline"
            >
              Get Support
            </Link>
          </p>

          <ul className="mt-5 flex flex-wrap gap-2.5">
            {PILLS.map((p) => (
              <li
                key={p}
                className="inline-flex items-center gap-2 rounded-full border border-[#E3E0D6] bg-white px-4 py-2 text-sm"
              >
                <span
                  className="block h-1.5 w-1.5 rounded-full bg-[#0B5E55]"
                  aria-hidden="true"
                />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto h-[520px] w-full max-w-[520px] lg:h-[560px] lg:max-w-none">
          <div className="absolute right-0 top-0 h-[400px] w-[78%] overflow-hidden rounded-[24px]">
            <Image
              src="/images/sale/1.png"
              alt="Man in an apron speaking into a phone in a warehouse"
              fill
              priority
              sizes="(min-width: 1024px) 38vw, 90vw"
              className="object-cover"
            />
          </div>

          <div className="absolute bottom-[10px] right-0 h-[150px] w-[34%] overflow-hidden rounded-[20px] border-4 border-[#F7F5F0]">
            <Image
              src="/images/sale/2.png"
              alt="Man working on a laptop in a bright cafe"
              fill
              sizes="(min-width: 1024px) 16vw, 40vw"
              className="object-cover"
            />
          </div>

          <div className="absolute bottom-[10px] left-0 z-10 w-[64%] min-w-[280px] rounded-[22px] bg-[#141C24] p-5 text-white shadow-2xl sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-base font-semibold">Routing preview</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/60">
                Most specific owner wins
              </p>
            </div>

            <div className="mt-4 rounded-xl border border-white/10 bg-[#1B242E] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/50">
                If you want to…
              </p>
              <p className="mt-1 text-base font-semibold">
                ask a commercial question
              </p>
            </div>

            <p className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-white/60">
              <span
                className="block h-4 w-[3px] bg-[#2FBFA8]"
                aria-hidden="true"
              />
              Routes to
            </p>

            <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#2FBFA8]/40 bg-[#1B3A3A] p-3">
              <span
                className="block h-9 w-9 shrink-0 rounded-lg bg-[#DDD6C7]"
                aria-hidden="true"
              />
              <div className="flex-1">
                <p className="text-base font-semibold">Contact Sales</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-white/50">
                  Commercial coordination
                </p>
              </div>
              <span className="rounded-full border border-white/30 px-2 py-0.5 font-mono text-[10px]">
                P3
              </span>
            </div>

            <div className="mt-4 flex gap-1.5" aria-hidden="true">
              <span className="h-[3px] flex-[1.4] rounded-full bg-[#2FBFA8]" />
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className="h-[3px] flex-1 rounded-full bg-white/20"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
