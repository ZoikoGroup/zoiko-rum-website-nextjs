import Image from "next/image";

type Figure = {
  src: string;
  width: number;
  height: number;
  /** Image crop classes: base = mobile, lg: = desktop (percentages from Figma). */
  imgClass: string;
  caption: { d: string; m: string[] };
  captionClass: string;
};

const figures: Figure[] = [
  {
    src: "/images/records-and-exports/practice-find-record.webp",
    width: 984,
    height: 738,
    imgClass:
      "left-[-109.31%] top-0 h-full w-[318.62%] lg:left-0 lg:top-[-7.6%] lg:h-[115.2%] lg:w-full",
    caption: { d: "Find the record", m: ["Find the record"] },
    captionClass: "pb-[8.21px] pl-3 pr-3 pt-[7.07px] lg:pb-[8.14px] lg:pt-[7px]",
  },
  {
    src: "/images/records-and-exports/practice-build-package.webp",
    width: 900,
    height: 640,
    imgClass: "left-[-168.38%] top-0 h-full w-[436.77%] lg:left-[-9.49%] lg:w-[118.99%]",
    caption: { d: "Build the package", m: ["Build the", "package"] },
    captionClass:
      "pb-[8.21px] pl-3 pr-[22.27px] pt-[7.07px] lg:pb-[8.14px] lg:pr-3 lg:pt-[7px]",
  },
  {
    src: "/images/records-and-exports/practice-export-proof.webp",
    width: 1122,
    height: 640,
    imgClass: "left-[-222.45%] top-0 h-full w-[544.89%] lg:left-[-24.22%] lg:w-[148.44%]",
    caption: { d: "Export with proof", m: ["Export", "with proof"] },
    captionClass:
      "pb-[8.21px] pl-3 pr-[14.41px] pt-[7.07px] lg:pb-[8.14px] lg:pr-3 lg:pt-[7px]",
  },
];

export default function RecordsPractice() {
  return (
    <section
      id="practice"
      aria-label="Records in practice"
      className="mx-auto mt-[62px] w-full max-w-[1440px] px-5 lg:mt-[128px] lg:px-20"
    >
      <div className="grid h-[320px] grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)] gap-4">
        {figures.map((f) => (
          <figure
            key={f.src}
            className="relative m-0 h-[320px] min-h-[320px] overflow-clip rounded-[24px] bg-[#d9d3c8]"
          >
            <Image
              src={f.src}
              alt=""
              width={f.width}
              height={f.height}
              sizes="(min-width: 1024px) 560px, 340px"
              className={`absolute max-w-none ${f.imgClass}`}
            />
            <figcaption
              className={`absolute bottom-[14px] left-[14px] rounded-[10px] bg-white/[0.94] text-[13px] font-[540] leading-[20.15px] text-[#141a21] ${f.captionClass}`}
            >
              <span className="whitespace-nowrap lg:hidden">
                {f.caption.m.map((line, i) => (
                  <span key={line}>
                    {i > 0 ? <br /> : null}
                    {line}
                  </span>
                ))}
              </span>
              <span className="hidden whitespace-nowrap lg:inline">{f.caption.d}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
