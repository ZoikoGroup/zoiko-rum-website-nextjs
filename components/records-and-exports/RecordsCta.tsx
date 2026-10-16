import Image from "next/image";
import Link from "next/link";
import Lines from "@/components/request-demo/Lines";

const cards = [
  { label: "Enterprise", text: "Enterprise Access →", href: "/enterprises" },
  { label: "Demo", text: "Request a Demo →", href: "/request-demo" },
  { label: "Specialist", text: "Audit & Reporting →", href: "/audit-and-reporting" },
];

export default function RecordsCta() {
  return (
    <section
      aria-labelledby="records-cta-heading"
      className="mx-auto mt-[64px] flex w-full max-w-[1440px] flex-col gap-[17.35px] px-5 lg:mt-[0px] lg:gap-[17.42px] lg:px-20"
    >
      <div className="relative flex h-[520px] flex-col items-start overflow-clip rounded-[32px] bg-[#d9d3c8] pl-[26px] pt-[56.22px] lg:pl-14 lg:pt-[153.19px]">
        <Image
          src="/images/records-and-exports/cta-evidence-meeting.webp"
          alt=""
          width={1100}
          height={1170}
          sizes="(min-width: 1024px) 1280px, 490px"
          className="absolute left-[-15.71%] top-0 h-full w-[131.42%] max-w-none lg:left-0 lg:top-[-80.91%] lg:h-[261.82%] lg:w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(15,21,27,0.88)] via-[rgba(15,21,27,0.55)] via-[55%] to-[rgba(15,21,27,0.2)]" />

        <div className="relative flex w-[320px] flex-col items-start lg:w-[608px]">
          <div className="flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#9ed6cf]">
            <span className="h-px w-[18px] shrink-0 bg-[#9ed6cf]" />
            <span>Get started</span>
          </div>

          <h2
            id="records-cta-heading"
            className="mt-[17.68px] whitespace-nowrap pb-[0.54px] text-[34px] font-semibold leading-[35.36px] tracking-[-1.088px] text-white lg:mt-[18.49px] lg:pb-0 lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.728px]"
          >
            Connected records.
            <br />
            <span className="text-[#9ed6cf]">Controlled exports.</span>
          </h2>

          <p className="mt-[17.06px] whitespace-nowrap text-[16.5px] leading-[25.58px] text-white/[0.86] lg:mt-[16.77px]">
            <Lines
              d={["Evaluate how ZoikoRum keeps evidence source-linked, scoped", "and permissioned."]}
              m={["Evaluate how ZoikoRum keeps evidence", "source-linked, scoped and permissioned."]}
            />
          </p>

          <div className="mt-[19.18px] flex w-full flex-col gap-[10px] lg:mt-[19.19px] lg:flex-row">
            {cards.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="flex flex-col gap-[3px] rounded-[14px] border border-white/25 bg-[rgba(15,21,27,0.5)] p-[14px] backdrop-blur-[3px] lg:min-w-px lg:flex-1 lg:gap-[2.99px]"
              >
                <span className="font-[family-name:var(--font-geist-mono)] text-[10.5px] uppercase leading-[16.27px] tracking-[1.05px] text-[#9ed6cf]">
                  {c.label}
                </span>
                <span className="text-[15.5px] font-semibold leading-6 text-white">{c.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <p className="mx-auto w-full max-w-[751.84px] whitespace-nowrap text-center text-[13.5px] leading-[20.93px] text-[#565d67]">
        <Lines
          d={[
            "An export is a scoped package of authorized ZoikoRum records and does not by itself establish legal, regulatory or",
            "evidentiary sufficiency in every jurisdiction or proceeding. Availability depends on engagement, role and implemented",
            "capabilities.",
          ]}
          m={[
            "An export is a scoped package of authorized ZoikoRum",
            "records and does not by itself establish legal, regulatory or",
            "evidentiary sufficiency in every jurisdiction or proceeding.",
            "Availability depends on engagement, role and implemented",
            "capabilities.",
          ]}
        />
      </p>
    </section>
  );
}
