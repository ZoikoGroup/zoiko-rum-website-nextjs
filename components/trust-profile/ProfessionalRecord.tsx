import Image from "next/image";
import SectionKicker from "./SectionKicker";

const CARDS = [
  {
    title: "Completed engagements",
    body: "Approved, privacy-safe summary — only where an authoritative source and rights policy support it.",
    note: "No fabricated count, success rate or client identity.",
    image: "/images/trust-profile/completed-engagement-ef2566.png",
    alt: "A completed engagement",
  },
  {
    title: "Verified outcomes",
    body: "Shown only when the underlying claim and evidence are approved and attributable.",
    note: "Success Stories owns story-level claims and rights.",
    image: "/images/trust-profile/team-celebrating-7ed11e.png",
    alt: "A team celebrating an outcome",
  },
  {
    title: "Engagement records",
    body: "Can support enterprise due diligence through authorized views.",
    note: "No confidential SOW, payment or client data.",
    image: "/images/trust-profile/engagement-records-2c1bd9.png",
    alt: "Engagement records on a laptop",
  },
  {
    title: "Delivery history",
    body: "Complements trust where approved.",
    note: "Never replaces identity, credential or eligibility checks.",
    image: "/images/trust-profile/professional-delivering-7ed11e.png",
    alt: "A professional delivering work",
  },
  {
    title: "Audit-ready evidence",
    body: "Enterprise handoff to authorized evidence and reporting.",
    note: "Trust Profile isn’t an audit-export tool.",
    image: "/images/trust-profile/modern-building-181e0f.png",
    alt: "A modern building",
  },
] as const;

export default function ProfessionalRecord() {
  return (
    <section id="record" className="w-full px-4 py-[72px] sm:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-16">
        <div className="max-w-[737px]">
          <SectionKicker label="Professional record & engagement evidence" className="mb-5" />
          <h2 className="text-[32px] font-semibold leading-[1.04] tracking-[-0.035em] text-[#141A21] sm:text-[44px] lg:text-[54px] lg:leading-[56.16px]">
            A durable history —
            <br />
            <span className="text-[#0A6660]">never fabricated counts.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {CARDS.map((card) => (
            <article
              key={card.title}
              className="overflow-hidden rounded-[22px] border border-[rgba(20,26,33,0.07)] bg-white"
            >
              <div className="relative h-[140px] bg-[#D9D3C8]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 244px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-2 p-4">
                <h3 className="text-[16px] font-semibold leading-[24.8px] text-[#141A21]">
                  {card.title}
                </h3>
                <p className="text-[13.5px] leading-[19.58px] text-[#2A313A]">{card.body}</p>
                <p className="rounded-lg bg-[#F4EAD7] px-2 py-1.5 text-[12.5px] leading-[17.5px] text-[#4A3509]">
                  {card.note}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
