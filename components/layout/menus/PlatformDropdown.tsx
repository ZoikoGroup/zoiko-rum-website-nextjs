"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Store,
  ShieldCheck,
  Lock,
  Tag,
  ChevronRight,
  ArrowRight,
  Route,
  Sparkles,
  Trophy,
  Info,
} from "lucide-react";

interface MenuItem {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}

const platformItems: MenuItem[] = [
  {
    title: "How It Works",
    description: "Requirement → shortlist → proposal → contract → delivery → payment",
    href: "/how-it-works",
    icon: <Route className="size-4 text-[#334155] group-hover/item:text-[#0B6E69] transition-colors" strokeWidth={1.5} />,
  },
  {
    title: "Marketplace",
    description: "Discover expertise by category, capability, location and availability",
    href: "/find-professionals",
    icon: <Store className="size-4 text-[#334155] group-hover/item:text-[#0B6E69] transition-colors" strokeWidth={1.5} />,
  },
  {
    title: "Trust & Verification",
    description: "Identity, credentials, eligibility and trust signals",
    href: "/professional-tiers",
    icon: <ShieldCheck className="size-4 text-[#334155] group-hover/item:text-[#0B6E69] transition-colors" strokeWidth={1.5} />,
  },
  {
    title: "Security & Compliance",
    description: "Security, privacy, governance and control framework",
    href: "/security-compliance",
    icon: <Lock className="size-4 text-[#334155] group-hover/item:text-[#0B6E69] transition-colors" strokeWidth={1.5} />,
  },
  {
    title: "Pricing",
    description: "Buyer, professional and enterprise commercial model",
    href: "/pricing-plans",
    icon: <Tag className="size-4 text-[#334155] group-hover/item:text-[#0B6E69] transition-colors" strokeWidth={1.5} />,
  },
  {
    title: "Key Features",
    description: "Discovery, vetting, scope, payments and governance in one platform",
    href: "/key-features",
    icon: <Sparkles className="size-4 text-[#334155] group-hover/item:text-[#0B6E69] transition-colors" strokeWidth={1.5} />,
  },
  {
    title: "Success Stories",
    description: "How teams run governed engagements on Zoikorum",
    href: "/success-stories",
    icon: <Trophy className="size-4 text-[#334155] group-hover/item:text-[#0B6E69] transition-colors" strokeWidth={1.5} />,
  },
  {
    title: "About Zoikorum",
    description: "Who we are and why we built governed professional services",
    href: "/about-us",
    icon: <Info className="size-4 text-[#334155] group-hover/item:text-[#0B6E69] transition-colors" strokeWidth={1.5} />,
  },
];


export default function PlatformDropdown() {
  return (
    <div className="w-[1040px] max-w-[95vw] px-9 pt-8 pb-7 bg-white rounded-[30px] shadow-[0_20px_50px_rgba(0,0,0,0.12),0_1px_3px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col justify-start items-start gap-5 text-left select-none">
      {/* Top Header Row */}
      <div className="self-stretch pb-5 border-b border-[#0F172A]/[0.09] flex items-start gap-4">
        {/* Storefront / Platform Brand Icon */}
        <div className="size-11 bg-[#D8F3ED] rounded-xl flex justify-center items-center shrink-0">
          <Store className="size-5 text-[#0B6E69]" strokeWidth={1.75} />
        </div>

        {/* Title and Subtitle */}
        <div className="flex flex-col justify-start items-start">
          <h3 className="text-lg font-bold text-black font-['Schibsted_Grotesk'] leading-7">
            Platform
          </h3>
          <p className="text-sm font-normal text-[#52606D] font-['Schibsted_Grotesk'] leading-6 mt-0.5">
            How Zoikorum works, what it verifies and how it is priced — from first search to completed engagement.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="self-stretch min-h-[460px] flex flex-col lg:flex-row justify-start items-stretch gap-9">
        {/* Left Column: Understand the platform */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="pb-2.5 flex flex-col justify-start items-start">
              <span className="text-xs font-bold text-[#0B6E69] font-['Schibsted_Grotesk'] leading-5">
                Understand the platform
              </span>
            </div>

            {/* 2-column Grid of Platform Items matching Figma order & alignment */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
              {platformItems.map((item) => (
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
              Not sure where to start?
            </span>
            <Link
              href="/find-professionals"
              className="text-sm font-bold text-[#0B6E69] font-['Schibsted_Grotesk'] leading-5 hover:underline transition-colors"
            >
              Search the marketplace
            </Link>
          </div>
        </div>

        {/* Right Column: Featured "How it works" Card */}
        <div className="w-full lg:w-72 shrink-0 bg-[#F0F7F5] rounded-2xl border border-[#CCE8E0] p-6 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-[#0B6E69] font-['Schibsted_Grotesk'] leading-5">
              How it works
            </span>
            <h4 className="text-base font-bold text-black font-['Schibsted_Grotesk'] leading-5 mt-2">
              One governed flow,<br />from need to completion
            </h4>
            <p className="text-sm font-normal text-[#52606D] font-['Schibsted_Grotesk'] leading-5 mt-2">
              Describe, discover, propose, contract, deliver and complete — with the record kept in one place.
            </p>

            {/* Thumbnail Image */}
            <div className="relative w-full h-[142px] rounded-xl overflow-hidden mt-4 shadow-sm border border-black/5">
              <Image
                src="/images/dropdown/Background.png"
                alt="One governed flow team collaboration"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 288px"
              />
            </div>
          </div>

          {/* Action Button */}
          <Link
            href="/how-it-works"
            className="w-full mt-4 h-11 bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-full flex items-center justify-center gap-2 text-sm font-bold font-['Schibsted_Grotesk'] transition-all shadow-md group/btn"
          >
            <span>See How It Works</span>
            <ArrowRight className="size-4 text-white group-hover/btn:translate-x-1 transition-transform" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </div>
  );
}
