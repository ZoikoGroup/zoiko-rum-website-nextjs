"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function DescribeItOnceContinueWithClarity() {
  const actions = [
    {
      category: "YOUR DRAFT",
      label: "Complete draft",
      href: "#composer",
    },
    {
      category: "DISCOVER",
      label: "Find professionals",
      href: "#registry",
    },
    {
      category: "ORGANIZATIONS",
      label: "Enterprise Access",
      href: "#guidance",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col items-center">
        {/* Main Hero Container Banner Card */}
        <div className="relative rounded-[2.5rem] overflow-hidden border border-[#1F2937] shadow-2xl w-full bg-[#0B0F17] p-8 sm:p-12 lg:p-16 flex flex-col justify-between min-h-[440px] lg:min-h-[480px]">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/post/10.png"
              alt="Describe it once continue with clarity workspace"
              fill
              className="object-cover opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F17] via-[#0B0F17]/80 to-transparent" />
          </div>

          {/* Foreground Content Block */}
          <div className="relative z-10 max-w-2xl flex flex-col gap-8 my-auto">
            {/* Top Section Tag */}
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#36B3A8]"></span>
              <span className="text-[#36B3A8] text-xs font-semibold tracking-[0.2em] uppercase">
                READY?
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.08]">
              Describe it once.{" "}
              <span className="text-[#9ED6CF] block">
                Continue with clarity.
              </span>
            </h1>

            {/* Glassmorphism Action Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {actions.map((act, idx) => (
                <a
                  key={idx}
                  href={act.href}
                  className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between gap-3 group transition-all hover:bg-white/10 hover:border-white/20"
                >
                  <span className="font-mono text-[9px] text-[#A1A1AA] tracking-widest uppercase font-medium">
                    {act.category}
                  </span>
                  <div className="flex items-center justify-between text-xs font-semibold text-white group-hover:text-[#36B3A8] transition-colors">
                    <span>{act.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#36B3A8] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
