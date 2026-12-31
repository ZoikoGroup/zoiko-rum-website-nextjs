"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

interface RoleCard {
  readonly role: string;
  readonly summary: string;
  readonly cta: string;
  readonly href: string;
}

interface GovernanceRow {
  readonly pillar: string;
  readonly question: string;
  readonly defines: string;
  readonly highlighted?: boolean;
}

interface DecisionStep {
  readonly title: string;
  readonly description: string;
  readonly outcomes?: readonly DecisionOutcome[];
}

interface DecisionOutcome {
  readonly action: string;
  readonly effect: string;
}

interface EndStateItem {
  readonly state: string;
  readonly detail: string;
}

interface CadenceColumn {
  readonly title: string;
  readonly description: string;
}

interface AuthorityLimitRow {
  readonly label: string;
  readonly detail: string;
}

interface DelegationRule {
  readonly title: string;
  readonly description: string;
}

interface DutyRow {
  readonly role: string;
  readonly does: string;
  readonly avoids: string;
}

interface ExceptionCard {
  readonly title: string;
  readonly points: readonly string[];
}

interface EnterpriseLink {
  readonly label: string;
  readonly href: string;
}

interface ApprovalFaq {
  readonly question: string;
  readonly answer: string;
}

const ROLE_CARDS: readonly RoleCard[] = [
  {
    role: "Requester",
    summary: "Know what information a reviewer needs.",
    cta: "See how a request moves",
    href: "#decision-lifecycle",
  },
  {
    role: "Approver",
    summary: "Understand the limits of your decision authority.",
    cta: "See what limits to define",
    href: "#authority-limits",
  },
  {
    role: "Administrator",
    summary: "Evaluate how delegation and escalation are governed.",
    cta: "See delegation rules",
    href: "#delegation-rules",
  },
] as const;

const GOVERNANCE_ROWS: readonly GovernanceRow[] = [
  {
    pillar: "Policy Controls",
    question: "What are the rules?",
    defines:
      "The conditions, eligibility and purchasing rules your organization sets",
  },
  {
    pillar: "Approvals & Authority",
    question: "Who may decide?",
    defines: "The authorized person or group, and the scope of their decision",
    highlighted: true,
  },
  {
    pillar: "Enterprise Procurement",
    question: "How do we source it?",
    defines: "The request, the sourcing and the vendor engagement",
  },
] as const;

const DECISION_STEPS: readonly DecisionStep[] = [
  {
    title: "Initiate",
    description:
      "A requester prepares a complete sourcing or procurement request.",
  },
  {
    title: "Determine",
    description:
      "The policy and authority requirements that apply are worked out.",
  },
  {
    title: "Review",
    description:
      "The assigned approver looks at the context and the evidence they're permitted to see.",
  },
  {
    title: "Decide",
    description:
      "The approver chooses an outcome, within the rights they've been given.",
    outcomes: [
      {
        action: "Approve",
        effect: "The request may go ahead, within the approver's scope.",
      },
      {
        action: "Deny",
        effect: "That version of the request ends, with a reason.",
      },
      {
        action: "Request changes",
        effect: "The requester revises it and submits a new version.",
      },
      {
        action: "Reassign",
        effect: "Another authorized reviewer takes it on.",
      },
      {
        action: "Escalate",
        effect: "It moves to an authorized reviewer at the next level.",
      },
    ],
  },
  {
    title: "Record",
    description:
      "The decision and the reason for it are kept under your approved audit rules.",
  },
] as const;

const END_STATES: readonly EndStateItem[] = [
  {
    state: "Withdrawn",
    detail: "The requester takes it back. Pending reviews stop.",
  },
  {
    state: "Canceled",
    detail: "The request is no longer needed.",
  },
  {
    state: "Expired",
    detail: "Time ran out. A fresh decision is needed.",
  },
  {
    state: "Superseded",
    detail: "A newer version replaces it.",
  },
] as const;

const MULTI_STAGE_COLUMNS: readonly CadenceColumn[] = [
  {
    title: "One after another",
    description: "Stages follow a set order. A later reviewer can't act early.",
  },
  {
    title: "Side by side",
    description:
      "Several people review at once. Agree how many must approve, and what happens if they disagree.",
  },
  {
    title: "Only when needed",
    description:
      "A stage applies by amount, category, geography or risk, where that's supported.",
  },
] as const;

const AUTHORITY_LIMIT_ROWS: readonly AuthorityLimitRow[] = [
  {
    label: "Level",
    detail:
      "Does authority sit with the organization, a unit, a role or group, or a named person?",
  },
  {
    label: "Amount",
    detail:
      "What is the limit, in which currency, and is the limit itself included?",
  },
  {
    label: "Dates",
    detail: "When does the authority start and end, and which date counts?",
  },
  {
    label: "Conflicts",
    detail:
      "If two rules disagree, which one wins? Decide whether the stricter rule should apply.",
  },
  {
    label: "Emergencies",
    detail:
      "Is there an approved emergency process, and is every use of it logged?",
  },
] as const;

const DELEGATION_RULES: readonly DelegationRule[] = [
  {
    title: "Who and what",
    description:
      "Name the person delegating, the delegate and the actions they may take.",
  },
  {
    title: "How long",
    description: "Set a start and an end.",
  },
  {
    title: "How much",
    description:
      "A delegate can't hold more authority than the person who delegated it.",
  },
  {
    title: "How it stops",
    description:
      "Once delegation is revoked, it shouldn't apply to any new decision.",
  },
] as const;

const DUTY_ROWS: readonly DutyRow[] = [
  {
    role: "Requester",
    does: "Asks",
    avoids: "Approve their own request where policy forbids it",
  },
  {
    role: "Policy editor",
    does: "Drafts rules",
    avoids:
      "Approve their own material changes where a second person must check",
  },
  {
    role: "Approver",
    does: "Decides",
    avoids: "Act outside their assignment or delegated limits",
  },
  {
    role: "Administrator",
    does: "Assigns roles",
    avoids: "Treat that access as unlimited business approval",
  },
  {
    role: "Auditor",
    does: "Reads the history",
    avoids: "Change it",
  },
] as const;

const EXCEPTION_CARDS: readonly ExceptionCard[] = [
  {
    title: "Exceptions",
    points: [
      "Record the reason, the policy and the evidence.",
      "Use a separate, authorized decision.",
      "Name the approver, the conditions and an end date.",
      "Link it to the original request.",
    ],
  },
  {
    title: "Delays and escalation",
    points: [
      "Set due dates only if your process uses them.",
      "Send late requests to an authorized next reviewer.",
      "Never treat silence or a system failure as approval.",
      "Keep confidential details out of notifications.",
    ],
  },
  {
    title: "Records",
    points: [
      "Who decided, in what role, and when.",
      "Which version of the request they saw.",
      "What they decided, and why.",
      "Who may see the record, and how long to keep it.",
    ],
  },
] as const;

const MORE_FOR_ENTERPRISE: readonly EnterpriseLink[] = [
  { label: "Enterprise Procurement", href: "/enterprise/procurement" },
  { label: "Policy Controls", href: "/governance/policy-engine" },
  { label: "SSO & Integrations", href: "/enterprise/sso-integrations" },
  { label: "Reporting & Exports", href: "/enterprise/reporting-exports" },
] as const;

const APPROVAL_FAQS: readonly ApprovalFaq[] = [
  {
    question: "What is approval authority?",
    answer:
      "It defines who may authorize a decision and the conditions under which that authority applies.",
  },
  {
    question: "How is it different from policy controls?",
    answer:
      "Policy controls define the conditions, eligibility, and purchasing rules; approval authority defines who may decide within those rules.",
  },
  {
    question: "Can authority be delegated?",
    answer:
      "Delegation may be governed by your organization's rules, bounded by scope, duration, and revocation controls without removing accountability.",
  },
  {
    question: "Can approvals be escalated?",
    answer:
      "Yes, configured escalation paths can route requests or late reviews to an authorized reviewer at the next level.",
  },
  {
    question: "Does approval guarantee compliance?",
    answer:
      "No. Actual capabilities and compliance controls depend on confirmed scope, configuration, audit rules, and contract terms.",
  },
] as const;

export default function ApprovalsAuthoritySuite() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. Start with your role */}
      <section
        id="start-with-role"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
              Start with your role
            </h2>
            <p className="text-sm text-[#52605D] leading-relaxed">
              Understand approval roles, delegated authority, exception handling
              and the records to evaluate for your enterprise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {ROLE_CARDS.map((card) => (
              <div
                key={card.role}
                className="rounded-3xl bg-[#F5F5F2] p-7 sm:p-8 flex flex-col justify-between gap-7"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-[#102029]">
                    {card.role}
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

      {/* 2. Policy sets the rules. Authority decides. */}
      <section
        id="policy-vs-authority"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
              Policy sets the rules. Authority decides.
            </h2>
            <p className="text-sm text-[#52605D] leading-relaxed">
              The two are easy to mix up. Clear decision rights show who is
              responsible for each choice.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] table-fixed border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-black/10 text-xs font-medium text-[#52605D]">
                  <th className="w-[26%] py-3.5 pr-4">
                    <span className="sr-only">Governance area</span>
                  </th>
                  <th className="w-[28%] py-3.5 pr-6">Question it answers</th>
                  <th className="w-[46%] py-3.5">What it defines</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {GOVERNANCE_ROWS.map((row) => (
                  <tr
                    key={row.pillar}
                    className={
                      row.highlighted
                        ? "bg-[#0E6A58] text-white"
                        : "text-[#102029]"
                    }
                  >
                    <th
                      scope="row"
                      className={`py-5 px-5 text-left font-bold ${
                        row.highlighted ? "rounded-l-2xl text-white" : ""
                      }`}
                    >
                      {row.pillar}
                    </th>
                    <td
                      className={`py-5 pr-6 ${
                        row.highlighted ? "text-white/90" : "text-[#34403D]"
                      }`}
                    >
                      {row.question}
                    </td>
                    <td
                      className={`py-5 pr-5 leading-relaxed ${
                        row.highlighted
                          ? "rounded-r-2xl text-white/90"
                          : "text-[#34403D]"
                      }`}
                    >
                      {row.defines}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. How a request reaches a decision */}
      <section
        id="decision-lifecycle"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029] leading-[1.12]">
                How a request
                <br />
                reaches a decision
              </h2>
              <p className="text-sm text-[#52605D] leading-relaxed">
                Use this example to plan your own process. It isn&apos;t a
                picture of a live ZoikoRum tool.
              </p>
              <span className="inline-flex items-center w-fit rounded-full border border-black/15 px-3 py-1 text-[11px] font-medium text-[#52605D]">
                Illustrative example
              </span>
            </div>

            <div className="border-t border-black/10 pt-5 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-bold text-[#102029]">
                  Other ways a request can end
                </h3>
                <p className="text-xs text-[#52605D]">
                  None of these gives permission to go ahead.
                </p>
              </div>

              <dl className="flex flex-col gap-3 text-xs">
                {END_STATES.map((item) => (
                  <div
                    key={item.state}
                    className="grid grid-cols-12 gap-3 items-baseline"
                  >
                    <dt className="col-span-4 font-bold text-[#102029]">
                      {item.state}
                    </dt>
                    <dd className="col-span-8 text-[#52605D] leading-relaxed">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-8 relative flex flex-col gap-7 pl-10">
            <span
              aria-hidden="true"
              className="absolute left-[15px] top-3 bottom-3 w-px bg-[#CFE0DB]"
            />

            {DECISION_STEPS.map((step) => (
              <div key={step.title} className="relative flex flex-col gap-2">
                <span
                  aria-hidden="true"
                  className="absolute -left-10 top-0.5 w-8 h-8 rounded-full bg-[#0E6A58]"
                />
                <h3 className="text-base sm:text-lg font-bold text-[#102029]">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed">
                  {step.description}
                </p>

                {step.outcomes && (
                  <div className="mt-3 rounded-2xl bg-[#F5F5F2] px-5 sm:px-6 divide-y divide-black/10">
                    {step.outcomes.map((outcome) => (
                      <div
                        key={outcome.action}
                        className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline text-xs sm:text-sm"
                      >
                        <span className="sm:col-span-4 font-bold text-[#102029]">
                          {outcome.action}
                        </span>
                        <span className="sm:col-span-8 text-[#52605D]">
                          {outcome.effect}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Multi-stage approvals & Authority limits */}
      <section
        id="authority-limits"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
                When one approval isn&apos;t enough
              </h2>
              <p className="text-sm text-[#52605D]">
                With several reviewers, a single yes may not be the final one.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {MULTI_STAGE_COLUMNS.map((col) => (
                <div
                  key={col.title}
                  className="border-t border-[#4E9B8C] pt-4 flex flex-col gap-1.5"
                >
                  <h3 className="text-sm sm:text-base font-bold text-[#102029]">
                    {col.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed">
                    {col.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col gap-3">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029] leading-[1.12]">
                Who can approve,
                <br />
                and up to what limit?
              </h2>
              <p className="text-sm text-[#52605D] leading-relaxed max-w-xs">
                Your organization sets these answers. ZoikoRum doesn&apos;t
                assume any standard tiers or spending limits.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-3xl bg-white border border-black/10 shadow-[0_8px_24px_#0000000A] px-6 sm:px-8 divide-y divide-black/10">
                {AUTHORITY_LIMIT_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <dt className="sm:col-span-3 text-xs sm:text-sm font-bold text-[#102029]">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-9 text-xs sm:text-sm text-[#52605D] leading-relaxed">
                      {row.detail}
                    </dd>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Delegation & Separation of duties */}
      <section
        id="delegation-rules"
        className="w-full bg-[#091514] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col gap-3">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.12]">
                How does
                <br />
                delegation work?
              </h2>
              <p className="text-sm text-white/70 leading-relaxed max-w-xs">
                Delegation may be governed by your organization&apos;s rules.
                Lending authority doesn&apos;t remove accountability.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              {DELEGATION_RULES.map((rule) => (
                <div
                  key={rule.title}
                  className="border-t border-white/15 pt-4 flex flex-col gap-1.5"
                >
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    {rule.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    {rule.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#10201F] border border-white/10 p-6 sm:p-8 flex flex-col gap-5">
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Keep the duties separate
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] table-fixed border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/15 text-xs font-semibold text-[#4ED4A4]">
                    <th className="w-[24%] py-3 pr-4">
                      <span className="sr-only">Role</span>
                    </th>
                    <th className="w-[26%] py-3 pr-6">What they do</th>
                    <th className="w-[50%] py-3">
                      What they shouldn&apos;t do
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {DUTY_ROWS.map((row) => (
                    <tr key={row.role} className="align-top text-white/80">
                      <th
                        scope="row"
                        className="py-4 pr-4 font-bold text-white"
                      >
                        {row.role}
                      </th>
                      <td className="py-4 pr-6">{row.does}</td>
                      <td className="py-4">{row.avoids}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Exceptions, delays & records */}
      <section
        id="exceptions-and-records"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
              How are exceptions handled?
            </h2>
            <p className="text-sm text-[#52605D] leading-relaxed">
              An exception is its own decision, not a way around authority. Plan
              for delays and records as well.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {EXCEPTION_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-3xl bg-white border border-black/10 p-7 sm:p-8 flex flex-col gap-4"
              >
                <h3 className="text-base sm:text-lg font-bold text-[#102029]">
                  {card.title}
                </h3>
                <ul className="divide-y divide-black/10 text-xs sm:text-sm text-[#52605D]">
                  {card.points.map((point) => (
                    <li
                      key={point}
                      className="py-3 first:pt-1 last:pb-0 flex items-start gap-2.5 leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#0E6A58] shrink-0 mt-2"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Common Questions, Enterprise Links & Closing Banner */}
      <section
        id="approvals-faq-and-cta"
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
              {APPROVAL_FAQS.map((item, idx) => {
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
                Talk through how your
                <br />
                organization decides
              </h2>
              <p className="text-sm text-white/85 max-w-md leading-relaxed">
                Ask which approval and delegation capabilities apply to you.
                Please don&apos;t send approval limits, employee names or
                request details in a first message.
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
                src="/images/approval/2.png"
                alt="Enterprise team discussing approval workflows and delegation controls"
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
