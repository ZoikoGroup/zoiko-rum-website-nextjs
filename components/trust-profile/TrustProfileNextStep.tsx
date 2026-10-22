import Image from "next/image";
import Link from "next/link";
import SectionKicker from "./SectionKicker";

const ACTIONS = [
  {
    tag: "Discover",
    label: "Find professionals →",
    href: "/find-professionals",
  },
  {
    tag: "Inspect",
    label: "View professional profile →",
    href: "#",
  },
  {
    tag: "Professionals",
    label: "Manage verification →",
    href: "/verification",
  },
] as const;

export default function TrustProfileNextStep() {
  return (
    <section className="w-full px-4 pt-[72px] pb-16 sm:px-8 lg:pb-32">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6">
        <div className="relative overflow-hidden rounded-[32px] bg-[#D9D3C8]">
          <div className="relative min-h-[420px] sm:min-h-[520px]">
            <Image
              src="/images/trust-profile/buyer-professional-meeting-5a03b8.png"
              alt="A buyer and professional meeting"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(15,21,27,0.88)] via-[rgba(15,21,27,0.55)] to-[rgba(15,21,27,0.2)]" />

            <div className="relative z-10 flex min-h-[420px] flex-col justify-end gap-[18px] p-6 sm:min-h-[520px] sm:p-14">
              <SectionKicker label="Next step" tone="#B9D7D2" />
              <h2 className="max-w-[560px] text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[44px] lg:text-[54px]">
                Evaluate professional
                <br />
                trust with clearer
                <br />
                evidence — <span className="text-[#B9D7D2]">then</span>
                <br />
                <span className="text-[#B9D7D2]">decide what fits.</span>
              </h2>

              <div className="grid max-w-3xl grid-cols-1 gap-2.5 sm:grid-cols-3">
                {ACTIONS.map((action) => (
                  <Link
                    key={action.tag}
                    href={action.href}
                    className="flex flex-col gap-1 rounded-[14px] border border-white/25 bg-[rgba(20,26,33,0.5)] p-3.5 backdrop-blur-sm"
                  >
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#B9D7D2]">
                      {action.tag}
                    </span>
                    <span className="text-[16px] font-semibold leading-[24.8px] text-white">
                      {action.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[18px] border border-[#E2DDD3] bg-white px-5 py-[18px]">
          <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#6B717A]">
            Trust qualifier
          </p>
          <p className="mt-1.5 text-[13.5px] leading-[21.6px] text-[#2A313A]">
            Trust signals support evaluation. They do not guarantee professional suitability,
            service quality, outcomes, legal eligibility in every jurisdiction, or buyer selection.
          </p>
        </div>
      </div>
    </section>
  );
}
