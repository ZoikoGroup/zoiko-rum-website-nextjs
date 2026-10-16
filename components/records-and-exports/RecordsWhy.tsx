import Image from "next/image";
import type { ReactNode } from "react";
import Lines from "@/components/request-demo/Lines";

type Card = {
  title: { d: string[]; m: string[] };
  desc: { d: string[]; m: string[] };
  chip: { d: string[]; m: string[] };
  img: string;
  imgW: number;
  imgH: number;
  /** Image placement inside the 150px photo band (mobile, then lg:). */
  imgClass: string;
  /** Mobile only: extra space above the chip row (Figma "Emphasis:margin" padding). */
  chipPad?: string;
  icon: ReactNode;
};

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 20 20",
  fill: "none",
  stroke: "#0A6660",
  strokeWidth: 1.33333,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const cards: Card[] = [
  {
    title: { d: ["Connected records"], m: ["Connected", "records"] },
    desc: {
      d: ["Bring material engagement records", "together without detaching them from", "the source systems that own them."],
      m: ["Bring", "material", "engagement", "records", "together", "without", "detaching", "them", "from", "the", "source", "systems", "that", "own", "them."],
    },
    chip: { d: ["Source-domain + version chips"], m: ["Source-", "domain", "+", "version", "chips"] },
    img: "/images/records-and-exports/why-records-desk.webp",
    imgW: 640,
    imgH: 491,
    imgClass: "h-full w-[238.34%] left-[-69.17%] top-0 lg:h-[158.11%] lg:w-full lg:left-0 lg:top-[-29.05%]",
    icon: (
      <svg {...iconProps}>
        <path d="M8.33402 11.6666C8.64418 11.9816 9.01389 12.2317 9.42163 12.4024C9.82936 12.5731 10.267 12.661 10.709 12.661C11.1511 12.661 11.5887 12.5731 11.9964 12.4024C12.4041 12.2317 12.7739 11.9816 13.084 11.6666L15.584 9.16662C16.2139 8.53673 16.5678 7.68242 16.5678 6.79162C16.5678 5.90082 16.2139 5.04651 15.584 4.41662C14.9541 3.78673 14.0998 3.43286 13.209 3.43286C12.3182 3.43286 11.4639 3.78673 10.834 4.41662L10.0007 5.24995M11.6674 8.33328C11.3572 8.01834 10.9875 7.76822 10.5797 7.5975C10.172 7.42678 9.73439 7.33886 9.29235 7.33886C8.85032 7.33886 8.4127 7.42678 8.00496 7.5975C7.59722 7.76822 7.22751 8.01834 6.91735 8.33328L4.41735 10.8333C3.78746 11.4632 3.43359 12.3175 3.43359 13.2083C3.43359 14.0991 3.78746 14.9534 4.41735 15.5833C5.04724 16.2132 5.90155 16.567 6.79235 16.567C7.68315 16.567 8.53746 16.2132 9.16735 15.5833L10.0007 14.75" />
      </svg>
    ),
  },
  {
    title: { d: ["Source lineage"], m: ["Source", "lineage"] },
    desc: {
      d: ["See where each record came from, when", "it was current and which governed object", "it references."],
      m: ["See", "where", "each", "record", "came", "from,", "when", "it was", "current", "and", "which", "governed", "object", "it", "references."],
    },
    chip: { d: ["Lineage drawer"], m: ["Lineage", "drawer"] },
    img: "/images/records-and-exports/why-lineage-laptop.webp",
    imgW: 640,
    imgH: 427,
    imgClass: "h-full w-[274.39%] left-[-87.2%] top-0 lg:h-[137.33%] lg:w-full lg:left-0 lg:top-[-18.67%]",
    icon: (
      <svg {...iconProps}>
        <path d="M2.5 10.8333L10 15L17.5 10.8333M10 2.5L17.5 6.66667L10 10.8333L2.5 6.66667L10 2.5Z" />
      </svg>
    ),
  },
  {
    title: { d: ["Scoped packages"], m: ["Scoped", "packages"] },
    desc: {
      d: ["Select the evidence needed for a defined", "purpose instead of downloading", "everything by default."],
      m: ["Select", "the", "evidence", "needed", "for a", "defined", "purpose", "instead", "of", "downloading", "everything", "by", "default."],
    },
    chip: { d: ["Package Builder"], m: ["Package", "Builder"] },
    img: "/images/records-and-exports/why-colleagues.webp",
    imgW: 640,
    imgH: 429,
    imgClass: "h-full w-[272.73%] left-[-86.36%] top-0 lg:h-[138.17%] lg:w-full lg:left-0 lg:top-[-19.09%]",
    icon: (
      <svg {...iconProps}>
        <path d="M10.0007 16.6666L16.6673 13.3333V6.66659L10.0007 3.33325L3.33398 6.66659V13.3333L10.0007 16.6666ZM3.33398 6.66659L10.0007 9.99992M16.6673 6.66659L10.0007 9.99992M10.0007 16.6666V9.99992" />
      </svg>
    ),
  },
  {
    title: { d: ["Controlled delivery"], m: ["Controlled", "delivery"] },
    desc: {
      d: ["Validate permission, exclusions and", "export profile before a file is generated or", "retrieved."],
      m: ["Validate", "permission,", "exclusions", "and", "export", "profile", "before", "a file", "is", "generated", "or", "retrieved."],
    },
    chip: { d: ["Validation + manifest + Export Center"], m: ["Validation", "+", "manifest", "+", "Export", "Center"] },
    img: "/images/records-and-exports/why-manifest-laptop.webp",
    imgW: 640,
    imgH: 457,
    imgClass: "h-full w-[256.14%] left-[-78.07%] top-0 lg:h-[147.12%] lg:w-full lg:left-0 lg:top-[-23.56%]",
    chipPad: "max-lg:pt-[46.73px]",
    icon: (
      <svg {...iconProps}>
        <path d="M9.99935 3.33325V12.4999M13.7493 8.74992L9.99935 12.4999L6.24935 8.74992M4.16602 15.8333H15.8327" />
      </svg>
    ),
  },
];

export default function RecordsWhy() {
  return (
    <section id="why" className="mt-[64px] scroll-mt-40 lg:mt-[55px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 px-5 lg:px-20">
        <div className="flex w-[372px] max-w-full flex-col gap-[18.87px] lg:w-[736.66px] lg:gap-5">
          <div className="flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660]">
            <span className="h-px w-[18px] shrink-0 bg-[#0a6660]" />
            <span>Why it matters</span>
          </div>
          <h2 className="whitespace-nowrap text-[34px] font-semibold leading-[35.36px] tracking-[-1.19px] text-[#141a21] lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.89px]">
            <span className="lg:hidden">
              Evidence without
              <br />
              the scramble —
              <br />
              <span className="text-[#0a6660]">or the theater.</span>
            </span>
            <span className="hidden lg:inline">
              Evidence without the
              <br />
              scramble — <span className="text-[#0a6660]">or the theater.</span>
            </span>
          </h2>
        </div>

        <div className="flex items-stretch justify-center gap-3">
          {cards.map((c) => (
            <article
              key={c.title.d[0]}
              className="flex min-w-px flex-1 flex-col gap-[10px] overflow-clip rounded-[22px] border border-[#141a21]/[0.07] bg-white shadow-[0_1px_2px_0_rgba(15,21,27,0.04),0_18px_40px_-28px_rgba(15,21,27,0.22)]"
            >
              <div className="relative h-[150px] w-full shrink-0 overflow-clip bg-[#d9d3c8]">
                <Image
                  src={c.img}
                  alt=""
                  width={c.imgW}
                  height={c.imgH}
                  sizes="(min-width: 1024px) 311px, 200px"
                  className={`pointer-events-none absolute max-w-none ${c.imgClass}`}
                />
              </div>
              <div className="flex flex-1 flex-col items-start gap-[10px] px-[22px] pb-[22px]">
                <div className="h-[38px] w-[60px] shrink-0">
                  <span className="flex size-[60px] -translate-y-[22px] items-center justify-center rounded-[16px] border-4 border-white bg-[#e1eeeb] px-1 py-5">
                    {c.icon}
                  </span>
                </div>
                <h3 className="text-[17px] font-semibold leading-[26.35px] text-[#141a21] max-lg:whitespace-nowrap">
                  <Lines d={c.title.d} m={c.title.m} />
                </h3>
                <p className="text-[14px] leading-[21px] text-[#565d67] max-lg:whitespace-nowrap">
                  <Lines d={c.desc.d} m={c.desc.m} />
                </p>
                <div className={`mt-auto w-full ${c.chipPad ?? ""} lg:pt-0`}>
                  <div className="w-full whitespace-nowrap border-t border-[#e2ddd3] pt-[10px] font-[family-name:var(--font-geist-mono)] text-[10.5px] leading-[16.27px] tracking-[0.63px] text-[#2a313a]">
                    <Lines d={c.chip.d} m={c.chip.m} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
