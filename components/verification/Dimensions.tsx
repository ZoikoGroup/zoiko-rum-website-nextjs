import Image from "next/image";

const cards = [
  {
    src: "/images/verify/2.png",
    alt: "Man with glasses in a red sweater working on a laptop",
    dimension: "Dimension 01",
    title: "Identity",
    body: "Confirms the identity evidence or process required for the applicable subject and market.",
    never:
      "Never: document numbers, date of birth, raw documents or provider output on public views.",
    className: "lg:col-span-2",
    height: "lg:h-[215px]",
  },
  {
    src: "/images/verify/3.png",
    alt: "Overhead view of a person working at a laptop with a notebook",
    dimension: "Dimension 02",
    title: "Credentials",
    body: "Checks a defined credential, licence or certification where relevant and supported.",
    never:
      "Never: implying every credential is verified or that a credential guarantees quality.",
    className: "",
    height: "lg:h-[215px]",
  },
  {
    src: "/images/verify/4.png",
    alt: "Modern open office space with exposed ceiling",
    dimension: "Dimension 03",
    title: "Eligibility",
    body: "Defined eligibility facts for a service, jurisdiction, marketplace rule or engagement.",
    never: "Never: framing it as universal legal authorization.",
    className: "",
    height: "lg:h-[215px]",
  },
  {
    src: "/images/verify/5.png",
    alt: "Professional working on a laptop in a blue lounge",
    dimension: "Dimension 04",
    title: "Professional standing",
    body: "Where supported, records defined evidence about current standing.",
    never: "Never: a generic \u201Cgood standing\u201D claim unless evidenced.",
    className: "",
    height: "lg:h-[215px]",
  },
  {
    src: "/images/verify/6.png",
    alt: "Person working on a laptop at a wooden table",
    dimension: "Dimension 05",
    title: "Other approved evidence",
    body: "Future source-controlled dimensions, such as insurance where applicable.",
    never:
      "Never: showing anything that isn\u2019t registered, evidence-backed and labelled.",
    className: "",
    height: "lg:h-[215px]",
  },
] as const;

const questions = [
  "What was checked?",
  "For whom?",
  "For what scope?",
  "Is it current?",
  "What does it not mean?",
] as const;

function DimensionCard({ card }: { card: (typeof cards)[number] }) {
  return (
    <article
      className={`group relative h-[300px] overflow-hidden rounded-[18px] sm:h-[280px] ${card.height} ${card.className}`}
    >
      <Image
        src={card.src}
        alt={card.alt}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/95 via-[#0B1220]/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 px-[13px] pb-[11px]">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#9FD6C8]">
          {card.dimension}
        </p>
        <h3 className="mt-[5px] text-[15px] font-semibold leading-[18px] tracking-[-0.01em] text-white">
          {card.title}
        </h3>
        <p className="mt-[4px] text-[12px] leading-[12px] text-[#E4E8EC]">
          {card.body}
        </p>
        <div className="mt-[7px] border-t border-white/20 pt-[6px]">
          <p className="text-[10px] leading-[11px] text-[#E8C86B]">
            {card.never}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Dimensions() {
  return (
    <section className="w-full bg-[#F4F2EC]">
      <div className="mx-auto w-full max-w-7xl px-5 pb-10 pt-8 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-10">
          <div>
            <div className="flex items-center gap-[8px]">
              <span className="block h-px w-[14px] bg-[#0B5E54]" />
              <a
                href="#"
                className="font-mono text-[7px] font-medium uppercase tracking-[0.14em] text-[#0B5E54]"
              >
                What may be verified
              </a>
            </div>
            <h2 className="mt-[18px] text-[40px] font-semibold leading-[1.02] tracking-[-0.035em] text-[#14181F] sm:text-[45px] lg:text-[54px]">
              Vetting is not one badge.
              <br />
              <span className="text-[#0B5E54]">
                It&rsquo;s defined dimensions.
              </span>
            </h2>
          </div>
          <p className="leading-[24px] text-[#5A616B] lg:pt-[2px]">
            Different professional services can require different evidence.
            ZoikoRum distinguishes the dimensions that matter rather than
            collapsing them into one unexplained score.
          </p>
        </div>

        {/* Cards grid */}
        <div className="mt-[28px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-3">
            <DimensionCard card={cards[0]} />
          </div>
          <div className="lg:col-span-1">
            <DimensionCard card={cards[1]} />
          </div>
          <div className="lg:col-span-1">
            <DimensionCard card={cards[2]} />
          </div>
          <div className="lg:col-span-1">
            <DimensionCard card={cards[3]} />
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <DimensionCard card={cards[4]} />
          </div>
        </div>

        {/* Footer chips */}
        <div className="mt-[16px] flex flex-wrap items-center gap-x-[7px] gap-y-2">
          <span className="mr-[6px] text-[8.5px] text-[#4B525C]">
            Every positive signal answers:
          </span>
          {questions.map((q) => (
            <a
              key={q}
              href="#"
              className="inline-flex h-[24px] items-center rounded-full border border-[#E2E0D8] bg-white px-[11px] text-[9.5px] font-medium text-[#14181F]"
            >
              {q}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
