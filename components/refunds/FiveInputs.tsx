"use client";
import React, { useState } from "react";
import Image from "next/image";

interface GovernedInputCard {
  id: string;
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const GOVERNED_INPUTS: GovernedInputCard[] = [
  {
    id: "contract",
    number: "01",
    title: "Contract",
    description: "What governs the engagement?",
    imageSrc: "/images/refund/4.png",
    imageAlt: "Business partners holding contract agreement",
  },
  {
    id: "work",
    number: "02",
    title: "Work",
    description: "What has started, been delivered or accepted?",
    imageSrc: "/images/refund/5.png",
    imageAlt: "Professional working on laptop dual monitor setup",
  },
  {
    id: "money",
    number: "03",
    title: "Money",
    description: "What is funded, released, settled, paid out or held?",
    imageSrc: "/images/refund/6.png",
    imageAlt: "Person counting currency banknotes at desk",
  },
  {
    id: "authority",
    number: "04",
    title: "Authority",
    description: "Who can request and approve the change?",
    imageSrc: "/images/refund/7.png",
    imageAlt: "Colleagues discussing project in office",
  },
  {
    id: "evidence",
    number: "05",
    title: "Evidence",
    description: "What record supports the outcome?",
    imageSrc: "/images/refund/8.png",
    imageAlt: "Person typing on laptop with review documents",
  },
] as const;

export default function FiveInputs(): React.JSX.Element {
  const [selectedInput, setSelectedInput] = useState<string>("contract");

  return (
    <section
      id="inputs"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            {/* Subtitle / Kicker */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                FIVE INPUTS
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] leading-tight">
              Every outcome rests on{" "}
              <span className="text-[#0E5A44]">five governed inputs.</span>
            </h2>
          </div>

          {/* Right Sub-note */}
          <div className="text-xs font-normal text-[#6B7280] pb-2">
            Select an input to see what it means.
          </div>
        </div>

        {/* 5 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {GOVERNED_INPUTS.map((item) => {
            const isSelected = selectedInput === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedInput(item.id)}
                className={`group flex flex-col text-left bg-white rounded-2xl overflow-hidden shadow-2xs transition-all duration-300 border ${
                  isSelected
                    ? "border-[#0E5A44] shadow-md ring-1 ring-[#0E5A44]/20"
                    : "border-black/5 hover:border-black/15 hover:shadow-xs"
                }`}
              >
                {/* Image Container */}
                <div className="relative w-full aspect-[6/3] overflow-hidden bg-gray-100">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content Area */}
                <div className="flex flex-col flex-1 p-5">
                  <span className="text-[11px] font-mono font-bold text-[#0E5A44] mb-2 block">
                    {item.number}
                  </span>
                  <h3 className="text-base font-bold text-[#111827] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
