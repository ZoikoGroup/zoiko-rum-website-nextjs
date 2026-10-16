import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info, Search } from "lucide-react";

const CHIPS = [
  "Strategy & Consulting",
  "Technology & AI",
  "Finance & Accounting",
  "Legal & Compliance",
  "Marketing & Growth",
  "Design & Creative",
  "People & HR",
  "Engineering & Architecture",
] as const;

const TILES = [
  {
    label: "Strategy & Consulting",
    src: "/images/browse/1.png",
    position: "col-start-1 row-start-1 row-span-5",
  },
  {
    label: "Finance & Accounting",
    src: "/images/browse/2.png",
    position: "col-start-2 row-start-1 row-span-4 mt-6",
  },
  {
    label: "Marketing & Growth",
    src: "/images/browse/3.png",
    position: "col-start-3 row-start-1 row-span-6",
  },
  {
    label: "People & HR",
    src: "/images/browse/4.png",
    position: "col-start-4 row-start-1 row-span-4 mt-4",
  },
  {
    label: "Technology & AI",
    src: "/images/browse/5.png",
    position: "col-start-1 row-start-6 row-span-4",
  },
  {
    label: "Legal & Compliance",
    src: "/images/browse/6.png",
    position: "col-start-2 row-start-5 row-span-5",
  },
  {
    label: "Design & Creative",
    src: "/images/browse/7.png",
    position: "col-start-3 row-start-7 row-span-3",
  },
  {
    label: "Engineering & Architecture",
    src: "/images/browse/8.png",
    position: "col-start-4 row-start-5 row-span-5",
  },
] as const;

const FLOW = [
  {
    tag: "CATEGORY",
    title: "A broad discipline",
    text: "A broad professional-services discipline.",
    example: "e.g., Finance & Accounting",
    src: "/images/browse/9.png",
    round: "rounded-lg",
  },
  {
    tag: "SERVICE",
    title: "Specific work",
    text: "A specific type of professional work or capability.",
    example: "e.g., FP&A",
    src: "/images/browse/10.png",
    round: "rounded-lg",
  },
  {
    tag: "PROFESSIONAL OR FIRM",
    title: "The provider",
    text: "The provider you can evaluate and engage.",
    example: "e.g., an example advisor",
    src: "/images/browse/11.png",
    round: "rounded-full",
  },
] as const;

export default function ExploreCategories() {
  return (
    <section className="w-full bg-[#F7F5F0] font-sans text-[#14201C]">
      <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:px-[50px] lg:py-[40px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:gap-12">
          <div>
            <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0F5C4D]">
              <span className="block h-px w-6 bg-[#0F5C4D]" />
              Professional service categories
            </p>

            <h1 className="mt-5 max-w-[560px] text-[44px] font-medium leading-[1.05] tracking-[-0.04em] sm:text-[56px] lg:text-[64px]">
              Explore professional expertise
              <br />
              <span className="text-[#0F6B58]">by category.</span>
            </h1>

            <p className="mt-6 max-w-[520px] text-[15px] leading-[1.7] text-[#3C4A44]">
              Browse the disciplines available across ZoikoRum, then move into
              the services and professionals that fit your need. Professional
              eligibility, regulated-service availability and marketplace supply
              can vary by service and jurisdiction.
            </p>

            <label
              htmlFor="category-search"
              className="mt-7 block text-[12px] font-semibold text-[#14201C]"
            >
              Search categories
            </label>
            <div className="mt-2 flex max-w-[560px] items-center gap-3 rounded-xl border border-[#E3E1D8] bg-white py-1.5 pl-4 pr-1.5">
              <Search
                className="h-4 w-4 shrink-0 text-[#6B746F]"
                aria-hidden="true"
              />
              <input
                id="category-search"
                type="search"
                placeholder="e.g., Technology & AI, Finance & Accounting, Legal & Compliance"
                className="min-w-0 flex-1 bg-transparent text-[13px] text-[#14201C] outline-none placeholder:text-[#6B746F]"
              />
              <Link
                href="#"
                className="shrink-0 rounded-lg bg-[#0F6B58] px-5 py-3 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
              >
                Browse categories
              </Link>
            </div>

            <ul className="mt-5 flex max-w-[560px] flex-wrap gap-2">
              {CHIPS.map((chip) => (
                <li key={chip}>
                  <Link
                    href="#"
                    className="inline-block rounded-full border border-[#D9D7CE] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#14201C] transition-colors hover:bg-[#EDEBE3]"
                  >
                    {chip}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Link
                href="#"
                className="inline-flex rounded-lg border border-[#D9D7CE] bg-white px-5 py-3 text-[13px] font-semibold transition-colors hover:bg-[#EDEBE3]"
              >
                Browse services
              </Link>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-[13px] text-[#14201C] transition-opacity hover:opacity-80"
              >
                Not sure where your need fits? Post a requirement
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#0F6B58]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4 lg:grid-rows-[repeat(9,minmax(0,42px))] lg:gap-x-3 lg:gap-y-2">
            {TILES.map((tile) => (
              <li
                key={tile.label}
                className={`relative aspect-[3/4] overflow-hidden rounded-2xl lg:aspect-auto ${tile.position}`}
              >
                <Image
                  src={tile.src}
                  alt={tile.label}
                  fill
                  sizes="(min-width: 1024px) 12vw, 25vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute inset-x-3 bottom-3 text-[11px] font-semibold leading-tight text-white">
                  {tile.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 rounded-[24px] bg-white px-6 py-6 shadow-[0_8px_30px_rgba(20,32,28,0.05)] sm:px-8">
          <ol className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {FLOW.map((step, index) => (
              <li key={step.tag} className="contents">
                <div className="flex items-center gap-3">
                  <div
                    className={`relative h-[40px] w-[40px] shrink-0 overflow-hidden ${step.round}`}
                  >
                    <Image
                      src={step.src}
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#0F5C4D]">
                      {step.tag}
                    </p>
                    <h3 className="mt-0.5 text-[15px] font-semibold">
                      {step.title}
                    </h3>
                    <p className="mt-0.5 max-w-[200px] text-[11px] leading-snug text-[#5A6560]">
                      {step.text}
                    </p>
                    <span className="mt-2 inline-block rounded-full bg-[#EEF0E6] px-2.5 py-1 text-[10px] text-[#3C4A44]">
                      {step.example}
                    </span>
                  </div>
                </div>
                {index < FLOW.length - 1 ? (
                  <ArrowRight
                    className="mx-auto hidden h-4 w-4 text-[#6B746F] md:block"
                    aria-hidden="true"
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-4 flex items-center gap-2 text-[11px] text-[#5A6560]">
          <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Category classification does not replace professional verification or
          eligibility checks.
        </p>
      </div>
    </section>
  );
}
