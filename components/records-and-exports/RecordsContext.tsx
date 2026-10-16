import Image from "next/image";

const figures = [
  { src: "/images/records-and-exports/context-connected.webp", w: 800, h: 533, pos: "left-[-33.85%] w-[167.7%]", label: "Connected" },
  { src: "/images/records-and-exports/context-source-linked.webp", w: 1400, h: 798, pos: "left-[-48.01%] w-[196.02%]", label: "Source-linked" },
  { src: "/images/records-and-exports/context-scoped.webp", w: 1400, h: 802, pos: "left-[-47.52%] w-[195.04%]", label: "Scoped" },
  { src: "/images/records-and-exports/context-controlled.webp", w: 800, h: 533, pos: "left-[-33.85%] w-[167.7%]", label: "Controlled" },
];

export default function RecordsContext() {
  return (
    <section
      aria-label="Records in context"
      className="mx-auto mt-[32px] grid w-full max-w-[1440px] grid-cols-2 gap-[14px] px-5 lg:hidden"
    >
      {figures.map((f) => (
        <figure key={f.label} className="relative m-0 h-[200px] overflow-clip rounded-[24px] bg-[#d9d3c8]">
          <Image src={f.src} alt="" width={f.w} height={f.h} className={`absolute top-0 h-full max-w-none ${f.pos}`} />
          <figcaption className="absolute bottom-[11.99px] left-3 rounded-[8px] bg-[#0f151b]/55 px-[9px] pb-[4.77px] pt-[4.5px] font-[family-name:var(--font-geist-mono)] text-[10.5px] uppercase leading-[16.27px] tracking-[0.84px] text-white backdrop-blur-[3px]">
            {f.label}
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
