"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  CreditCard,
  Scale,
  RotateCcw,
  Lock,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

interface PaymentItem {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}

const paymentItems: PaymentItem[] = [
  {
    title: "Escrow Protection",
    description: "Milestone-linked funding and controlled release",
    href: "/payment-protection",
    icon: <ShieldCheck className="size-4 text-[#334155] group-hover/item:text-[#0B6E69] transition-colors" strokeWidth={1.5} />,
  },
  {
    title: "Payments & Payouts",
    description: "Funding, settlement and professional payouts",
    href: "/payment-protection/billing",
    icon: <CreditCard className="size-4 text-[#334155] group-hover/item:text-[#0B6E69] transition-colors" strokeWidth={1.5} />,
  },
  {
    title: "Dispute Resolution",
    description: "Evidence-led holds, mediation and governed resolution",
    href: "/payment-protection/releases",
    icon: <Scale className="size-4 text-[#334155] group-hover/item:text-[#0B6E69] transition-colors" strokeWidth={1.5} />,
  },
  {
    title: "Refunds & Cancellations",
    description: "Policy-based cancellation and refund handling",
    href: "/payment-protection/releases",
    icon: <RotateCcw className="size-4 text-[#334155] group-hover/item:text-[#0B6E69] transition-colors" strokeWidth={1.5} />,
  },
  {
    title: "Payment Security",
    description: "Controls, reconciliation and transaction protection",
    href: "/payment-protection",
    icon: <Lock className="size-4 text-[#334155] group-hover/item:text-[#0B6E69] transition-colors" strokeWidth={1.5} />,
  },
];

export default function PaymentProtectionDropdown() {
  return (
    <div className="w-[1040px] max-w-[95vw] px-9 pt-8 pb-7 bg-white rounded-[30px] shadow-[0_20px_50px_rgba(0,0,0,0.12),0_1px_3px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col justify-start items-start gap-5 text-left select-none">
      {/* Top Header Row */}
      <div className="self-stretch pb-5 border-b border-[#0F172A]/[0.09] flex items-start gap-4">
        {/* Shield with Keyhole Icon Container */}
        <div className="size-11 bg-[#D8F3ED] rounded-xl flex justify-center items-center shrink-0">
          <svg
            className="size-5 text-[#0B6E69]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <circle cx="12" cy="11" r="1.5" />
            <path d="M12 12.5v2" />
          </svg>
        </div>

        {/* Title and Subtitle */}
        <div className="flex flex-col justify-start items-start">
          <h3 className="text-lg font-bold text-black font-['Schibsted_Grotesk'] leading-7">
            Payment Protection
          </h3>
          <p className="text-sm font-normal text-[#52606D] font-['Schibsted_Grotesk'] leading-6 mt-0.5">
            How money is funded, held, released and resolved — tied to agreed milestones.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="self-stretch min-h-[460px] flex flex-col lg:flex-row justify-start items-stretch gap-9">
        {/* Left Column: Protect the payment */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="pb-2.5 flex flex-col justify-start items-start">
              <span className="text-xs font-bold text-[#0B6E69] font-['Schibsted_Grotesk'] leading-5">
                Protect the payment
              </span>
            </div>

            {/* 2-column Grid of Payment Items matching Figma layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
              {paymentItems.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group/item flex items-start gap-3 p-2.5 -m-1 rounded-xl transition-all duration-200 hover:bg-slate-50/80"
                >
                  {/* Icon Box */}
                  <div className="size-8 shrink-0 rounded-[10px] bg-[#0F172A]/[0.055] flex items-center justify-center group-hover/item:bg-[#0B6E69]/10 transition-colors mt-0.5">
                    {item.icon}
                  </div>

                  {/* Text Details + Chevron aligned with Title */}
                  <div className="flex-1 min-w-0 flex flex-col justify-start">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-bold text-black font-['Schibsted_Grotesk'] leading-5">
                        {item.title}
                      </span>
                      <ChevronRight
                        className="size-4 text-[#94A3B8] shrink-0 opacity-70 group-hover/item:opacity-100 group-hover/item:text-[#0B6E69] group-hover/item:translate-x-0.5 transition-all"
                        strokeWidth={1.5}
                      />
                    </div>
                    <p className="text-xs font-normal text-[#52606D] font-['Schibsted_Grotesk'] leading-5 mt-1">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Footer Link */}
          <div className="pt-4 border-t border-[#0F172A]/[0.09] flex items-center gap-1.5 mt-6">
            <span className="text-sm font-normal text-[#52606D] font-['Schibsted_Grotesk'] leading-5">
              Availability varies by jurisdiction and program terms.
            </span>
            <Link
              href="/payment-protection"
              className="text-sm font-bold text-[#0B6E69] font-['Schibsted_Grotesk'] leading-5 hover:underline transition-colors"
            >
              Read payment terms
            </Link>
          </div>
        </div>

        {/* Right Column: Featured Escrow Protection Card */}
        <div className="w-full lg:w-72 shrink-0 bg-[#F0F7F5] rounded-2xl border border-[#CCE8E0] p-6 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-[#0B6E69] font-['Schibsted_Grotesk'] leading-5">
              Escrow protection
            </span>
            <h4 className="text-base font-bold text-black font-['Schibsted_Grotesk'] leading-5 mt-2">
              Funds move when<br />work is accepted
            </h4>
            <p className="text-sm font-normal text-[#52606D] font-['Schibsted_Grotesk'] leading-5 mt-2">
              Milestones are funded up front and released on acceptance, with evidence-led holds if something goes wrong.
            </p>

            {/* Thumbnail Image */}
            <div className="relative w-full h-[142px] rounded-xl overflow-hidden mt-4 shadow-sm border border-black/5">
              <Image
                src="/images/dropdown/Background (2).png"
                alt="Funds move when work is accepted"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 288px"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-4 flex flex-col items-center">
            <Link
              href="/payment-protection"
              className="w-full h-11 bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-full flex items-center justify-center gap-2 text-sm font-bold font-['Schibsted_Grotesk'] transition-all shadow-md group/btn"
            >
              <span>How Escrow Works</span>
              <ArrowRight className="size-4 text-white group-hover/btn:translate-x-1 transition-transform" strokeWidth={1.75} />
            </Link>
            <Link
              href="/payment-protection/releases"
              className="text-sm font-semibold text-[#52606D] hover:text-[#0F172A] font-['Schibsted_Grotesk'] leading-5 text-center mt-2.5 py-1 transition-colors"
            >
              Dispute resolution
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
