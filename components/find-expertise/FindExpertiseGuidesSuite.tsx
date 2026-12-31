"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp, X } from "lucide-react";

interface ProviderComparisonRow {
  readonly aspect: string;
  readonly professional: string;
  readonly firm: string;
  readonly service: string;
}

interface CategoryItem {
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

interface QuestionItem {
  readonly term: string;
  readonly detail: string;
}

interface RoleChoice {
  readonly actor: string;
  readonly summary: string;
}

interface LaterStepItem {
  readonly title: string;
  readonly description: string;
  readonly cta: string;
  readonly href: string;
}

interface RelatedPageItem {
  readonly label: string;
  readonly href: string;
}

interface FaqEntry {
  readonly question: string;
  readonly answer: string;
}

const PROVIDER_COMPARISON_ROWS: readonly ProviderComparisonRow[] = [
  {
    aspect: "Choose this when",
    professional: "You need a particular person's skill or judgment",
    firm: "The work needs several people, or an organization behind it",
    service: "You know what needs doing, but not who should do it",
  },
  {
    aspect: "What to compare",
    professional: "Experience, qualifications and scope",
    firm: "Services, office location and firm details",
    service: "What the service covers and who offers it",
  },
  {
    aspect: "What checks tell you",
    professional: "An identity check doesn't prove expertise",
    firm: "A firm check doesn't cover every person in the firm",
    service: "Checks belong to the provider, so open the profile",
  },
] as const;

const CATEGORIES: readonly CategoryItem[] = [
  {
    title: "Legal",
    description: "Legal advice, diligence and drafting",
    href: "/services/legal",
  },
  {
    title: "Finance & Accounting",
    description: "Accounting and finance-specific questions",
    href: "/services/finance-accounting",
  },
  {
    title: "Technology & AI",
    description: "Software, cloud, data, AI and security",
    href: "/services/technology-ai",
  },
  {
    title: "Strategy & Consulting",
    description: "Business direction, operations and change",
    href: "/services/strategy-consulting",
  },
  {
    title: "Marketing & Creative",
    description: "Campaigns and creative production",
    href: "/services/marketing-creative",
  },
  {
    title: "Other Professional Services",
    description: "Work that doesn't fit the other five",
    href: "/services/other",
  },
] as const;

const FIVE_QUESTIONS: readonly QuestionItem[] = [
  {
    term: "Outcome",
    detail: "What decision, result or deliverable do you need?",
  },
  {
    term: "Scope",
    detail: "What expertise, constraints and time horizon matter?",
  },
  {
    term: "Provider type",
    detail: "Does a person, a firm or a service fit best?",
  },
  {
    term: "Evidence",
    detail:
      "What relevant experience, qualifications and current checks can you review?",
  },
  {
    term: "Engagement",
    detail:
      "What will you need to agree later about deliverables, responsibilities, fees and terms?",
  },
] as const;

const ROLE_CHOICES: readonly RoleChoice[] = [
  {
    actor: "ZoikoRum",
    summary:
      "Provides marketplace and professional-engagement infrastructure. It doesn't select, certify or recommend the best provider.",
  },
  {
    actor: "Independent provider",
    summary:
      "Supplies the professional services, under the terms that apply to the engagement.",
  },
  {
    actor: "You",
    summary:
      "Describe the need, review the evidence, judge the fit and make the decision.",
  },
] as const;

const LATER_STEPS: readonly LaterStepItem[] = [
  {
    title: "Weigh up people you've found",
    description: "Comparing happens there. This page doesn't keep a shortlist.",
    cta: "Compare Professionals",
    href: "/for-buyers/compare-professionals",
  },
  {
    title: "Ask providers to propose",
    description: "Nothing is requested or sent from this page.",
    cta: "Request Proposals",
    href: "/proposals/new",
  },
  {
    title: "Understand how payments work",
    description: "Read what applies before you rely on it.",
    cta: "Payment Protection",
    href: "/payment-protection",
  },
  {
    title: "Learn before you choose",
    description: "Guidance written for buyers.",
    cta: "Buyer Guides",
    href: "/guides/buyers",
  },
] as const;

const LEAVE_THESE_OUT = [
  "Personal identifiers",
  "Financial details",
  "Client files",
  "Health records",
  "Passwords or credentials",
] as const;

const RELATED_PAGES: readonly RelatedPageItem[] = [
  { label: "Professional Verification", href: "/verification" },
  { label: "Professional Disclaimer", href: "/professional-disclaimer" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Customer Support", href: "/support" },
  { label: "Platform Overview", href: "/overview" },
] as const;

const EXPERTISE_FAQS: readonly FaqEntry[] = [
  {
    question: "Which route should I choose?",
    answer:
      "Browse individuals, firms or services, depending on the expertise you need. If you already know what you need done, you can describe it in Post a Requirement.",
  },
  {
    question: "Can I describe a specific requirement?",
    answer:
      "Yes. You can draft and review a requirement before submitting; submitting is not an award, contract, or payment.",
  },
  {
    question: "Does ZoikoRum recommend a provider?",
    answer:
      "No. ZoikoRum provides infrastructure and does not select, certify, or recommend a specific provider.",
  },
  {
    question: "What should I share?",
    answer:
      "Share only the work context needed to understand the need, and leave out personal identifiers, financial details, client files, health records, or credentials.",
  },
  {
    question: "Do I need an account?",
    answer:
      "You can browse and read guidance without an account; signing in is required for saved criteria or account-scoped actions.",
  },
  {
    question: "What if a provider shows no verification?",
    answer:
      "Missing or unverified status means no current check is shown on the profile; review the provider's details and scope directly.",
  },
] as const;

export default function FindExpertiseGuidesSuite() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. Provider Type Comparison Table Section */}
      <section
        id="provider-type-comparison"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
              A person, a firm or a service?
            </h2>
            <p className="text-sm text-[#52605D]">
              You can switch at any time. Choosing one doesn&apos;t rule out the
              others.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] table-fixed border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-black/10 text-sm sm:text-base font-bold text-[#102029]">
                  <th className="w-[20%] py-4 pr-4">
                    <span className="sr-only">Dimension</span>
                  </th>
                  <th className="w-[26.6%] py-4 pr-6">Professional</th>
                  <th className="w-[26.6%] py-4 pr-6">Firm</th>
                  <th className="w-[26.6%] py-4">Service</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {PROVIDER_COMPARISON_ROWS.map((row) => (
                  <tr key={row.aspect} className="align-top">
                    <th
                      scope="row"
                      className="py-5 pr-4 font-semibold text-[#0E6A58]"
                    >
                      {row.aspect}
                    </th>
                    <td className="py-5 pr-6 text-[#34403D] leading-relaxed">
                      {row.professional}
                    </td>
                    <td className="py-5 pr-6 text-[#34403D] leading-relaxed">
                      {row.firm}
                    </td>
                    <td className="py-5 text-[#34403D] leading-relaxed">
                      {row.service}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 2. Start With a Category Section */}
      <section
        id="start-with-category"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2.5 max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
              Or start with a category
            </h2>
            <p className="text-sm text-[#52605D] leading-relaxed">
              Each category explains the kinds of work it covers. It
              doesn&apos;t show who is available.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-2">
            {CATEGORIES.map((category) => (
              <Link
                key={category.title}
                href={category.href}
                className="group border-t border-black/10 py-6 flex items-center justify-between gap-4 hover:border-[#0E6A58] transition-colors"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm sm:text-base font-bold text-[#102029] group-hover:text-[#0E6A58] transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-xs text-[#52605D]">
                    {category.description}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#34403D] group-hover:text-[#0E6A58] group-hover:translate-x-1 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Five Questions to Answer First Section */}
      <section
        id="five-questions"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2.5 max-w-lg">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
                Five questions to answer first
              </h2>
              <p className="text-sm text-[#52605D] leading-relaxed">
                Rough answers are enough. They make it easier to tell which
                provider fits.
              </p>
            </div>

            <dl className="divide-y divide-black/10 border-t border-b border-black/10">
              {FIVE_QUESTIONS.map((item) => (
                <div
                  key={item.term}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <dt className="sm:col-span-4 text-xs sm:text-sm font-bold text-[#102029]">
                    {item.term}
                  </dt>
                  <dd className="sm:col-span-8 text-xs sm:text-sm text-[#52605D] leading-relaxed">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[3/3.6] rounded-3xl overflow-hidden bg-[#ECEBE6]">
              <Image
                src="/images/find-expertise/4.png"
                alt="Buyer planning discovery criteria before comparing providers"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. You Choose the Provider Section */}
      <section
        id="you-choose-provider"
        className="w-full bg-[#091514] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            You choose the provider
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {ROLE_CHOICES.map((role) => (
              <div
                key={role.actor}
                className="border-t border-white/15 pt-5 flex flex-col gap-2.5"
              >
                <h3 className="text-sm sm:text-base font-bold text-white">
                  {role.actor}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  {role.summary}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs text-white/60 leading-relaxed max-w-2xl">
            Verification covers defined checks at a point in time. It does not
            guarantee suitability or outcomes.
          </p>
        </div>
      </section>

      {/* 5. Further Along Already & Keep Private Details Private Section */}
      <section
        id="further-along"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col gap-3">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029] leading-[1.12]">
                Further along
                <br />
                already?
              </h2>
              <p className="text-sm text-[#52605D] leading-relaxed max-w-xs">
                These pages for buyers handle the later steps. You can use them
                in any order.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10">
              {LATER_STEPS.map((step) => (
                <div
                  key={step.title}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm sm:text-base font-bold text-[#102029]">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52605D]">
                      {step.description}
                    </p>
                  </div>
                  <Link
                    href={step.href}
                    className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white hover:bg-[#EFEFE9] px-4 py-2 text-xs font-semibold text-[#102029] transition-colors shrink-0 w-fit"
                  >
                    <span>{step.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-black/10 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 flex flex-col gap-3">
              <h3 className="text-xl sm:text-2xl font-bold text-[#102029]">
                Keep private details private
              </h3>
              <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed max-w-md">
                This page doesn&apos;t ask you to type or upload anything. When
                you post a requirement, share only the context someone needs to
                understand the work.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-3">
              <h4 className="text-xs font-bold text-[#102029]">
                Leave these out
              </h4>
              <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-[#34403D]">
                {LEAVE_THESE_OUT.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <X className="w-3.5 h-3.5 text-[#C2410C] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Common Questions, Related Pages & Closing Banner Section */}
      <section
        id="find-expertise-faq-and-cta"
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
              {EXPERTISE_FAQS.map((item, idx) => {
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
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Ready to look?
              </h2>
              <p className="text-sm text-white/85 max-w-md leading-relaxed">
                Start with the path that sounds most like you. You can always
                come back and try another.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold">
                <Link
                  href="/professionals"
                  className="rounded-full bg-white px-5 py-2.5 text-[#102029] hover:bg-[#F5F5F2] transition-colors"
                >
                  Browse Professionals
                </Link>
                <Link
                  href="/firms"
                  className="rounded-full border border-white/40 px-5 py-2.5 text-white hover:bg-white/10 transition-colors"
                >
                  Browse Firms
                </Link>
                <Link
                  href="/requirements/new"
                  className="rounded-full border border-white/40 px-5 py-2.5 text-white hover:bg-white/10 transition-colors"
                >
                  Post a Requirement
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-60">
              <Image
                src="/images/find-expertise/5.png"
                alt="Reviewing engagement criteria and specifications at a desk"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
