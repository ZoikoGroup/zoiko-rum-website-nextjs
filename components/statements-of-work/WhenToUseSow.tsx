import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function WhenToUseSow() {
  const rowOneCards = [
    {
      image: "/images/statement/13.png",
      title: "Defined project or advisory engagement",
      description:
        "Use structured scope, deliverables, responsibilities and acceptance context.",
      linkText: "Continue into the SOW workflow",
      href: "#",
    },
    {
      image: "/images/statement/14.png",
      title: "Existing accepted proposal",
      description:
        "Carry supported proposal context forward rather than retyping it.",
      linkText: "Proposal → SOW draft",
      href: "#",
    },
  ];

  const rowTwoCards = [
    {
      image: "/images/statement/15.png",
      title: "Ongoing or changing work",
      description:
        "Use visible version and change handling for material scope changes.",
      linkText: "Change / amendment flow",
      href: "#",
    },
    {
      image: "/images/statement/16.png",
      title: "Simple engagement without a configured SOW path",
      description: "Use the available agreement/contract path instead.",
      linkText: "Contracts",
      href: "#",
    },
    {
      image: "/images/statement/17.png",
      title: "Complex jurisdiction / regulated service",
      description:
        "Resolve eligibility, legal/template and policy requirements before commitment.",
      linkText: "Specialist routes",
      href: "#",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section with Tag and Educational Disclaimer */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                WHEN TO USE A STATEMENT OF WORK
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl max-w-140 font-semibold text-left tracking-tight max-w-2xl leading-[1.1]">
              Is a SOW right{" "}
              <span className="text-[#0A6660] font-semibold">
                for this engagement?
              </span>
            </h1>
          </div>

          {/* Educational Disclaimer */}
          <p className="text-[#555555] text-sm max-w-sm leading-relaxed md:text-right">
            Educational guidance, not legal advice. A SOW isn't legally required
            in every engagement or jurisdiction.
          </p>
        </div>

        {/* First Row: 2 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 w-full">
          {rowOneCards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E6E2D8] flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative aspect-[30/9] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content Body */}
              <div className="p-8 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-[#1A1A1A] mb-3">
                    {card.title}
                  </h3>
                  <p className="text-[#555555] text-base leading-relaxed mb-8">
                    {card.description}
                  </p>
                </div>

                <div>
                  <a
                    href={card.href}
                    className="inline-flex items-center gap-2 text-[#0A6660] font-medium text-sm hover:underline"
                  >
                    {card.linkText}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Second Row: 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {rowTwoCards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E6E2D8] flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative aspect-[20/10] w-full bg-neutral-100 overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content Body */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-[#555555] text-sm leading-relaxed mb-6">
                    {card.description}
                  </p>
                </div>

                <div>
                  <a
                    href={card.href}
                    className="inline-flex items-center gap-2 text-[#0A6660] font-medium text-sm hover:underline"
                  >
                    {card.linkText}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
