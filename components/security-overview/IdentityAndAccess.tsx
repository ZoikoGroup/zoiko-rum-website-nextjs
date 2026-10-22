import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface AccessFeatureRow {
  label: string;
  value: string;
}

const ACCESS_ROWS: AccessFeatureRow[] = [
  {
    label: "Account identity",
    value: "Secure sign-in · [method per source]",
  },
  {
    label: "Role awareness",
    value: "Permissions follow current role",
  },
  {
    label: "Organization scope",
    value: "Tenant-isolated where supported",
  },
  {
    label: "Not the same as",
    value: "Professional verification",
  },
] as const;

export default function IdentityAndAccess() {
  return (
    <section
      id="identity-access"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image Box */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden shadow-lg border border-black/10 bg-gray-100">
              <Image
                src="/images/sec/2.png"
                alt="Professional working in office pod"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right Column: Content, Table Card & Link */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Kicker Header */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                IDENTITY & ACCESS
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              Access follows identity, <br />
              role{" "}
              <span className="text-[#0E5A44]">and current authority.</span>
            </h2>

            {/* Paragraph Description */}
            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal mb-8 max-w-xl">
              ZoikoRum is designed around role-aware access and secure identity.
              Signed-in and administrative capabilities are limited to the
              information and actions the current actor is authorized to use.
              Professional verification remains a separate Trust & Safety
              capability.
            </p>

            {/* Access Specification Table Box */}
            <div className="bg-[#FFFFFF] rounded-3xl p-6 border border-black/10 shadow-2xs mb-8 flex flex-col divide-y divide-dashed divide-black/15">
              {ACCESS_ROWS.map((row, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between py-3.5 text-xs ${
                    index === 0 ? "pt-0" : ""
                  } ${index === ACCESS_ROWS.length - 1 ? "pb-0" : ""}`}
                >
                  <span className="text-[#6B7280] font-normal">
                    {row.label}
                  </span>
                  <span className="text-[#111827] font-bold text-right">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom Arrow Link */}
            <Link
              href="/verification"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0E5A44] hover:text-[#0B4836] transition-colors group"
            >
              <span>Professional verification is separate</span>
              <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
