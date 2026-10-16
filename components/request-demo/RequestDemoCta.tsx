import Image from "next/image";
import Link from "next/link";

export default function RequestDemoCta() {
  return (
    <section
      aria-labelledby="request-demo-cta-heading"
      className="mx-auto w-full max-w-[1440px] px-5 lg:px-20"
    >
      <div className="relative h-[520px] overflow-clip rounded-[32px] lg:h-[568px] lg:overflow-visible lg:rounded-none">
        {/* Background + gradient (inset 0 on mobile, 48px top offset on desktop) */}
        <div className="absolute inset-0 overflow-clip rounded-[32px] bg-[#d9d3c8] lg:top-12 lg:rounded-b-[32px] lg:rounded-t-none">
          {/* Mobile crop: 223.18% wide, offset -61.59% */}
          <div className="absolute left-[-61.59%] top-0 h-full w-[223.18%] lg:hidden">
            <Image
              src="/images/request-demo/cta-modern-lobby.webp"
              alt=""
              fill
              sizes="782px"
              className="object-cover"
            />
          </div>
          <Image
            src="/images/request-demo/cta-office-team.webp"
            alt=""
            fill
            sizes="1280px"
            className="hidden object-cover lg:block"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(15,21,27,0.88)] via-[rgba(15,21,27,0.55)] via-[55%] to-[rgba(15,21,27,0.2)]" />
        </div>

        <div className="relative flex flex-col items-start pl-[26px] pt-[161.7px] lg:pl-14 lg:pt-[255.03px]">
          <div className="flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#9ed6cf]">
            <span className="h-px w-[18px] shrink-0 bg-[#9ed6cf]" />
            <span>Ready?</span>
          </div>

          <h2
            id="request-demo-cta-heading"
            className="mt-[17.35px] text-[34px] font-semibold leading-[35.36px] tracking-[-1.088px] text-white lg:mt-[18.49px] lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.728px]"
          >
            Evaluate
            <br className="lg:hidden" />
            <span className="hidden lg:inline"> </span>
            ZoikoRum <br className="hidden lg:block" />
            <span className="text-[#9ed6cf]">
              for
              <br className="lg:hidden" />
              <span className="hidden lg:inline"> </span>
              your organization.
            </span>
          </h2>

          <p className="mt-[17.92px] pb-[0.56px] text-[16.5px] leading-[25.58px] text-white/[0.86] lg:mt-[17px]">
            Request a tailored demo — or explore
            <br className="lg:hidden" />
            <span className="hidden lg:inline"> </span>
            Enterprise Access first.
          </p>

          <div className="mt-[18.63px] flex flex-col items-start gap-[10px] lg:mt-[18.43px] lg:flex-row">
            <Link
              href="/request-demo"
              className="flex min-h-[46px] items-center justify-center rounded-[10px] bg-white px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-[#141a21]"
            >
              Request a Demo
            </Link>
            <Link
              href="/enterprises"
              className="flex min-h-[46px] items-center justify-center rounded-[10px] border border-[#3a4651] px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-white"
            >
              Enterprise Access
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
