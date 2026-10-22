"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import SectionKicker from "./SectionKicker";

const FAQS = [
  {
    question: "What is a ZoikoRum Trust Profile?",
    answer:
      "A Trust Profile shows the approved trust signals behind a professional or firm — what was checked, the scope it applies to, whether it is current, and other permitted marketplace evidence. ZoikoRum does not reduce trust to one unexplained score.",
  },
  {
    question: "Does a Trust Profile mean ZoikoRum guarantees the professional?",
    answer:
      "No. Trust signals support evaluation; they do not guarantee suitability, service quality, outcomes or universal eligibility.",
  },
  {
    question: "Is Trust Profile the same as Verification?",
    answer:
      "No. Verification owns the process and source status. Trust Profile presents the approved public projection of those signals.",
  },
  {
    question: "Are reviews the same as verification?",
    answer:
      "No. Review summaries are owned by Reviews & Reputation. They complement trust where approved and never replace identity, credential or eligibility checks.",
  },
  {
    question: "Can a professional edit their trust status?",
    answer:
      "No. Owners manage presentation and permitted visibility — not trust truth. Some signals can’t be hidden. Corrections go to the source record.",
  },
  {
    question: "Can eligibility vary by location or service?",
    answer:
      "Yes. Eligibility is shown for one service and jurisdiction context. It is never universal legal eligibility and is never extrapolated.",
  },
  {
    question: "Does Professional Membership improve verification?",
    answer:
      "Membership does not rewrite verification or trust signals. Trust remains source-backed and scoped.",
  },
  {
    question: "Why might a trust signal disappear or change?",
    answer:
      "Signals follow the authoritative source. They can need refresh, expire, be restricted, superseded, or become unavailable. Public truth stays authoritative until the source is corrected.",
  },
] as const;

export default function TrustProfileFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="mt-14 w-full border-t border-[#E2DDD3] bg-white py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-4 sm:px-8 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col gap-[18px] lg:col-span-4">
          <SectionKicker label="Questions" />
          <h2 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#141A21] sm:text-[44px] lg:text-[54px]">
            Trust Profile,
            <br />
            <span className="text-[#0A6660]">answered.</span>
          </h2>
          <div className="relative h-[300px] overflow-hidden rounded-[24px] bg-[#D9D3C8]">
            <Image
              src="/images/trust-profile/buyer-reading-trust-5a5a59.png"
              alt="A buyer reading about trust signals"
              fill
              sizes="(max-width: 1024px) 100vw, 411px"
              className="object-cover"
            />
          </div>
          <Link
            href="/verification"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#141A21]"
          >
            Verification
            <ArrowRight className="h-4 w-4 text-[#0A6660]" strokeWidth={1.8} />
          </Link>
        </div>

        <div className="border-t border-[#D3CCBF] lg:col-span-7 lg:col-start-6">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="border-b border-[#E2DDD3]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left"
                >
                  <span className="text-[18px] font-semibold leading-[27.9px] tracking-[-0.01em] text-[#141A21]">
                    {faq.question}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D3CCBF]">
                    <Plus
                      className={`h-4 w-4 text-[#565D67] transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </span>
                </button>
                {isOpen ? (
                  <p className="pr-12 pb-4 text-[14px] leading-[21.7px] text-[#565D67]">
                    {faq.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
