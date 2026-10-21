import Image from "next/image";
import { ArrowRight } from "lucide-react";

const cards = [
  {
    title: "Identity checked",
    meta: "Individual · this market",
    badge: "Current",
    tone: "current",
    cardClass: "left-[-31px] top-[55px] w-[157px]",
    side: "left",
  },
  {
    title: "Credential checked",
    meta: "[Credential type] · current until [date]",
    badge: "Current",
    tone: "current",
    cardClass: "left-[175px] top-[179px] w-[205px]",
    side: "right",
  },
  {
    title: "Eligibility status",
    meta: "[Service] · [jurisdiction]",
    badge: "Contextual",
    tone: "neutral",
    cardClass: "left-[-51px] top-[310px] w-[157px]",
    side: "left",
  },
  {
    title: "Professional standing",
    meta: "Source not available here",
    badge: "Not established",
    tone: "neutral",
    cardClass: "left-[212px] top-[443px] w-[157px]",
    side: "right",
  },
] as const;

const badgeTone = {
  current: "border-[#BFD9D2] bg-[#DCEBE6] text-[#0B5E54]",
  neutral: "border-[#D5D7D8] bg-white text-[#3C434C]",
} as const;

export default function Verification() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F4F2EC]">
      <div className="mx-auto w-full max-w-7xl px-5 pb-12 pt-[30px] sm:px-8 xl:px-12 xl:pb-[60px]">
        <div className="grid grid-cols-1 gap-12 xl:grid-cols-[minmax(0,1fr)_404px] xl:gap-10">
          {/* Left column */}
          <div>
            <div className="flex items-center gap-[10px]">
              <span className="block h-px w-[25px] bg-[#0B5E54]" />
              <a
                href="#"
                className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#0B5E54]"
              >
                Professional verification
              </a>
            </div>

            <h1 className="mt-[22px] text-[34px] font-semibold leading-[0.9] tracking-[-0.04em] text-[#14181F] sm:text-[56px] lg:text-[72px] xl:text-[92px] xl:leading-[0.89]">
              Show what has
              <br />
              been checked —
              <br />
              <span className="text-[#0B5E54] underline decoration-[#C9DAD4] decoration-[4px] underline-offset-[7px] [text-decoration-skip-ink:none]">
                clearly, accurately
              </span>
              <br />
              and{" "}
              <span className="text-[#0B5E54] underline decoration-[#C9DAD4] decoration-[4px] underline-offset-[7px] [text-decoration-skip-ink:none]">
                currently.
              </span>
            </h1>

            <p className="mt-[22px] max-w-[650px] text-[15px] leading-[26px] text-[#4B525C] sm:text-[17px] sm:leading-[28px]">
              Verification on ZoikoRum is dimension-specific. Depending on your
              services and market, relevant checks may include identity,
              credentials, eligibility or professional standing. Your workspace
              shows what applies, what is complete and what needs attention.
            </p>

            <div className="mt-[22px] flex flex-wrap items-center gap-[18px]">
              <a
                href="#"
                className="inline-flex h-[51px] items-center gap-[10px] rounded-[8px] bg-[#0B6B5E] px-[24px] text-[14px] font-medium text-white shadow-[0_8px_16px_-8px_rgba(11,107,94,0.6)]"
              >
                Resume verification
                <ArrowRight className="h-[13px] w-[13px]" strokeWidth={1.8} />
              </a>
              <a
                href="#"
                className="inline-flex h-[51px] items-center rounded-[8px] border border-[#E2E0D8] bg-white px-[24px] text-[14px] font-medium text-[#14181F]"
              >
                How verification works
              </a>
            </div>

            <div className="mt-[22px] max-w-[497px] rounded-[10px] border border-[#E2E0D8] bg-white px-[15px] py-[13px]">
              <p className="text-[12px] leading-[19px] text-[#4B525C]">
                <span className="font-semibold text-[#14181F]">
                  Verification is not a guarantee.
                </span>{" "}
                It does not guarantee suitability, service quality, buyer
                selection or universal eligibility.
              </p>
            </div>
          </div>

          {/* Right column */}
          <div className="relative mx-auto w-full max-w-[404px] xl:mx-0 xl:mr-[14px] xl:mt-[31px] xl:w-[404px] xl:justify-self-end">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[247px] top-[470px] z-0 hidden select-none text-[360px] font-light leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_#E4E1D8] xl:block"
            >
              04
            </span>

            <div className="relative z-[1] aspect-[404/557] w-full overflow-hidden rounded-[14px] shadow-[0_24px_48px_-24px_rgba(20,24,31,0.4)]">
              <Image
                src="/images/verify/1.png"
                alt="Professional working at a laptop and taking notes"
                fill
                sizes="(min-width: 1280px) 404px, 90vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Desktop overlay cards */}
            {cards.map((card) => (
              <div
                key={card.title}
                className={`absolute z-20 hidden xl:block ${card.cardClass}`}
              >
                <div
                  className={`absolute top-[19px] flex h-[40px] items-center gap-[7px] ${
                    card.side === "left"
                      ? "right-full mr-[10px]"
                      : "left-full ml-[10px] flex-row-reverse"
                  }`}
                >
                  <span className="flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-[#C9DDD7]">
                    <span className="h-[10px] w-[10px] rounded-full bg-[#0B5E54]" />
                  </span>
                  <span className="block h-[40px] w-[31px] shrink-0 bg-[#0B5E54]" />
                </div>

                <div className="rounded-[10px] bg-white px-[11px] pb-[11px] pt-[11px] shadow-[0_12px_28px_-12px_rgba(20,24,31,0.3)]">
                  <p className="whitespace-nowrap text-[13px] font-semibold leading-[16px] text-[#14181F]">
                    {card.title}
                  </p>
                  <p className="mt-[3px] whitespace-nowrap text-[9.5px] leading-[13px] text-[#6B727C]">
                    {card.meta}
                  </p>
                  <span
                    className={`mt-[7px] inline-flex h-[18px] items-center whitespace-nowrap rounded-full border px-[9px] text-[9px] font-medium leading-none ${badgeTone[card.tone]}`}
                  >
                    {card.badge}
                  </span>
                </div>
              </div>
            ))}

            {/* Mobile / tablet stacked cards */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:hidden">
              {cards.map((card) => (
                <div
                  key={`m-${card.title}`}
                  className="rounded-[10px] bg-white px-3 py-3 shadow-[0_12px_28px_-12px_rgba(20,24,31,0.3)]"
                >
                  <p className="text-[13px] font-semibold text-[#14181F]">
                    {card.title}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#6B727C]">
                    {card.meta}
                  </p>
                  <span
                    className={`mt-2 inline-flex h-[18px] items-center rounded-full border px-[9px] text-[9px] font-medium ${badgeTone[card.tone]}`}
                  >
                    {card.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
