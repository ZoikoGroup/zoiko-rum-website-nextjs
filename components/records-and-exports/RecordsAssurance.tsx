import Image from "next/image";
import Link from "next/link";

type Card = { title: string[]; body: string[]; pt: string; pb: string };

const cards: Card[] = [
  {
    title: ["Source", "ownership"],
    body: ["Specialist", "domains", "stay", "authoritative;", "Records", "&", "Exports", "never", "becomes", "a", "second", "ledger."],
    pt: "pt-[16.9px]",
    pb: "pb-[17.99px]",
  },
  { title: ["Least", "privilege"], body: ["Role-", "aware", "access", "and", "minimization,", "enforced", "server-", "side."], pt: "pt-[16.9px]", pb: "pb-[101.99px]" },
  { title: ["Export", "history"], body: ["Every", "export", "keeps", "an ID,", "manifest", "and", "requester", "where", "permitted."], pt: "pt-[16.9px]", pb: "pb-[80.99px]" },
  { title: ["Jurisdiction", "aware"], body: ["Availability", "and", "policy", "can", "vary", "by", "market,", "program", "and", "service."], pt: "pt-[16.9px]", pb: "pb-[59.99px]" },
  { title: ["No", "invented", "formats"], body: ["Only", "runtime-", "supported", "export", "profiles", "appear."], pt: "pt-[16.795px]", pb: "pb-[102px]" },
  { title: ["No", "hard-", "coded", "retention"], body: ["Retention", "and", "availability", "come", "from", "the", "source."], pt: "pt-[16.695px]", pb: "pb-[56.21px]" },
  { title: ["Audit", "handoff"], body: ["Audit &", "Reporting", "owns", "timelines", "and", "cross-", "engagement", "analysis."], pt: "pt-[16.895px]", pb: "pb-[84.8px]" },
  { title: ["Assistive", "AI", "only"], body: ["AI may", "explain", "or", "organize;", "it can’t", "grant", "access", "or", "invent", "evidence."], pt: "pt-[16.795px]", pb: "pb-[18px]" },
];

function Stack({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className="block">
          {l}
        </span>
      ))}
    </>
  );
}

/** Mobile-only section (not part of the desktop frame). */
export default function RecordsAssurance() {
  return (
    <section
      id="assurance"
      className="relative mt-[64px] overflow-hidden bg-[#0f151b] py-[64px] lg:hidden"
    >
      <Image
        src="/images/records-and-exports/assurance-bg.webp"
        alt=""
        width={412}
        height={1089}
        className="pointer-events-none absolute inset-0 size-full object-cover opacity-[0.28]"
      />
      <div className="relative mx-auto flex w-full max-w-[1344px] flex-col gap-[64px] px-5">
        <div className="flex flex-col items-start gap-5">
          <div className="flex w-[372px] flex-col gap-[18.86px]">
            <div className="flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#7cc9c0]">
              <span className="h-px w-[18px] shrink-0 bg-[#7cc9c0]" />
              <span>Enterprise assurance</span>
            </div>
            <h2 className="whitespace-nowrap text-[34px] font-semibold leading-[35.36px] tracking-[-1.19px] text-white">
              Auditable, least-
              <br />
              privilege — <span className="text-[#9ed6cf]">and</span>
              <br />
              <span className="text-[#9ed6cf]">honest about its limits.</span>
            </h2>
          </div>
          <Link
            href="/request-demo"
            className="flex min-h-[46px] items-center justify-center rounded-[10px] bg-white px-5 pb-[11.12px] pt-[10.88px] text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-[#141a21]"
          >
            Request a Demo
          </Link>
        </div>

        <div className="grid h-[685.98px] w-full grid-cols-4 grid-rows-[345.59px_328.39px] gap-3">
          {cards.map((c) => (
            <article
              key={c.title.join(" ")}
              className={`flex flex-col items-start gap-[6px] self-start rounded-[18px] border border-[#141a21]/[0.07] bg-[#161f27]/80 px-[18px] ${c.pt} ${c.pb}`}
            >
              <h3 className="whitespace-nowrap text-[16px] font-semibold leading-[24.8px] text-white">
                <Stack lines={c.title} />
              </h3>
              <p className="whitespace-nowrap text-[14px] leading-[21px] text-[#a7b0b8]">
                <Stack lines={c.body} />
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
