import Image from "next/image";
import Link from "next/link";
import Lines from "@/components/request-demo/Lines";
import { ArrowRightIcon } from "@/components/request-demo/icons";

const mono = "font-[family-name:var(--font-geist-mono)]";

const records = [
  { title: "Agreement · SOW v4", meta: "Contracts · current", badge: "Current", restricted: false },
  { title: "Approval decision · budget", meta: "Approval Workflows · approved", badge: "Approved", restricted: false },
  { title: "Milestone 2 evidence", meta: "Milestones · accepted submission v2", badge: "Current", restricted: false },
  { title: "Restricted record", meta: "View-only · excluded by policy", badge: "Restricted", restricted: true },
];

const chips = ["Agreement", "Approval decision", "Milestone 2 evidence", "Audit event"];

const features = [
  "Source-linked records",
  "Permission-aware packaging",
  "Explicit exclusions",
  "Controlled export history",
];

function Check() {
  return (
    <svg aria-hidden width="13" height="13" viewBox="0 0 13 13" fill="none" className="size-[13px]">
      <path d="M2.70833 6.77083L5.14583 9.20833L10.2917 4.0625" stroke="white" strokeWidth="1.08" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function RecordsHero() {
  return (
    <section id="top" className="w-full">
      <div className="relative overflow-hidden bg-[#d9d3c8] lg:h-[726px] lg:w-full lg:bg-transparent">
        {/* Desktop background (full width) */}
        <div className="absolute inset-y-0 left-0 hidden bg-[#d9d3c8] lg:right-0 lg:block">
          <Image
            src="/images/records-and-exports/hero-desktop-bg.webp"
            alt=""
            width={1600}
            height={900}
            priority
            className="size-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(-23.464018756488514deg, rgba(15,21,27,0.55) 44.716%, rgba(15,21,27,0.12) 1.0466%, rgba(15,21,27,0.25) 3.8121%, rgba(15,21,27,0.9) 38.609%)",
            }}
          />
        </div>

        {/* Mobile background */}
        <div aria-hidden className="absolute inset-0 overflow-clip lg:hidden">
          <div className="absolute left-0 top-[-9.95px] h-[1268.69px] w-full overflow-hidden">
            <Image
              src="/images/records-and-exports/hero-mobile-bg.webp"
              alt=""
              width={1400}
              height={932}
              priority
              className="absolute left-[-185.91%] top-0 h-full w-[471.82%] max-w-none"
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(15,21,27,0.55) 0%, rgba(15,21,27,0.12) 34%, rgba(15,21,27,0.25) 58%, rgba(15,21,27,0.9) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(255,255,255,0.06) 1.25%, rgba(255,255,255,0) 1.25%), linear-gradient(90deg, rgba(255,255,255,0.06) 1.25%, rgba(255,255,255,0) 1.25%)",
              maskImage: "linear-gradient(180deg, #000, transparent 70%)",
              WebkitMaskImage: "linear-gradient(180deg, #000, transparent 70%)",
            }}
          />
        </div>

        {/* Desktop underline bar */}
        <div className="absolute left-[calc(50%+5.4px)] top-[422px] hidden h-[8.03px] w-[1202.86px] -translate-x-1/2 rounded-[4px] bg-[#9ed6cf] lg:block" />

        <div className="relative px-5 pb-10 pt-5 lg:static lg:p-0">
          <nav aria-label="Breadcrumb" className="lg:hidden">
            <ol className="flex flex-wrap items-center gap-2 text-[13px] leading-[20.15px] text-white/80">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/contracts-and-controls">Contracts &amp; Controls</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white">
                Records &amp; Exports
              </li>
            </ol>
          </nav>

          <div className="flex flex-col gap-6 lg:block">
            <div className="flex flex-col gap-[22px] lg:block">
              <div
                className={`${mono} flex items-center gap-[10px] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#9ed6cf] lg:absolute lg:left-[calc(50%+15.5px)] lg:top-[107px] lg:w-[1223px] lg:-translate-x-1/2 lg:justify-center`}
              >
                <span className="h-px w-[18px] bg-[#9ed6cf]" />
                <span>Records &amp; Exports</span>
              </div>

              <h1 className="h-[124.08px] text-[44px] font-semibold leading-[41.36px] tracking-[-2.2px] text-white lg:absolute lg:left-[calc(50%-0.5px)] lg:top-[136px] lg:h-auto lg:w-max lg:-translate-x-1/2 lg:whitespace-nowrap lg:text-center lg:text-[70px] lg:leading-[83.92px] lg:tracking-[-4.464px]">
                Keep the engagement
                <br className="lg:hidden" />
                <span className="hidden lg:inline"> </span>
                record connected —
                <span className="block text-[#9ed6cf]">
                  <span className="relative inline-block whitespace-nowrap">
                    export only what you’re authorized to use.
                    <span className="absolute -bottom-[4.38px] left-0 right-0 h-[3.95px] rounded-[4px] bg-[#9ed6cf] lg:hidden" />
                  </span>
                </span>
              </h1>

              <p className="whitespace-pre text-[18.5px] leading-[28.68px] text-white/[0.88] lg:absolute lg:left-[calc(50%+16px)] lg:top-[483px] lg:w-[1050px] lg:-translate-x-1/2 lg:text-center">
                <Lines
                  d={[
                    "ZoikoRum brings permitted contracts, approvals, delivery evidence, control decisions and other engagement records into",
                    "one source-linked  view, then lets authorized teams build scoped evidence packages and controlled exports without",
                    "losing provenance.",
                  ]}
                  m={[
                    "ZoikoRum brings permitted contracts, approvals,",
                    "delivery evidence, control decisions and other",
                    "engagement records into one source-linked view,",
                    "then lets authorized teams build scoped evidence",
                    "packages and controlled exports without losing",
                    "provenance.",
                  ]}
                />
              </p>

              <div className="flex flex-col items-start gap-[10px] lg:absolute lg:left-[calc(50%+37px)] lg:top-[604px] lg:-translate-x-1/2 lg:flex-row">
                <Link
                  href="/enterprises"
                  className="flex min-h-[46px] w-full items-center justify-center gap-[10px] rounded-[10px] bg-white px-5 pb-[11.12px] pt-[10.88px] text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-[#141a21] lg:w-auto"
                >
                  <span>Explore Enterprise</span>
                  <ArrowRightIcon className="size-4" />
                </Link>
                <Link
                  href="/request-demo"
                  className="flex min-h-[46px] w-full items-center justify-center rounded-[10px] border border-[#3a4651] px-5 pb-[10.12px] pt-[9.88px] text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-white lg:w-auto"
                >
                  Request a Demo
                </Link>
                <Link
                  href="#"
                  className="flex min-h-[44px] items-center gap-2 pb-[10.12px] pt-[9.88px] text-[15px] font-[520] leading-[23.25px] text-white lg:hidden"
                >
                  <span>See how records &amp; exports work</span>
                  <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" className="size-4">
                    <path d="M3.33333 8H12.6667M8.66667 12L12.6667 8L8.66667 4" stroke="#9ED6CF" strokeWidth="1.06667" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Mobile-only example records workspace */}
            <div className="relative flex flex-col gap-[10px] rounded-[22px] border border-white/70 bg-white/[0.93] p-[18px] shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.4)] backdrop-blur-[9px] lg:hidden">
              <div className="pb-[2px]">
                <p className={`${mono} py-[2.6px] text-[10.5px] uppercase leading-[16.27px] tracking-[1.05px] text-[#6b717a]`}>
                  Records workspace · synthetic example
                </p>
              </div>
              {records.map((r) => (
                <div
                  key={r.title}
                  className={`flex items-center gap-1 rounded-[8px] px-[6px] py-[9px] ${r.restricted ? "" : "border-b border-dashed border-[#e2ddd3]"}`}
                >
                  <span
                    className={`flex h-[60px] w-[34px] shrink-0 items-center justify-center rounded-[6px] border ${
                      r.restricted ? "border-dashed border-[#d3ccbf] bg-[#efece5]" : "border-[#0a6660] bg-[#0a6660]"
                    }`}
                  >
                    <Check />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-[2.5px] pb-[1.42px] pr-[6px]">
                    <p className="text-[13.5px] font-semibold leading-[20.93px] text-[#141a21]">{r.title}</p>
                    <p className={`${mono} text-[10.5px] leading-[16.27px] text-[#565d67]`}>{r.meta}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border py-[3px] pr-[9px] text-[12px] font-semibold leading-[18.6px] ${
                      r.restricted
                        ? "border-[#e2ddd3] pl-3 text-[#565d67]"
                        : `border-[#b9d7d2] bg-[#e1eeeb] text-[#0a6660] ${r.badge === "Approved" ? "pl-3" : "pl-[6px]"}`
                    }`}
                  >
                    {r.badge}
                  </span>
                </div>
              ))}
              <div className="flex min-h-[79.63px] flex-wrap content-center items-center gap-x-2 gap-y-2 rounded-[12px] bg-[#141a21] p-3">
                <p className="w-[148.33px] text-[13px] font-semibold leading-[20.15px] text-white">Package tray · 4 records</p>
                {chips.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-white/25 px-[9px] py-[3px] text-[11.5px] leading-[17.83px] text-[#dce2e7]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-white/[0.22] pt-[18px] lg:hidden">
              <ul className="flex flex-wrap gap-x-[22px] gap-y-[7px]">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 pb-[0.92px] text-[13.5px] leading-[20.93px] text-white/85">
                    <span className="size-[6px] rounded-[3px] bg-[#9ed6cf]" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
