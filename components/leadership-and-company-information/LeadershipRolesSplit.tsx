import React from "react";

export default function LeadershipRolesSplit() {
  return (
    <section className="w-full bg-white py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
          Who runs the platform, and who does the work
        </h2>

        <div className="mt-[40px] grid grid-cols-1 md:grid-cols-2 gap-[20px]">
          <article className="bg-[#DCEBE8] rounded-[26px] px-8 sm:px-[38px] pt-[36px] pb-[40px]">
            <h3 className="text-[29px] font-bold leading-[37px] tracking-[-0.29px] text-[#14202B]">
              The company
            </h3>
            <p className="mt-[10px] text-[19px] font-normal leading-[31px] text-[#2F3E4A]">
              Zoikorum™ is operated by Zoiko Tech Inc., a Zoiko Group company. It
              runs the marketplace.
            </p>
          </article>

          <article className="bg-[#F5F5F2] rounded-[26px] px-8 sm:px-[38px] pt-[36px] pb-[40px]">
            <h3 className="text-[29px] font-bold leading-[37px] tracking-[-0.29px] text-[#14202B]">
              The professionals
            </h3>
            <p className="mt-[10px] text-[19px] font-normal leading-[31px] text-[#2F3E4A]">
              Professional services offered through the marketplace are
              delivered by independent professionals or professional-services
              organizations, subject to applicable engagement terms.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
