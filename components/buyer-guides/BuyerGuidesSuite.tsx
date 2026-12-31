"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

interface BuyerStageRoute {
  readonly title: string;
  readonly description: string;
  readonly cta: string;
  readonly href: string;
}

interface GuideBoundaryItem {
  readonly title: string;
  readonly description: string;
}

interface RelatedPageItem {
  readonly label: string;
  readonly href: string;
}

interface BuyerGuideFaq {
  readonly question: string;
  readonly answer: string;
}

const BUYER_STAGE_ROUTES: readonly BuyerStageRoute[] = [
  {
    title: "I'm still exploring",
    description: "See the types of expertise you can look for.",
    cta: "Find Expertise",
    href: "/for-buyers/find-expertise",
  },
  {
    title: "I have candidates",
    description: "Look at them side by side against your needs.",
    cta: "Compare Professionals",
    href: "/for-buyers/compare-professionals",
  },
  {
    title: "I know what I need",
    description:
      "Prepare a clear request. Nothing is sent until you submit it there.",
    cta: "Request Proposals",
    href: "/for-buyers/request-proposals",
  },
  {
    title: "I have payment questions",
    description: "Read what may apply before you commit any money.",
    cta: "Payment Protection",
    href: "/for-buyers/payment-protection",
  },
] as const;

const GUIDE_BOUNDARIES: readonly GuideBoundaryItem[] = [
  {
    title: "ZoikoRum",
    description:
      "Supports marketplace discovery and engagement infrastructure.",
  },
  {
    title: "Independent providers",
    description:
      "Perform the services, under the terms that apply to the engagement.",
  },
  {
    title: "These guides",
    description:
      "Offer general information only. They aren't personalized legal, financial or professional advice.",
  },
  {
    title: "Your location",
    description:
      "Terms, eligibility, protections and services can vary by country and by engagement.",
  },
] as const;

const RELATED_PAGES: readonly RelatedPageItem[] = [
  { label: "Enterprise Procurement", href: "/enterprise/procurement" },
  { label: "Saved Searches", href: "/saved-searches" },
  { label: "Professional Disclaimer", href: "/professional-disclaimer" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Customer Support", href: "/support" },
] as const;

const BUYER_GUIDE_FAQS: readonly BuyerGuideFaq[] = [
  {
    question: "How do I get started?",
    answer:
      "Start by describing the outcome you need, then explore relevant expertise or use the approved proposal-request process.",
  },
  {
    question: "Can I compare professionals?",
    answer:
      "Yes. Use Compare Professionals to review profiles side by side, including missing-data states and check scopes, before deciding who to ask.",
  },
  {
    question: "Does verification guarantee quality?",
    answer:
      "No. Verification covers defined checks at a point in time and does not guarantee suitability, credentials beyond scope, or outcomes.",
  },
  {
    question: "How do payments work?",
    answer:
      "Payment arrangements, milestones, releases, and protections depend on the engagement, payment method, jurisdiction, and applicable terms.",
  },
  {
    question: "Are the guides professional advice?",
    answer:
      "No. These guides offer general information only and are not personalized legal, financial, or professional advice.",
  },
] as const;

export default function BuyerGuidesSuite() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. Light Section: Where Are You Now? */}
      <section
        id="where-are-you-now"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029] leading-[1.12]">
              Where are
              <br />
              you now?
            </h2>
            <p className="text-sm text-[#52605D] leading-relaxed max-w-xs">
              Go straight to the page that fits. Reading a guide or following a
              link doesn&apos;t submit anything.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10">
            {BUYER_STAGE_ROUTES.map((route) => (
              <div
                key={route.title}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm sm:text-base font-bold text-[#102029]">
                    {route.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#52605D]">
                    {route.description}
                  </p>
                </div>

                <Link
                  href={route.href}
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white hover:bg-[#F5F5F2] px-4 py-2 text-xs font-semibold text-[#102029] transition-colors shrink-0 w-fit"
                >
                  <span>{route.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Dark Section: What These Guides Can and Can't Do */}
      <section
        id="guides-scope-and-limits"
        className="w-full bg-[#091514] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              What these guides can and can&apos;t do
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              Service suitability, terms and outcomes depend on the relevant
              providers and engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {GUIDE_BOUNDARIES.map((item) => (
              <div
                key={item.title}
                className="border-t border-white/15 pt-5 flex flex-col gap-2"
              >
                <h3 className="text-sm sm:text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Light Section: Common Questions & Closing Teal Banner */}
      <section
        id="buyer-guides-faq-and-cta"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col gap-6">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
                Common questions
              </h2>

              <div className="flex flex-col gap-2.5">
                <h3 className="text-xs font-bold text-[#102029]">
                  Related pages
                </h3>
                <ul className="flex flex-col gap-2">
                  {RELATED_PAGES.map((page) => (
                    <li key={page.href}>
                      <Link
                        href={page.href}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E6A58] hover:underline"
                      >
                        <span>{page.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10">
              {BUYER_GUIDE_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-[#102029]">
                        {item.question}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#52605D] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#52605D] shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <p className="mt-3 pr-8 text-xs sm:text-sm text-[#52605D] leading-relaxed">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl bg-[#0B6E69] text-white grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center gap-4">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.12]">
                Ready for your next step?
              </h2>
              <p className="text-sm text-white/85 max-w-md leading-relaxed">
                Explore professional expertise or prepare a clear request.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold">
                <Link
                  href="/for-buyers/find-expertise"
                  className="rounded-full bg-white px-5 py-2.5 text-[#102029] hover:bg-[#F5F5F2] transition-colors"
                >
                  Find Expertise
                </Link>
                <Link
                  href="/for-buyers/request-proposals"
                  className="rounded-full border border-white/40 px-5 py-2.5 text-white hover:bg-white/10 transition-colors"
                >
                  Request Proposals
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-60">
              <Image
                src="/images/buyer-guides/9.png"
                alt="Team members collaborating beside a laptop in a firm office"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
