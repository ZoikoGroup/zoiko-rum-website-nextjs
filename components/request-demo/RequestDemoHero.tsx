import Image from "next/image";
import Link from "next/link";
import Lines from "./Lines";
import DemoRequestForm from "./DemoRequestForm";
import { ShieldIcon, ArrowRightIcon } from "./icons";

const lifecycle = ["Define need", "Discover", "Evaluate", "Authorize", "Contract", "Deliver", "Pay", "Retain"];

const avatars = [
  "/images/request-demo/hero-avatar-1.webp",
  "/images/request-demo/hero-avatar-2.webp",
  "/images/request-demo/hero-avatar-3.webp",
  "/images/request-demo/hero-avatar-4.webp",
];

const eyebrow =
  "flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660]";

export default function RequestDemoHero() {
  return (
    <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-7 px-5 pb-8 pt-10 lg:px-20 lg:pb-4 lg:pt-16">
      {/* Breadcrumb (mobile design only) */}
      <nav aria-label="Breadcrumb" className="lg:hidden">
        <ol className="flex flex-wrap items-center gap-2 text-[13px] leading-[20.15px] text-[#565d67]">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/enterprises">Enterprise</Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-[#141a21]">
            Request a Demo
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-[26px]">
          <div className={eyebrow}>
            <span className="h-px w-[18px] bg-[#0a6660]" />
            <span>Enterprise demo</span>
          </div>

          <h1 className="text-[40px] font-semibold leading-[40px] tracking-[-1.8px] text-[#141a21] lg:text-[63.4px] lg:leading-[63.36px] lg:tracking-[-2.851px]">
            See how governed
            <br />
            professional <br className="lg:hidden" />
            services <br className="hidden lg:block" />
            can <br className="lg:hidden" />
            work <span className="text-[#0a6660]">across</span>
            <br />
            <span className="text-[#0a6660]">your organization.</span>
          </h1>

          <p className="max-w-[620.56px] text-[18px] leading-[27.9px] text-[#565d67]">
            Explore how ZoikoRum can connect
            <br className="lg:hidden" />
            <span className="hidden lg:inline"> </span>
            professional discovery with verification,
            <br />
            policy controls, approvals, contracts,
            <br className="lg:hidden" />
            <span className="hidden lg:inline"> </span>
            payment-state visibility and evidence
            <span className="lg:hidden"> —</span>
            <br className="hidden lg:block" />
            <span className="hidden lg:inline">— </span>
            <br className="lg:hidden" />
            using the enterprise priorities that matter
            <br className="lg:hidden" />
            <span className="hidden lg:inline"> </span>
            to your team.
          </p>

          <div className="flex items-start gap-3 rounded-2xl border border-[#141a21]/[0.07] bg-white px-[18px] py-4">
            <span className="flex h-[18px] w-4 shrink-0 flex-col pt-[2px]">
              <ShieldIcon className="size-4" />
            </span>
            <p className="pr-[18.12px] text-[14px] leading-[21px] text-[#2a313a] lg:whitespace-nowrap lg:pr-0">
              <span className="font-semibold">No commitment.</span> Share only the business
              <br className="lg:hidden" />
              <span className="hidden lg:inline"> </span>
              context needed to route your request. Do
              <br />
              not include confidential client, matter,
              <br className="lg:hidden" />
              <span className="hidden lg:inline"> </span>
              credential or payment information.
            </p>
          </div>

          <div className="flex flex-col gap-[10.01px]">
            <div className={`${eyebrow} lg:h-auto`}>
              <span className="h-px w-[13.78px] shrink-0 bg-[#0a6660] lg:w-[18px]" />
              <span>
                <Lines
                  d={["From sourcing to evidence — in one governed flow"]}
                  m={["From sourcing to evidence — in one", "governed flow"]}
                />
              </span>
            </div>
            <ol aria-label="Governed engagement lifecycle" className="flex flex-wrap items-center gap-y-[6px]">
              {lifecycle.map((step, i) => (
                <li key={step} className="flex items-center">
                  <span className="rounded-full border border-[#e2ddd3] bg-white px-[11px] pb-[5.88px] pt-[5.5px] text-[12.5px] leading-[19.38px] text-[#2a313a]">
                    {step}
                  </span>
                  {i < lifecycle.length - 1 && (
                    <span aria-hidden className="ml-[4.64px] mr-[8px] text-[12px] leading-[18.6px] text-[#6b717a]">
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className="flex items-center gap-[14px]">
            <div className="flex">
              {avatars.map((src, i) => (
                <span
                  key={src}
                  className={`size-11 overflow-clip rounded-[22px] border-[3px] border-[#f6f4ef] bg-[#d9d3c8] ${
                    i < avatars.length - 1 ? "mr-[-10px]" : ""
                  }`}
                >
                  <Image src={src} alt="" width={44} height={44} className="size-full object-cover" />
                </span>
              ))}
            </div>
            <p className="max-w-[190px] text-[13.5px] leading-[18.9px] text-[#565d67] lg:max-w-none">
              <Lines
                d={["For procurement, legal, finance, operations, security and executive teams."]}
                m={["For procurement, legal,", "finance, operations, security", "and executive teams."]}
              />
            </p>
          </div>

          <Link
            href="/enterprises"
            className="flex min-h-[44px] items-center gap-2 py-[10px] text-[15px] font-[520] leading-[23.25px] text-[#141a21]"
          >
            <span>Prefer to explore first? Explore Enterprise</span>
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>

        <DemoRequestForm />
      </div>
    </section>
  );
}
