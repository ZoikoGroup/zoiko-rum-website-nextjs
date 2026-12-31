"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, ChevronUp } from "lucide-react";

interface ProposalField {
  readonly label: string;
  readonly summary: string;
}

interface RequestPoint {
  readonly title: string;
  readonly description: string;
}

interface ExamplePair {
  readonly vague: string;
  readonly clearer: string;
}

interface FlowStep {
  readonly title: string;
  readonly description: string;
}

interface ReviewCriterion {
  readonly label: string;
  readonly question: string;
}

interface ComparisonRow {
  readonly dimension: string;
  readonly comparing: string;
  readonly reviewing: string;
}

interface RelianceCard {
  readonly title: string;
  readonly description: string;
  readonly cta: string;
  readonly href: string;
}

interface RelatedPage {
  readonly label: string;
  readonly href: string;
}

interface ProposalFaq {
  readonly question: string;
  readonly answer: string;
}

const PROPOSAL_FIELDS: readonly ProposalField[] = [
  {
    label: "Scope",
    summary: "The work covered, and what is left out.",
  },
  {
    label: "Approach",
    summary: "Methods, phases and who is responsible for what.",
  },
  {
    label: "Deliverables",
    summary: "What you would receive and how you would accept it.",
  },
  {
    label: "Timing",
    summary: "Estimated milestones. An estimate is not a guarantee.",
  },
  {
    label: "Commercial terms",
    summary: "The basis for the price, assumptions and payment terms.",
  },
  {
    label: "Dependencies",
    summary:
      "What the professional needs from you, such as access or approvals.",
  },
] as const;

const REQUEST_POINTS: readonly RequestPoint[] = [
  {
    title: "Outcome",
    description: "The problem to solve and what success would look like.",
  },
  {
    title: "Scope",
    description: "What is included and what is not.",
  },
  {
    title: "Context",
    description:
      "Your industry, environment and constraints, in general terms.",
  },
  {
    title: "Timing",
    description: "Your preferred schedule, dependencies and flexibility.",
  },
  {
    title: "Budget",
    description: "A range, if you want to give one. It's optional.",
  },
  {
    title: "Evaluation",
    description:
      "How you'll judge experience, approach, deliverables and communication.",
  },
] as const;

const EXAMPLE_PAIRS: readonly ExamplePair[] = [
  {
    vague: "I need help with software.",
    clearer:
      "I need an assessment of integration options for two business systems, including constraints and proposed deliverables.",
  },
  {
    vague: "Need a consultant ASAP.",
    clearer:
      "I need a scoped advisory engagement with a desired timeline and defined decision criteria.",
  },
] as const;

const AGREEMENT_STEPS: readonly FlowStep[] = [
  {
    title: "Prepare",
    description:
      "Define the outcome, context, any budget limits and how you'll decide.",
  },
  {
    title: "Request",
    description:
      "Use Post a Requirement, and review everything before you submit.",
  },
  {
    title: "Review",
    description:
      "If you receive responses, weigh up scope, experience, assumptions and terms.",
  },
  {
    title: "Agree next steps",
    description:
      "Continue through the engagement and contract channels that are supported.",
  },
] as const;

const REVIEW_CRITERIA: readonly ReviewCriterion[] = [
  {
    label: "Scope fit",
    question: "Does the work match your outcome and exclusions?",
  },
  {
    label: "Relevant experience",
    question: "Is there current evidence you can trace to this professional?",
  },
  {
    label: "Deliverables",
    question: "Are the outputs, dependencies and acceptance criteria clear?",
  },
  {
    label: "Timeline",
    question: "Are the milestones and assumptions realistic and written down?",
  },
  {
    label: "Commercial clarity",
    question:
      "Do you understand fees, changes, cancellation and payment terms?",
  },
  {
    label: "Risk",
    question:
      "Have you settled privacy, access, licensing and confidentiality?",
  },
] as const;

const COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    dimension: "When",
    comparing: "Before you ask anyone",
    reviewing: "After professionals respond",
  },
  {
    dimension: "What you look at",
    comparing: "Profiles, capabilities and evidence",
    reviewing: "Answers to your particular requirement",
  },
  {
    dimension: "Where it happens",
    comparing: "On Compare Professionals",
    reviewing: "In your private requests, after you sign in",
  },
] as const;

const RELIANCE_CARDS: readonly RelianceCard[] = [
  {
    title: "Payment Protection",
    description:
      "Not every request, proposal or engagement is covered. It depends on the product, the terms and the jurisdiction, so read the details before you pay.",
    cta: "Payment Protection",
    href: "/payment-protection",
  },
  {
    title: "Independent providers",
    description:
      "ZoikoRum provides marketplace and engagement infrastructure. Independent professionals prepare proposals and provide the services under the terms you agree.",
    cta: "Professional Disclaimer",
    href: "/professional-disclaimer",
  },
  {
    title: "Verification",
    description:
      "Checks may be available on a profile. Each one has a scope and a date, and none of them guarantees a result.",
    cta: "Professional Verification",
    href: "/verification",
  },
] as const;

const RELATED_PAGES: readonly RelatedPage[] = [
  { label: "Compare Professionals", href: "/for-buyers/compare-professionals" },
  { label: "Payment Protection", href: "/payment-protection" },
  { label: "Buyer Guides", href: "/guides/buyers" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Customer Support", href: "/support" },
] as const;

const PROPOSAL_FAQS: readonly ProposalFaq[] = [
  {
    question: "What is a proposal?",
    answer:
      "A professional's suggested approach to a defined need. It may describe scope, deliverables, timing and terms.",
  },
  {
    question: "How do I request one?",
    answer:
      "Use Post a Requirement to describe the outcome, scope, constraints, and decision criteria, then review your details before submitting.",
  },
  {
    question: "Will I receive proposals?",
    answer:
      "Responses are prepared independently by professionals and are never guaranteed.",
  },
  {
    question: "Can I compare professionals first?",
    answer:
      "Yes. Use Compare Professionals to review side-by-side profiles, missing-data states, and defined checks before asking anyone.",
  },
  {
    question: "Are payments protected?",
    answer:
      "Coverage depends on the product, applicable terms, and jurisdiction; review Payment Protection details before paying.",
  },
  {
    question: "What should I share?",
    answer:
      "Share only the context needed to scope the work and leave out personal identifiers, financial details, client files, health records, or credentials.",
  },
  {
    question: "What if nobody responds?",
    answer:
      "You can adjust your scope or timing, explore another discovery path in Find Expertise, or revisit your criteria later.",
  },
] as const;

export default function RequestProposalsSuite() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. What a proposal may include */}
      <section
        id="proposal-contents"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029] leading-[1.12]">
              What a proposal
              <br />
              may include
            </h2>
            <p className="text-sm text-[#52605D] leading-relaxed">
              There is no single format. Each professional decides what to
              propose, and the final fields and terms come from the proposal and
              agreement themselves.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-3xl bg-white border border-black/10 shadow-[0_8px_24px_#0000000A] px-6 sm:px-8 divide-y divide-black/10">
              {PROPOSAL_FIELDS.map((field) => (
                <div
                  key={field.label}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-4 text-xs sm:text-sm font-bold text-[#102029]">
                    {field.label}
                  </span>
                  <span className="sm:col-span-8 text-xs sm:text-sm text-[#52605D] leading-relaxed">
                    {field.summary}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Prepare a request & Illustrative examples */}
      <section
        id="proposal-checklist"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029] leading-[1.12]">
              Prepare a request
              <br />
              professionals can understand
            </h2>
            <p className="text-sm sm:text-base text-[#52605D] leading-relaxed">
              A clear requirement helps professionals see the outcome, scope and
              constraints you have in mind. Think through these six points
              first.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {REQUEST_POINTS.map((point) => (
              <div key={point.title} className="flex items-start gap-3.5">
                <span className="w-6 h-6 rounded-full bg-[#DCEBE6] text-[#0E6A58] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm sm:text-base font-bold text-[#102029]">
                    {point.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 pt-2">
            <div className="flex flex-col gap-1">
              <h3 className="text-lg sm:text-xl font-bold text-[#102029]">
                A little detail goes a long way
              </h3>
              <p className="text-xs text-[#52605D]">
                These examples are illustrative. They are not live requests.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {EXAMPLE_PAIRS.map((pair) => (
                <div
                  key={pair.vague}
                  className="rounded-2xl overflow-hidden border border-black/10 flex flex-col"
                >
                  <div className="bg-[#F5F4F0] px-5 py-4 flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-[#52605D]">
                      Too vague
                    </span>
                    <p className="text-xs sm:text-sm text-[#102029]">
                      &ldquo;{pair.vague}&rdquo;
                    </p>
                  </div>
                  <div className="bg-[#DCEBE6] px-5 py-4 flex flex-col gap-1 flex-1">
                    <span className="text-[11px] font-semibold text-[#0E6A58]">
                      Clearer
                    </span>
                    <p className="text-xs sm:text-sm text-[#102029] leading-relaxed">
                      &ldquo;{pair.clearer}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. From request to agreement */}
      <section
        id="request-to-agreement"
        className="w-full bg-[#091514] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            From request to agreement
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {AGREEMENT_STEPS.map((step) => (
              <div key={step.title} className="flex flex-col gap-3">
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full border border-[#4ED4A4]/70 shrink-0"
                />
                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <p className="border-t border-white/15 pt-5 text-xs text-white/65">
            No step happens automatically. Nobody is invited, chosen or awarded
            work on your behalf, and there is no promised response time.
          </p>
        </div>
      </section>

      {/* 4. Review proposals with confidence */}
      <section
        id="review-proposals"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2 max-w-xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
                Review proposals with confidence
              </h2>
              <p className="text-sm text-[#52605D] leading-relaxed">
                Ask the same questions of every proposal. There is no automatic
                score or ranking.
              </p>
            </div>

            <dl className="divide-y divide-black/10 border-t border-b border-black/10">
              {REVIEW_CRITERIA.map((item) => (
                <div
                  key={item.label}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <dt className="sm:col-span-4 text-xs sm:text-sm font-bold text-[#102029]">
                    {item.label}
                  </dt>
                  <dd className="sm:col-span-8 text-xs sm:text-sm text-[#52605D] leading-relaxed">
                    {item.question}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/4.2] rounded-3xl overflow-hidden bg-[#ECEBE6]">
              <Image
                src="/images/request-proposals/1.png"
                alt="Reviewing written proposals and scope terms at a desk"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Comparing vs. Reviewing & Know what you're relying on */}
      <section
        id="comparing-vs-reviewing"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-14">
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029] leading-[1.12] max-w-xl">
              Comparing people is different
              <br />
              from reviewing proposals
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] table-fixed border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-black/10 text-sm font-bold text-[#102029]">
                    <th className="w-[20%] py-4 pr-4">
                      <span className="sr-only">Dimension</span>
                    </th>
                    <th className="w-[40%] py-4 pr-6">
                      Comparing professionals
                    </th>
                    <th className="w-[40%] py-4">Reviewing proposals</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.dimension} className="align-top">
                      <th
                        scope="row"
                        className="py-4 pr-4 font-semibold text-[#0E6A58]"
                      >
                        {row.dimension}
                      </th>
                      <td className="py-4 pr-6 text-[#34403D]">
                        {row.comparing}
                      </td>
                      <td className="py-4 text-[#34403D]">{row.reviewing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <Link
                href="/for-buyers/compare-professionals"
                className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white hover:bg-[#EFEFE9] px-5 py-2.5 text-xs font-semibold text-[#102029] transition-colors"
              >
                Compare Professionals
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#102029]">
              Know what you&apos;re relying on
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
              {RELIANCE_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl bg-white border border-black/10 p-6 flex flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-2">
                    <h3 className="text-base font-bold text-[#102029]">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E6A58] hover:underline"
                  >
                    <span>{card.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Common questions & Closing banner */}
      <section
        id="request-proposals-faq"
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
              {PROPOSAL_FAQS.map((item, idx) => {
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
                Ready to describe
                <br />
                your project?
              </h2>
              <p className="text-sm text-white/85 max-w-md leading-relaxed">
                You&apos;ll review everything before you submit it.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold">
                <Link
                  href="/requirements/new"
                  className="rounded-full bg-white px-5 py-2.5 text-[#102029] hover:bg-[#F5F5F2] transition-colors"
                >
                  Post a Requirement
                </Link>
                <Link
                  href="/services"
                  className="rounded-full border border-white/40 px-5 py-2.5 text-white hover:bg-white/10 transition-colors"
                >
                  Find Expertise
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-60">
              <Image
                src="/images/request-proposals/2.png"
                alt="Team member mapping out project requirements on a wall board"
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
