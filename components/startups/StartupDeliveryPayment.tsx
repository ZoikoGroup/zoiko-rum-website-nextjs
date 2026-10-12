"use client";

import React from "react";
import Image from "next/image";

export default function StartupDeliveryPayment() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#10212B] px-6 sm:px-10 lg:px-20 py-24 border-t border-gray-200/80">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-5 h-[2px] bg-[#0B6657]" />
          <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657]">
            Delivery, change & payment state
          </span>
        </div>

        {/* Heading & Lede */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#10212B] tracking-tight leading-[1.12] mb-3">
            See exactly where delivery and money stand.
          </h2>
          <p className="text-[#56636B] text-base md:text-lg leading-relaxed font-normal">
            Where supported, understand funding, release and payment state in the context of the engagement. Applicable terms and availability are disclosed before use.
          </p>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Milestones Register & Change Request Cards */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Card 1: Milestones Register */}
            <div className="rounded-3xl bg-white border border-gray-200/90 p-6 sm:p-7 shadow-sm divide-y divide-gray-100">
              {/* Milestone 1 */}
              <div className="pb-4.5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm sm:text-[15px] font-semibold text-[#10212B]">
                    1 · Model structure & assumptions
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#56636B] mt-0.5">
                    Evidence: model v1.2, assumptions book
                  </p>
                </div>
                <span className="shrink-0 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#DFF2E8] text-[#0A5E50]">
                  Accepted
                </span>
              </div>

              {/* Milestone 2 */}
              <div className="py-4.5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm sm:text-[15px] font-semibold text-[#10212B]">
                    2 · Full model & investor Q&A pack
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#56636B] mt-0.5">
                    Evidence submitted 4 Oct · accept or request changes
                  </p>
                </div>
                <span className="shrink-0 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FBEDD6] text-[#744600]">
                  Awaiting your review
                </span>
              </div>

              {/* Milestone 3 */}
              <div className="pt-4.5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm sm:text-[15px] font-semibold text-[#10212B]">
                    3 · Data room index & handover
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#56636B] mt-0.5">
                    Due 5 Dec
                  </p>
                </div>
                <span className="shrink-0 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#EDEFEE] text-[#3B4850]">
                  Not started
                </span>
              </div>
            </div>

            {/* Card 2: Change Request Decision Box */}
            <div className="rounded-3xl bg-white border border-gray-200/90 p-6 sm:p-7 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm sm:text-base font-bold text-[#10212B]">
                  Change request CR-2
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FCE6D4] text-[#8A3D00]">
                  Decision needed
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#10212B] font-medium leading-relaxed mb-1.5">
                Add a second fundraising scenario to milestone 2. Requested by Ledgerline Advisory.
              </p>
              <p className="text-xs sm:text-[13px] text-[#56636B] leading-relaxed">
                Affects milestone 2 scope and fee. Release for milestone 2 stays unavailable until you decide.
              </p>
            </div>
          </div>

          {/* Right Column: Visual Preview */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[530px] rounded-3xl overflow-hidden border border-gray-200/90 bg-white shadow-sm">
              <Image
                src="/images/startups/delivery-payment-card.png"
                alt="Delivery and Payment State Preview"
                width={530}
                height={513}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
