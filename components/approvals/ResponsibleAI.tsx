import React from "react";
import Image from "next/image";
import { Check, X, ArrowRight } from "lucide-react";

export default function ResponsibleAI() {
  const assistPoints = [
    "Summarizing the decision packet with source links.",
    "Highlighting material changes between versions.",
    "Drafting a rationale for the approver to edit or accept.",
    "Prioritizing the queue using transparent operational factors.",
    "Suggesting missing context before review.",
  ];

  const neverPoints = [
    "Submit an approval, rejection, exception or payment decision as the accountable actor.",
    "Invent policy reasons, authority or evidence.",
    "Conceal uncertainty or omit contradictory sources.",
    "Rank decisions using sensitive traits or opaque criteria.",
    "Override separation-of-duties, delegation or authority constraints.",
  ];

  const bottomCards = [
    { image: "/images/app/16.png", badge: "Right authority" },
    { image: "/images/app/17.png", badge: "Exact version" },
    { image: "/images/app/18.png", badge: "Durable record" },
  ];

  return (
    <section className="w-full bg-[#F6F4EE] px-6 py-16 font-sans text-[#14181F] antialiased md:px-12 md:py-24">
      <div className="mx-auto flex w-full max-w-7xl flex-col">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-6 bg-[#0B6B63]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0B6B63]">
                Responsible AI
              </span>
            </div>

            <h1 className="max-w-3xl text-[40px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-5xl md:text-[56px]">
              AI summarizes.{" "}
              <span className="text-[#0B6B63]">Accountable people decide.</span>
            </h1>
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-2 self-start text-sm font-medium text-[#14181F] transition-colors hover:text-[#0B6B63] md:mb-3 md:w-[32%] md:self-auto"
          >
            AI Transparency
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>

        {/* Image + comparison card */}
        <div className="mb-16 grid w-full grid-cols-1 items-stretch gap-4 lg:mb-20 lg:grid-cols-[1fr_2.05fr]">
          {/* Left image */}
          <div className="relative aspect-[4/3] min-h-[380px] overflow-hidden rounded-[18px] bg-neutral-200 lg:aspect-auto">
            <Image
              src="/images/app/15.png"
              alt="Responsible AI"
              fill
              className="object-cover"
            />
          </div>

          {/* Right card: left half white, right half transparent */}
          <div className="flex flex-col overflow-hidden rounded-[18px] border border-[#E2DED3]">
            <div className="grid flex-1 grid-cols-1 md:grid-cols-2">
              {/* AI may assist with (white) */}
              <div className="bg-white px-6 py-6 sm:px-7">
                <div className="flex items-center gap-2.5 pb-4">
                  <Check
                    className="h-4 w-4 text-[#0B6B63]"
                    strokeWidth={1.75}
                  />
                  <h3 className="text-[15px] font-medium text-[#14181F]">
                    AI may assist with
                  </h3>
                </div>
                <ul className="flex flex-col">
                  {assistPoints.map((point, index) => (
                    <li
                      key={index}
                      className="border-t border-[#EDEAE2] py-3.5 text-[13px] leading-[1.5] text-[#3F4440] first:border-t-0"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* AI must never silently (transparent) */}
              <div className="bg-transparent px-6 py-6 sm:px-7">
                <div className="flex items-center gap-2.5 pb-4">
                  <X className="h-4 w-4 text-[#D14343]" strokeWidth={1.75} />
                  <h3 className="text-[15px] font-medium text-[#14181F]">
                    AI must never silently
                  </h3>
                </div>
                <ul className="flex flex-col">
                  {neverPoints.map((point, index) => (
                    <li
                      key={index}
                      className="border-t border-[#E2DED3] py-3.5 text-[13px] leading-[1.5] text-[#3F4440] first:border-t-0"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Disclosure bar (full width) */}
            <div className="border-t border-[#CFE0DC] bg-[#E3EDEA] px-6 py-4 text-[13px] leading-[1.6] text-[#2F3532] sm:px-7">
              Disclosure: &ldquo;AI-generated summary. Review the source
              contract, policy explanation and evidence before deciding.&rdquo;
              The final action is attributed to the authenticated accountable
              actor.
            </div>
          </div>
        </div>

        {/* Bottom 3 cards (first one wider) */}
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          {bottomCards.map((card, index) => (
            <div
              key={index}
              className="relative flex aspect-[16/10] items-end overflow-hidden rounded-[18px] bg-neutral-200 p-4 lg:aspect-auto lg:h-[320px]"
            >
              <Image
                src={card.image}
                alt={card.badge}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

              <span className="relative z-10 rounded-md bg-white px-3 py-1.5 text-[11px] font-medium text-[#14181F]">
                {card.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
