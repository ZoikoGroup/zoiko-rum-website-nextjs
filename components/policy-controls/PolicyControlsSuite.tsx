"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

interface ExceptionStageCard {
  readonly stage: string;
  readonly description: string;
}

interface PolicyLifecycleStep {
  readonly title: string;
  readonly description: string;
}

interface RoleDutyRow {
  readonly role: string;
  readonly may: string;
  readonly shouldnt: string;
}

interface ScopeCard {
  readonly title: string;
  readonly description: string;
  readonly cta?: string;
  readonly href?: string;
  readonly active?: boolean;
}

interface EnterpriseLink {
  readonly label: string;
  readonly href: string;
}

interface PolicyFaq {
  readonly question: string;
  readonly answer: string;
}

const EXCEPTION_STAGES: readonly ExceptionStageCard[] = [
  {
    stage: "Initiated",
    description:
      "The requester records the reason, and the policy version it relates to.",
  },
  {
    stage: "Submitted",
    description:
      "The request is fixed as sent. Submitting it approves nothing.",
  },
  {
    stage: "Under review",
    description:
      "An authorized reviewer weighs the evidence and checks for conflicts of interest.",
  },
  {
    stage: "Decided",
    description:
      "It is approved, denied, withdrawn or expired. The record shows who decided, and when.",
  },
] as const;

const POLICY_LIFECYCLE_STEPS: readonly PolicyLifecycleStep[] = [
  {
    title: "Define",
    description: "A policy owner drafts the rule, or a change to it.",
  },
  {
    title: "Review",
    description:
      "Someone else checks material changes, where your policy requires it.",
  },
  {
    title: "Apply",
    description:
      "The new version starts on a stated date, in a stated time zone.",
  },
  {
    title: "Monitor",
    description: "Auditors and owners look at how the rule works in practice.",
  },
  {
    title: "Revise",
    description:
      "A new version replaces the old one. Past decisions keep their original record.",
  },
] as const;

const ROLE_DUTY_ROWS: readonly RoleDutyRow[] = [
  {
    role: "Employee",
    may: "View the published policy that applies, and submit an eligible request",
    shouldnt: "See policies outside their role",
  },
  {
    role: "Manager",
    may: "Review the exceptions assigned to them",
    shouldnt: "Review without delegated authority",
  },
  {
    role: "Policy owner",
    may: "Draft and propose changes within their scope",
    shouldnt:
      "Approve their own material change where a second person must check",
  },
  {
    role: "Approver",
    may: "Authorize decisions within explicit authority",
    shouldnt:
      "Decide beyond that authority, or on their own request where forbidden",
  },
  {
    role: "Auditor",
    may: "Read approved evidence",
    shouldnt: "Change it",
  },
] as const;

const SCOPE_CARDS: readonly ScopeCard[] = [
  {
    title: "Policy Controls",
    description:
      "The constraints, the conditions and the rules for exceptions. That's this page.",
    active: true,
  },
  {
    title: "Approvals & Authority",
    description:
      "Who may decide, how authority is delegated, and who gives the final authorization.",
    cta: "Approvals & Authority",
    href: "/enterprise/approvals-authority",
  },
  {
    title: "Enterprise Procurement",
    description:
      "The sourcing journey, from defining a need to engaging a provider.",
    cta: "Enterprise Procurement",
    href: "/enterprise/procurement",
  },
] as const;

const MORE_FOR_ENTERPRISE: readonly EnterpriseLink[] = [
  { label: "Enterprise Procurement", href: "/enterprise/procurement" },
  { label: "Approvals & Authority", href: "/enterprise/approvals-authority" },
  { label: "SSO & Integrations", href: "/enterprise/sso-integrations" },
  { label: "Reporting & Exports", href: "/enterprise/reporting-exports" },
] as const;

const POLICY_FAQS: readonly PolicyFaq[] = [
  {
    question: "What are policy controls?",
    answer:
      "Rules and review processes organizations use to guide purchasing decisions, documentation and exceptions.",
  },
  {
    question: "Are policy controls the same as approvals?",
    answer:
      "No. Policy controls define the rules, eligibility, and conditions; approvals and authority define who may authorize decisions within them.",
  },
  {
    question: "Can exceptions be reviewed?",
    answer:
      "Yes. Exceptions should follow a recorded reason, authorized review, defined limits, and an audit trail.",
  },
  {
    question: "Do controls guarantee compliance?",
    answer:
      "No. Actual capabilities and compliance outcomes depend on approved scope, configuration, governance, and contract terms.",
  },
  {
    question: "How can we evaluate fit?",
    answer:
      "Map your policy areas, version history requirements, separation of duties, and export needs before discussing enterprise requirements.",
  },
] as const;

export default function PolicyControlsSuite() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. Dark Slate Section: Exception Review Lifecycle */}
      <section
        id="exceptions-and-records"
        className="w-full bg-[#091514] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.12]">
              How an exception could
              <br />
              move through review
            </h2>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed lg:text-right">
              Use this as a model for your own process.
              <br />
              Nothing about it is automatic.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXCEPTION_STAGES.map((item) => (
              <div
                key={item.stage}
                className="rounded-2xl bg-[#152425] border border-white/10 p-6 flex flex-col gap-4"
              >
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full bg-[#4ED4A4] shrink-0"
                />
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-base font-bold text-white">
                    {item.stage}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-white/65 leading-relaxed max-w-4xl">
            <strong className="font-semibold text-white">
              After a decision
            </strong>
            , an exception still has limits: what it covers, how long it lasts,
            its conditions, and how it can be revoked. An expired exception
            can&apos;t be reused.
          </p>
        </div>
      </section>

      {/* 2. White Section: Policy Versioning Lifecycle + Image */}
      <section
        id="policy-governance"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[3.4/4] rounded-3xl overflow-hidden bg-[#ECEBE6]">
              <Image
                src="/images/policy-controls/1.png"
                alt="Mapping policy workflows and governance diagrams on a wall board"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
                How a policy changes over time
              </h2>
              <p className="text-sm text-[#52605D] leading-relaxed">
                People need to know which version applied on the day they made a
                decision.
              </p>
            </div>

            <dl className="divide-y divide-black/10 border-t border-b border-black/10">
              {POLICY_LIFECYCLE_STEPS.map((step) => (
                <div
                  key={step.title}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
                >
                  <dt className="sm:col-span-3 text-xs sm:text-sm font-bold text-[#102029]">
                    {step.title}
                  </dt>
                  <dd className="sm:col-span-9 text-xs sm:text-sm text-[#52605D] leading-relaxed">
                    {step.description}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="rounded-2xl bg-[#F5F5F2] px-5 py-4 text-xs text-[#34403D] leading-relaxed">
              Decide in advance which policy wins when two apply. Any emergency
              override should be approved, logged, time-limited and reviewed
              afterward.
            </div>
          </div>
        </div>
      </section>

      {/* 3. Warm Off-White Section: Roles & Scope Boundary */}
      <section
        id="who-does-what"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-14">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
                Who does what
              </h2>
              <p className="text-sm text-[#52605D] leading-relaxed">
                Seeing, proposing, approving and auditing a policy are separate
                jobs. Your organization decides who holds each one.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] table-fixed border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-black/10 text-xs font-semibold text-[#52605D]">
                    <th className="w-[22%] py-3.5 pr-4">Role</th>
                    <th className="w-[39%] py-3.5 pr-6">May</th>
                    <th className="w-[39%] py-3.5">Shouldn&apos;t</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  {ROLE_DUTY_ROWS.map((row) => (
                    <tr key={row.role} className="align-top">
                      <th
                        scope="row"
                        className="py-4 pr-4 font-bold text-[#102029]"
                      >
                        {row.role}
                      </th>
                      <td className="py-4 pr-6 text-[#34403D] leading-relaxed">
                        {row.may}
                      </td>
                      <td className="py-4 text-[#34403D] leading-relaxed">
                        {row.shouldnt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#102029]">
              A policy isn&apos;t an approval
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
              {SCOPE_CARDS.map((card) => (
                <div
                  key={card.title}
                  className={`rounded-2xl p-6 flex flex-col justify-between gap-5 ${
                    card.active
                      ? "bg-[#DCEBE6]"
                      : "bg-white border border-black/10"
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <h3 className="text-base font-bold text-[#102029]">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  {card.cta && card.href && (
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E6A58] hover:underline"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. White Section: FAQ + Teal Closing Banner */}
      <section
        id="policy-controls-faq-and-cta"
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
                  More for enterprise
                </h3>
                <ul className="flex flex-col gap-2">
                  {MORE_FOR_ENTERPRISE.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E6A58] hover:underline"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10">
              {POLICY_FAQS.map((item, idx) => {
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
                Talk through your
                <br />
                policy needs
              </h2>
              <p className="text-sm text-white/85 max-w-md leading-relaxed">
                Review the policy questions, ownership responsibilities and
                implementation considerations relevant to your organization.
                Please don&apos;t send confidential policy documents or spending
                data in a first message.
              </p>
              <div className="pt-2">
                <Link
                  href="/enterprise/contact"
                  className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#102029] hover:bg-[#F5F5F2] transition-colors"
                >
                  Discuss Enterprise Requirements
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-60">
              <Image
                src="/images/policy-controls/2.png"
                alt="Reviewing policy clauses and procurement documentation at a desk"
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
