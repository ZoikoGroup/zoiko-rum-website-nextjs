import Image from "next/image";

const CARDS = [
  {
    tag: "DISCOVERY",
    title: "Connect discovery to engagement",
    text: "Help people find professional expertise and carry it into structured work without losing context.",
    src: "/images/careers/15.png",
    alt: "Man in a suit working at a desk in a loft office",
    cls: "lg:col-start-1 lg:col-span-6 lg:row-start-1 lg:row-span-6",
    large: true,
  },
  {
    tag: "TRUST",
    title: "Make trust interpretable",
    text: "Explicit, source-qualified trust signals instead of one unexplained badge.",
    src: "/images/careers/16.png",
    alt: "Man with a headset sitting in a green office",
    cls: "lg:col-start-7 lg:col-span-6 lg:row-start-1 lg:row-span-3",
    large: false,
  },
  {
    tag: "CONTRACTS",
    title: "Keep scope operational",
    text: "Scope, milestones and changes connected to the engagement.",
    src: "/images/careers/17.png",
    alt: "Colleagues working in a blue-toned office",
    cls: "lg:col-start-7 lg:col-span-6 lg:row-start-4 lg:row-span-3",
    large: false,
  },
  {
    tag: "AUTHORITY",
    title: "Make authority visible",
    text: "Accountable approvals inside the workflow.",
    src: "/images/careers/18.png",
    alt: "Team working in a brick-walled office",
    cls: "lg:col-start-1 lg:col-span-4 lg:row-start-7 lg:row-span-3",
    large: false,
  },
  {
    tag: "PAYMENTS",
    title: "Connect payment to work",
    text: "Payment state tied to milestones where supported.",
    src: "/images/careers/19.png",
    alt: "Colleagues meeting beside large windows",
    cls: "lg:col-start-5 lg:col-span-4 lg:row-start-7 lg:row-span-3",
    large: false,
  },
  {
    tag: "RECORDS",
    title: "Durable engagement records",
    text: "Versions, decisions and actions that remain.",
    src: "/images/careers/20.png",
    alt: "Man working at a laptop in a dark industrial office",
    cls: "lg:col-start-9 lg:col-span-4 lg:row-start-7 lg:row-span-3",
    large: false,
  },
  {
    tag: "RESPONSIBLE TECHNOLOGY",
    title: "AI assists, people decide",
    text: "Accountable actors decide in consequential workflows.",
    src: "/images/careers/21.png",
    alt: "Smiling bearded man in a bright office",
    cls: "lg:col-start-1 lg:col-span-4 lg:row-start-10 lg:row-span-3",
    large: false,
  },
  {
    tag: "GLOBAL CONTEXT",
    title: "Cross-border, jurisdiction-aware",
    text: "A platform designed for cross-border professional services with jurisdiction-aware controls.",
    src: "/images/careers/22.png",
    alt: "Modern meeting room with large windows",
    cls: "lg:col-start-5 lg:col-span-8 lg:row-start-10 lg:row-span-3",
    large: false,
  },
] as const;

export default function WorkMatters() {
  return (
    <section id="why-the-work-matters" className="w-full bg-[#F7F5F0] font-sans text-[#14201C]">
      <div className="mx-auto max-w-[1440px] px-6 py-10 sm:px-10 lg:px-[44px]">
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#0B5E55] sm:text-sm">
          <span className="block h-px w-6 bg-[#0B5E55]" />
          Why the work matters
        </p>

        <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-[560px] text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[48px] lg:text-[54px]">
            Help build a governed marketplace{" "}
            <span className="text-[#0B5E55]">for professional services.</span>
          </h2>
          <p className="max-w-[300px] text-sm leading-relaxed text-[#4B5650] sm:text-base">
            The product problems behind the work — described from approved
            ZoikoRum product context, not invented culture claims.
          </p>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[repeat(12,44px)]">
          {CARDS.map((c) => (
            <li
              key={c.title}
              className={`relative min-h-[200px] overflow-hidden rounded-2xl text-white lg:min-h-0 ${c.cls}`}
            >
              <Image
                src={c.src}
                alt={c.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0E1B24]/95 via-[#0E1B24]/50 to-[#0E1B24]/5"
                aria-hidden="true"
              />
              <div className="absolute inset-x-4 bottom-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5FD0C0]">
                  {c.tag}
                </p>
                <h3
                  className={`mt-1 font-semibold leading-tight ${
                    c.large ? "text-xl" : "text-base"
                  }`}
                >
                  {c.title}
                </h3>
                <p className="mt-1 text-sm leading-snug text-white/80">
                  {c.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
