import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/request-demo/icons";
import RecordsFaqAccordion, { type FaqItem } from "./RecordsFaqAccordion";

// The Figma design only provides the (collapsed) questions; no answer copy exists.
const items: FaqItem[] = [
  { q: { d: ["What are Records & Exports?"] } },
  { q: { d: ["What records can be included?"] } },
  {
    q: {
      d: ["Can I download every record in an engagement?"],
      m: ["Can I download every record in an", "engagement?"],
    },
  },
  { q: { d: ["Are exports legally sufficient evidence?"] } },
  {
    q: {
      d: ["How do I know where an exported record came from?"],
      m: ["How do I know where an exported record", "came from?"],
    },
  },
  {
    q: {
      d: ["What happens when a contract or approval changes?"],
      m: ["What happens when a contract or", "approval changes?"],
    },
  },
  {
    q: {
      d: ["Can professionals export their engagement records?"],
      m: ["Can professionals export their", "engagement records?"],
    },
  },
  {
    q: {
      d: ["Does Records & Exports replace Audit & Reporting?"],
      m: ["Does Records & Exports replace Audit &", "Reporting?"],
    },
  },
  {
    q: {
      d: ["Does AI decide what I am allowed to export?"],
      m: ["Does AI decide what I am allowed to", "export?"],
    },
  },
];

export default function RecordsFaq() {
  return (
    <section
      id="faq"
      className="mt-[64px] scroll-mt-40 border-t border-[#e2ddd3] bg-white py-16 lg:mt-[128px] lg:py-[128px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-20">
        <div className="flex flex-col gap-6 lg:grid lg:h-[586px] lg:grid-cols-12 lg:items-start lg:gap-x-6">
          <div className="flex h-[487.31px] flex-col gap-[18px] lg:col-span-4 lg:h-auto">
            <div className="flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660]">
              <span className="h-px w-[18px] bg-[#0a6660]" />
              <span>Questions</span>
            </div>

            <h2 className="pb-[0.54px] text-[34px] font-semibold leading-[35.36px] tracking-[-1.088px] text-[#141a21] lg:pb-0 lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.728px]">
              <span className="whitespace-nowrap lg:hidden">
                Records &amp;
                <br />
                Exports, <span className="text-[#0a6660]">answered.</span>
              </span>
              <span className="hidden whitespace-nowrap lg:block">
                Records
                <br />
                &amp; Exports,
                <br />
                <span className="text-[#0a6660]">answered.</span>
              </span>
            </h2>

            <div className="relative h-[300px] shrink-0 overflow-clip rounded-[24px] bg-[#d9d3c8]">
              <Image
                src="/images/records-and-exports/faq-reader-mobile.webp"
                alt=""
                width={600}
                height={600}
                className="absolute left-0 top-[-12%] h-[124%] w-full max-w-none lg:hidden"
              />
              <Image
                src="/images/records-and-exports/faq-reader-desktop.webp"
                alt=""
                width={900}
                height={584}
                className="hidden size-full object-cover lg:block"
              />
            </div>

            <Link
              href="/audit-and-reporting"
              className="flex min-h-[44px] items-center gap-2 pb-[10.12px] pt-[9.88px] text-[15px] font-[520] leading-[23.25px] text-[#141a21]"
            >
              <span>Audit &amp; Reporting</span>
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>

          <RecordsFaqAccordion items={items} />
        </div>
      </div>
    </section>
  );
}
