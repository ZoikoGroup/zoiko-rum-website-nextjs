"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

interface StartingCard {
  readonly title: string;
  readonly summary: string;
  readonly cta: string;
  readonly href: string;
}

interface SourcingArea {
  readonly title: string;
  readonly description: string;
}

interface JourneyStep {
  readonly title: string;
  readonly description: string;
  readonly cta: string;
  readonly href: string;
}

interface ChecklistGroup {
  readonly heading: string;
  readonly items: readonly string[];
}

interface StakeholderQuestion {
  readonly role: string;
  readonly question: string;
}

interface GovernanceLinkItem {
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

interface ReliancePillar {
  readonly title: string;
  readonly description: string;
}

interface RelatedPageLink {
  readonly label: string;
  readonly href: string;
}

interface ProcurementFaq {
  readonly question: string;
  readonly answer: string;
}

const STARTING_CARDS: readonly StartingCard[] = [
  {
    title: "I'm exploring expertise",
    summary:
      "Look at independent professionals, firms and services in the marketplace.",
    cta: "Explore Expertise",
    href: "/services",
  },
  {
    title: "I'm preparing requirements",
    summary:
      "Work through the checklist with your team before you contact anyone.",
    cta: "See the Checklist",
    href: "#readiness-checklist",
  },
  {
    title: "I need an enterprise conversation",
    summary:
      "Talk about your organization's needs, and ask which capabilities apply to you.",
    cta: "Request Enterprise Demo",
    href: "/enterprise/demo",
  },
] as const;

const SOURCING_AREAS: readonly SourcingArea[] = [
  {
    title: "Discover expertise",
    description:
      "Identify the specialist skills, sectors and experience that matter.",
  },
  {
    title: "Evaluate options",
    description:
      "Compare the professional information available, and set your due diligence questions.",
  },
  {
    title: "Clarify scope",
    description:
      "Prepare objectives, milestones, deliverables and acceptance criteria.",
  },
  {
    title: "Align stakeholders",
    description:
      "Work out who must review commercial, risk and operational decisions.",
  },
  {
    title: "Document decisions",
    description:
      "Decide which records and evidence your organization needs to keep.",
  },
] as const;

const JOURNEY_STEPS: readonly JourneyStep[] = [
  {
    title: "Define the need",
    description: "Write down your objectives and constraints with your team.",
    cta: "Checklist",
    href: "#readiness-checklist",
  },
  {
    title: "Explore",
    description: "Look for relevant professionals, firms and services.",
    cta: "Find Expertise",
    href: "/services",
  },
  {
    title: "Evaluate",
    description:
      "Review people side by side, and check what each verification covers.",
    cta: "Compare Professionals",
    href: "/for-buyers/compare-professionals",
  },
  {
    title: "Request",
    description: "Ask for proposals against the same clear brief.",
    cta: "Request Proposals",
    href: "/proposals/new",
  },
  {
    title: "Engage",
    description:
      "Your signed agreements and enabled services govern contracts, payment and approvals.",
    cta: "Payment Protection",
    href: "/payment-protection",
  },
] as const;

const CHECKLIST_GROUPS: readonly ChecklistGroup[] = [
  {
    heading: "Business case",
    items: ["Intended outcome", "Budget authority", "Measurable acceptance"],
  },
  {
    heading: "Provider criteria",
    items: [
      "Relevant experience",
      "References",
      "Current credentials",
      "Jurisdiction fit",
    ],
  },
  {
    heading: "Commercial",
    items: [
      "Scope and milestones",
      "Ownership and dependencies",
      "Price basis",
      "Cancellation terms",
    ],
  },
  {
    heading: "Security and privacy",
    items: [
      "Data sensitivity",
      "Access boundaries",
      "Confidentiality",
      "Review obligations",
    ],
  },
  {
    heading: "Approvals",
    items: ["Internal approvers", "Escalation paths"],
  },
] as const;

const STAKEHOLDER_QUESTIONS: readonly StakeholderQuestion[] = [
  {
    role: "Procurement director",
    question:
      "Does specialist sourcing fit our oversight and vendor assessment?",
  },
  {
    role: "Department requester",
    question:
      "How do I find expertise, and how does my request move forward here?",
  },
  {
    role: "Approver",
    question: "What is within my authority, and what evidence do I need?",
  },
  {
    role: "Security and legal",
    question: "What are the privacy, due diligence, contract and data limits?",
  },
  {
    role: "Executive",
    question: "Does this way of engaging experts suit us?",
  },
] as const;

const GOVERNANCE_LINKS: readonly GovernanceLinkItem[] = [
  {
    title: "Policy Controls",
    description:
      "Which procurement rules and evidence does your organization require?",
    href: "/governance/policy-engine",
  },
  {
    title: "Approvals & Authority",
    description:
      "Who can sign off, and up to what limit? Your own policy decides this.",
    href: "/enterprise/approvals-authority",
  },
  {
    title: "SSO & Integrations",
    description:
      "How should people sign in, and which systems would need to connect?",
    href: "/enterprise/sso-integrations",
  },
  {
    title: "Reporting & Exports",
    description: "What records do you need, and who may see them?",
    href: "/enterprise/reporting-exports",
  },
] as const;

const RELIANCE_PILLARS: readonly ReliancePillar[] = [
  {
    title: "Verification has limits",
    description:
      "Each check covers a specific thing. It doesn't guarantee that a provider suits your work.",
  },
  {
    title: "The decision stays yours",
    description:
      "Your organization is responsible for its procurement decisions. Navigating or browsing here approves nothing.",
  },
  {
    title: "Agreements set the terms",
    description:
      "Contract and payment terms depend on your actual agreements and the services enabled for you.",
  },
] as const;

const RELATED_PAGES: readonly RelatedPageLink[] = [
  { label: "Browse Firms", href: "/firms" },
  { label: "Professional Verification", href: "/verification" },
  { label: "Security Overview", href: "/security" },
  { label: "Professional Disclaimer", href: "/professional-disclaimer" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
] as const;

const PROCUREMENT_FAQS: readonly ProcurementFaq[] = [
  {
    question: "What is enterprise procurement on ZoikoRum?",
    answer:
      "It is a way to explore how professional expertise discovery and engagement considerations may fit organizational sourcing needs. Available platform capabilities depend on the applicable offering.",
  },
  {
    question: "Can we evaluate multiple professionals?",
    answer:
      "Yes. You can review profiles side by side in Compare Professionals to compare stated details, gaps, and check scopes.",
  },
  {
    question: "Does ZoikoRum approve our suppliers?",
    answer:
      "No. Your organization remains responsible for supplier selection, due diligence, and procurement approvals.",
  },
  {
    question: "Can we use our own policies?",
    answer:
      "Yes. Your internal policy controls, authority tiers, and contract terms govern how your team evaluates and engages providers.",
  },
  {
    question: "How do we discuss enterprise needs?",
    answer:
      "Request an enterprise demo or contact the team to review applicable scope, configuration, and contract terms.",
  },
] as const;

export default function EnterpriseProcurementSuite() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. White Section: Where Are You Starting From? */}
      <section
        id="where-are-you-starting"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
            Where are you starting from?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {STARTING_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-3xl bg-[#F5F5F2] p-7 sm:p-8 flex flex-col justify-between gap-7"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-[#102029] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed">
                    {card.summary}
                  </p>
                </div>

                <Link
                  href={card.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0E6A58] hover:bg-[#0B5547] px-5 py-2.5 text-xs font-semibold text-white transition-colors w-fit"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Warm Off-White Section: What Good Sourcing Covers + Image */}
      <section
        id="what-good-sourcing-covers"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/4.3] rounded-3xl overflow-hidden bg-[#ECEBE6]">
              <Image
                src="/images/enterprise-procurement/2.png"
                alt="Enterprise stakeholders reviewing sourcing plans at a table"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
                What good sourcing covers
              </h2>
              <p className="text-sm text-[#52605D] leading-relaxed">
                Use these five areas to plan. They describe your team&apos;s
                work, not automatic platform features.
              </p>
            </div>

            <dl className="divide-y divide-black/10 border-t border-b border-black/10">
              {SOURCING_AREAS.map((area) => (
                <div key={area.title} className="py-4 flex flex-col gap-1">
                  <dt className="text-sm font-bold text-[#102029]">
                    {area.title}
                  </dt>
                  <dd className="text-xs sm:text-sm text-[#52605D] leading-relaxed">
                    {area.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 3. Dark Charcoal Section: From Need to Engagement */}
      <section
        id="from-need-to-engagement"
        className="w-full bg-[#091514] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              From need to engagement
            </h2>
            <p className="text-sm text-white/70">
              Follow the steps in order, or join where you are.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {JOURNEY_STEPS.map((step) => (
              <div
                key={step.title}
                className="border-t border-[#4ED4A4]/60 pt-5 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="text-base font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs text-white/70 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <Link
                  href={step.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ED4A4] hover:underline"
                >
                  <span>{step.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. White Section: Procurement Readiness Checklist */}
      <section
        id="readiness-checklist"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
              Procurement readiness checklist
            </h2>
            <p className="text-sm text-[#52605D]">
              Settle these points internally before you ask for proposals.
            </p>
          </div>

          <div className="rounded-3xl border border-black/10 bg-white divide-y lg:divide-y-0 lg:divide-x divide-black/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 overflow-hidden">
            {CHECKLIST_GROUPS.map((group) => (
              <div key={group.heading} className="p-6 flex flex-col gap-3.5">
                <h3 className="text-sm font-bold text-[#102029]">
                  {group.heading}
                </h3>
                <ul className="flex flex-col gap-2.5 text-xs text-[#52605D]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#0E6A58] shrink-0 mt-1.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Warm Off-White Section: Stakeholder Questions & Plan Governance */}
      <section
        id="stakeholders-and-governance"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col gap-3">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029] leading-[1.12]">
                Questions your
                <br />
                colleagues will ask
              </h2>
              <p className="text-sm text-[#52605D] leading-relaxed max-w-xs">
                Bring these people in early, so nobody sees the request for the
                first time at sign-off.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-3xl bg-white border border-black/10 shadow-[0_8px_24px_#0000000A] px-6 sm:px-8 divide-y divide-black/10">
                {STAKEHOLDER_QUESTIONS.map((item) => (
                  <div
                    key={item.role}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <dt className="sm:col-span-4 text-xs sm:text-sm font-bold text-[#102029] leading-snug">
                      {item.role}
                    </dt>
                    <dd className="sm:col-span-8 text-xs sm:text-sm text-[#52605D] leading-relaxed">
                      {item.question}
                    </dd>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col gap-3">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029] leading-[1.12]">
                Plan your
                <br />
                governance
              </h2>
              <p className="text-sm text-[#52605D] leading-relaxed max-w-xs">
                Don&apos;t assume a control is active. Confirm what applies to
                your organization and product configuration.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10">
              {GOVERNANCE_LINKS.map((item) => (
                <div
                  key={item.title}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm sm:text-base font-bold text-[#102029]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52605D]">
                      {item.description}
                    </p>
                  </div>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white hover:bg-[#EFEFE9] px-4 py-2 text-xs font-semibold text-[#102029] transition-colors shrink-0 w-fit"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Dark Charcoal Section: What to Rely On, and What to Check */}
      <section
        id="what-to-rely-on"
        className="w-full bg-[#091514] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            What to rely on, and what to check
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {RELIANCE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="border-t border-white/15 pt-5 flex flex-col gap-2"
              >
                <h3 className="text-base font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. White Section: Common Questions + Teal Closing Banner */}
      <section
        id="procurement-faq-and-cta"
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
              {PROCUREMENT_FAQS.map((item, idx) => {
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
                Take the next step
                <br />
                when you&apos;re ready
              </h2>
              <p className="text-sm text-white/85 max-w-md leading-relaxed">
                Look at the expertise available now, or arrange a conversation
                about your organization&apos;s needs.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold">
                <Link
                  href="/enterprise/demo"
                  className="rounded-full bg-white px-5 py-2.5 text-[#102029] hover:bg-[#F5F5F2] transition-colors"
                >
                  Request Enterprise Demo
                </Link>
                <Link
                  href="/services"
                  className="rounded-full border border-white/40 px-5 py-2.5 text-white hover:bg-white/10 transition-colors"
                >
                  Explore Expertise
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-60">
              <Image
                src="/images/enterprise-procurement/3.png"
                alt="Enterprise executive reviewing sourcing strategy overlooking city skyline"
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
