import Image from "next/image";
import Lines from "@/components/request-demo/Lines";

type Card = {
  img: string;
  badge: string;
  badgeClass: string;
  title: string;
  desc: { d: string[]; m: string[] };
};

const cards: Card[] = [
  {
    img: "/images/records-and-exports/changes-sow-v3.webp",
    badge: "Superseded",
    badgeClass: "border-[#e2ddd3] py-[3px] pl-[6px] pr-[9px] text-[#565d67]",
    title: "SOW v3",
    desc: {
      d: ["Kept distinct from the current version —", "never collapsed into one ambiguous", "“document.”"],
      m: ["Kept distinct from the current version — never", "collapsed into one ambiguous “document.”"],
    },
  },
  {
    img: "/images/records-and-exports/changes-sow-v4.webp",
    badge: "Current",
    badgeClass: "justify-center border-[#b9d7d2] bg-[#e1eeeb] p-[18px] text-center text-[#0a6660]",
    title: "SOW v4",
    desc: {
      d: ["The validated source state used for new", "export requests."],
      m: ["The validated source state used for new export", "requests."],
    },
  },
  {
    img: "/images/records-and-exports/changes-export-1.webp",
    badge: "Snapshot",
    badgeClass: "border-[#141a21] bg-[#141a21] py-[3px] pl-[6px] pr-[9px] text-white",
    title: "Export #1 (v4)",
    desc: {
      d: ["Fixed at its request time. Later changes", "never silently rewrite it."],
      m: ["Fixed at its request time. Later changes never", "silently rewrite it."],
    },
  },
  {
    img: "/images/records-and-exports/changes-export-2.webp",
    badge: "Regenerated",
    badgeClass: "border-[#e7d5b3] bg-[#f4ead7] py-[3px] pl-[6px] pr-[9px] text-[#8a5a12]",
    title: "Export #2 (new)",
    desc: {
      d: ["Regeneration creates a new snapshot with", "its own identity."],
      m: ["Regeneration creates a new snapshot with its own", "identity."],
    },
  },
];

export default function RecordsChanges() {
  return (
    <section id="changes" className="mt-[61px] scroll-mt-40 lg:mt-[53px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 lg:gap-[15.5px] lg:px-20">
        <div className="flex flex-col gap-[19.18px] lg:w-[736.66px] lg:gap-5">
          <div className="flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660]">
            <span className="h-px w-[18px] shrink-0 bg-[#0a6660]" />
            <span>Changes &amp; currentness</span>
          </div>
          <h2 className="pb-[0.54px] text-[34px] font-semibold leading-[35.36px] tracking-[-1.19px] text-[#141a21] lg:pb-0 lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.89px]">
            Snapshots, not rewrites.
            <br />
            <span className="text-[#0a6660]">History stays distinct.</span>
          </h2>
        </div>

        <ul className="flex flex-col gap-3 pt-12 lg:flex-row lg:pt-[48.49px]">
          {cards.map((c) => (
            <li
              key={c.title}
              className="flex min-w-px flex-col overflow-clip rounded-[22px] border border-[#141a21]/[0.07] bg-white lg:flex-1"
            >
              <div className="h-[150px] shrink-0 overflow-clip bg-[#d9d3c8]">
                <Image src={c.img} alt="" width={744} height={500} className="size-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-[18px]">
                <span
                  className={`flex w-full items-center rounded-full border text-[12px] font-semibold leading-[18.6px] ${c.badgeClass}`}
                >
                  {c.badge}
                </span>
                <h3 className="mt-[7px] pb-[0.56px] text-[16.5px] font-semibold leading-[25.58px] text-[#141a21]">
                  {c.title}
                </h3>
                <p className="mt-[8.42px] text-[14px] leading-[21px] text-[#565d67]">
                  <Lines d={c.desc.d} m={c.desc.m} />
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="flex h-[41.84px] items-center pb-[0.92px] text-[13.5px] leading-[20.93px] text-[#565d67] lg:h-auto lg:pb-0">
          <span>
            <Lines
              d={["Source-unavailable records are never promoted to current or export-ready because a cached projection exists."]}
              m={["Source-unavailable records are never promoted to current", "or export-ready because a cached projection exists."]}
            />
          </span>
        </p>
      </div>
    </section>
  );
}
