import Image from "next/image";
import { ArrowRight, Globe, ShieldCheck, Tag } from "lucide-react";

const notes = [
  {
    icon: Tag,
    title: "Commercial, clearly",
    body: "Available options and pricing may vary by account type, market and effective offer.",
  },
  {
    icon: ShieldCheck,
    title: "Not a trust signal",
    body: "Membership is commercial. Verification, eligibility, Professional Tiers and marketplace suitability are governed separately.",
  },
  {
    icon: Globe,
    title: "Before you commit",
    body: "Price, renewal, entitlements, limits and cancellation are shown up front.",
  },
] as const;

function CardChip() {
  return (
    <span className="block h-[22px] w-[32px] rounded-[5px] bg-gradient-to-br from-[#E3CB86] to-[#B8963F]" />
  );
}

export default function Membership() {
  return (
    <section className="w-full bg-[#F7F5F0] px-2 py-2 sm:px-2.5 sm:py-2.5">
      <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden rounded-[28px] bg-[#0B4A45] lg:rounded-[34px]">
        {/* Decorative arcs */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-[58%] lg:block"
          viewBox="0 0 600 460"
          fill="none"
          preserveAspectRatio="xMaxYMin slice"
        >
          <circle
            cx="470"
            cy="190"
            r="250"
            stroke="white"
            strokeOpacity="0.07"
          />
          <circle
            cx="470"
            cy="190"
            r="330"
            stroke="white"
            strokeOpacity="0.05"
          />
        </svg>

        <div className="relative px-6 pt-10 sm:px-10 lg:px-12 lg:pt-11">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-4">
            {/* Left */}
            <div>
              <a
                href="#"
                className="inline-block font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#8DBBB1]"
              >
                Professionals · Professional membership
              </a>

              <h1 className="mt-4 text-[40px] font-semibold leading-[0.98] tracking-[-0.045em] text-white sm:text-[48px] lg:text-[54px] lg:leading-[0.96]">
                Membership
                <br />
                options
                <br />
                <span
                  className="font-medium text-transparent"
                  style={{ WebkitTextStroke: "1.2px #7FBFB2" }}
                >
                  for how you work.
                </span>
              </h1>

              <p className="mt-6 max-w-[430px] text-sm leading-[22px] text-[#D3E4E0] sm:text-base sm:leading-[24px]">
                Review the professional or firm membership options available to
                your account and market. Prices, billing terms, included
                capabilities and material conditions are shown before you
                commit.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <a
                  href="#"
                  className="inline-flex h-[44px] items-center gap-2 rounded-[8px] bg-white px-5 text-sm font-medium text-[#0B2F2C]"
                >
                  View membership options
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white"
                >
                  Become a Professional
                  <ArrowRight
                    className="h-4 w-4 text-white/30"
                    strokeWidth={1.8}
                  />
                </a>
              </div>
            </div>

            {/* Right: stacked cards */}
            <div className="relative mx-auto h-[420px] w-full max-w-[460px] lg:mx-0 lg:h-[340px]">
              {/* Back card: Professional services firm */}
              <div className="absolute left-[8%] top-[28%] z-0 h-[160px] w-[78%] rotate-[3deg] rounded-[18px] border border-white/10 bg-[#436F69] p-5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]">
                <p className="mt-[26px] text-base font-medium text-white/90">
                  Professional services firm
                </p>
                <p className="mt-[52px] font-mono text-xs text-white/70">
                  Firm
                </p>
              </div>

              {/* Top card: Independent professional */}
              <div className="absolute left-0 top-[6%] z-10 h-[182px] w-[85%] rounded-[18px] border border-white/15 bg-[#4E7872] p-5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]">
                <div className="flex items-start justify-between">
                  <p className="font-mono text-xs uppercase tracking-[0.1em] text-white/70">
                    Independent professional
                  </p>
                  <CardChip />
                </div>
                <p className="mt-6 text-base font-semibold text-white">
                  Individual professional
                </p>
                <div className="absolute inset-x-5 bottom-4 flex items-center justify-between font-mono text-xs text-white/75">
                  <span>Individual</span>
                  <span>[Offer v·n]</span>
                </div>
              </div>

              {/* Front card: Offer from catalog */}
              <div className="absolute left-[21%] top-[53%] z-20 h-[160px] w-[79%] rotate-[-6deg] rounded-[18px] border border-white/15 bg-[#4C7A72] p-5 shadow-[0_24px_44px_-18px_rgba(0,0,0,0.55)]">
                <div className="flex items-start justify-between">
                  <p className="font-mono text-xs uppercase tracking-[0.1em] text-white/70">
                    Effective offer
                  </p>
                  <CardChip />
                </div>
                <p className="mt-5 text-lg font-semibold text-white">
                  [Offer from catalog]
                </p>
                <div className="absolute inset-x-5 bottom-4 flex items-center justify-between font-mono text-xs text-white/75">
                  <span>Catalog</span>
                  <span>[Offer v·n]</span>
                </div>
              </div>

              {/* Arch-shaped photo */}
              <div className="absolute right-[-6px] top-[-4px] z-30 hidden lg:block">
                <div className="relative h-[108px] w-[80px] overflow-hidden rounded-t-[40px] rounded-b-[14px] bg-white">
                  <Image
                    src="/images/verify/13.png"
                    alt="Professional portrait"
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer notes */}
        <div className="relative mt-10 px-6 pb-8 sm:px-10 lg:mt-9 lg:px-12">
          <div className="border-t border-white/15 pt-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-10">
              {notes.map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex items-start gap-3">
                  <Icon
                    className="mt-[3px] h-4 w-4 shrink-0 text-[#9CC4BC]"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">{title}</p>
                    <p className="mt-1 text-xs leading-[18px] text-[#B9D2CD] sm:text-sm sm:leading-[20px]">
                      {body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
