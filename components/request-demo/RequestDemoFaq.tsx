import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "./icons";
import FaqAccordion, { type FaqItem } from "./RequestDemoFaqAccordion";

// The Figma design only provides the (collapsed) questions; no answer copy exists.
const items: FaqItem[] = [
  { q: { d: ["What can a ZoikoRum enterprise demo cover?"], m: ["What can a ZoikoRum enterprise demo", "cover?"] } },
  { q: { d: ["Who should request a demo?"] } },
  { q: { d: ["Do I need to provide a budget?"] } },
  { q: { d: ["Should I include confidential information?"], m: ["Should I include confidential", "information?"] } },
  {
    q: {
      d: ["Will I be able to choose a meeting time immediately?"],
      m: ["Will I be able to choose a meeting time", "immediately?"],
    },
  },
  {
    q: {
      d: ["Does requesting a demo create a contract or procurement commitment?"],
      m: ["Does requesting a demo create a", "contract or procurement commitment?"],
    },
  },
  {
    q: {
      d: ["Can security or procurement teams join the evaluation?"],
      m: ["Can security or procurement teams join", "the evaluation?"],
    },
  },
  { q: { d: ["What happens after I submit?"] } },
];

export default function RequestDemoFaq() {
  return (
    <section id="faq" className="scroll-mt-40 border-t border-[#e2ddd3] bg-white pb-16 pt-16 lg:pb-[128px] lg:pt-[176px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-20">
        <div className="flex flex-col gap-6 lg:grid lg:h-[528.91px] lg:grid-cols-12 lg:items-start lg:gap-x-6">
          <div className="flex h-[487.31px] flex-col gap-[18px] lg:col-span-4 lg:h-auto">
            <div className="flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660]">
              <span className="h-px w-[18px] bg-[#0a6660]" />
              <span>Questions</span>
            </div>

            <h2 className="pb-[0.54px] text-[34px] font-semibold leading-[35.36px] tracking-[-1.088px] text-[#141a21] lg:pb-0 lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.728px]">
              Before you
              <br />
              <span className="text-[#0a6660]">request a demo.</span>
            </h2>

            <div className="relative h-[300px] shrink-0 overflow-clip rounded-[24px] bg-[#d9d3c8]">
              <Image
                src="/images/request-demo/faq-reader-mobile.webp"
                alt=""
                width={350}
                height={350}
                className="absolute left-0 top-[-8.33%] h-[116.67%] w-full max-w-none object-cover lg:hidden"
              />
              <Image
                src="/images/request-demo/faq-office-desktop.webp"
                alt=""
                width={411}
                height={300}
                className="hidden size-full object-cover lg:block"
              />
            </div>

            <Link
              href="#request-demo-form"
              className="flex min-h-[44px] items-center gap-2 pb-[10.12px] pt-[9.88px] text-[15px] font-[520] leading-[23.25px] text-[#141a21]"
            >
              <span>Back to the form</span>
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>

          <FaqAccordion items={items} />
        </div>
      </div>
    </section>
  );
}
