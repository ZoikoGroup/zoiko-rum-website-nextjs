import React from "react";
import Link from "next/link";

export default function ChangelogUpdatesSection() {
  return (
    <section
      id="developer-updates"
      className="w-full bg-white pt-16 lg:pt-[80px] pb-16 lg:pb-[96px]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
          Developer updates
        </h2>

        <p className="mt-[14px] max-w-[820px] text-[18px] sm:text-[21px] font-normal leading-[32px] text-[#4B5763]">
          Release notes describe published changes and applicable availability;
          they are not a live service-status report or a guarantee of future
          releases.
        </p>

        <div className="mt-[36px] bg-[#F5F5F2] border-[1.6px] border-dashed border-[#9DBDB5] rounded-[24px] px-6 sm:px-[40px] py-[56px] flex flex-col items-center text-center">
          <h3 className="text-2xl sm:text-[27px] font-bold leading-[35px] tracking-[-0.27px] text-[#14202B]">
            No developer updates have been published yet.
          </h3>

          <p className="mt-[8px] pb-[24px] text-[18px] font-normal leading-[28px] text-[#4B5763]">
            New release notes will be listed here, newest first.
          </p>

          <Link
            href="/api-documentation"
            className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] bg-[#0B6E69] border-[0.8px] border-transparent text-white text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-[#095a56]"
          >
            View API Documentation
          </Link>
        </div>
      </div>
    </section>
  );
}
