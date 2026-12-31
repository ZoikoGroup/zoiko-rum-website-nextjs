import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function LeadershipCtaBanner() {
  return (
    <section className="w-full bg-white pb-16 lg:pb-[104px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="bg-[#0B6E69] rounded-[26px] overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_440px] min-h-[394px]">
          {/* Left Copy & CTAs */}
          <div className="px-8 sm:px-[52px] py-12 lg:py-[60px] flex flex-col justify-center items-start">
            <h2 className="max-w-[560px] text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-white">
              Explore professional services with clearer foundations for
              engagement.
            </h2>

            <div className="mt-[30px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="/find-professionals"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] bg-white border-[0.8px] border-transparent text-[#14202B] text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-[#EDF4F2]"
              >
                Find Professionals
              </Link>

              <Link
                href="/enterprises"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] border-[0.8px] border-white/40 text-white text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:border-white/75"
              >
                Enterprise Access
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative w-full h-[260px] sm:h-[320px] lg:h-[394px]">
            <Image
              src="/images/leadership-and-company-information/cta-tidy-desk.webp"
              alt="A tidy desk with work laid out"
              fill
              sizes="(max-width: 1024px) 100vw, 440px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
