"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

interface AnchorLinkItem {
  readonly label: string;
  readonly href: string;
}

interface ArrangementStage {
  readonly title: string;
  readonly description: string;
  readonly note: string;
}

interface PrePayCheck {
  readonly title: string;
  readonly question: string;
}

interface MilestonePoint {
  readonly label: string;
  readonly detail: string;
}

interface GlossaryTerm {
  readonly term: string;
  readonly meaning: string;
}

interface ResolutionRow {
  readonly label: string;
  readonly whatItIs: string;
  readonly whatItDependsOn: string;
  readonly dontAssume: string;
}

interface NeedRoute {
  readonly title: string;
  readonly description: string;
  readonly cta: string;
  readonly href: string;
}

interface RelatedPage {
  readonly label: string;
  readonly href: string;
}

interface PaymentFaq {
  readonly question: string;
  readonly answer: string;
}

const SUB_NAV_LINKS: readonly AnchorLinkItem[] = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Before You Pay", href: "#before-you-pay" },
  { label: "Releases", href: "#releases" },
  { label: "Refunds & Disputes", href: "#refunds-and-disputes" },
  { label: "FAQs", href: "#payment-faqs" },
] as const;

const ARRANGEMENT_STAGES: readonly ArrangementStage[] = [
  {
    title: "Agree terms",
    description:
      "You and the provider confirm the scope, price, milestones and payment conditions.",
    note: "Not every engagement uses milestones or held funds.",
  },
  {
    title: "Review funding",
    description:
      "The authorized payment flow shows when and how payment is requested.",
    note: "Paying does not mean the money is being held for you.",
  },
  {
    title: "Review delivery",
    description:
      "You check the work against the evidence and acceptance criteria you agreed.",
    note: "Who can accept work depends on the engagement.",
  },
  {
    title: "Release or resolve",
    description:
      "The approved process leads to a payout, an adjustment or a dispute route.",
    note: "A release is not always a completed bank transfer.",
  },
] as const;

const PRE_PAY_CHECKS: readonly PrePayCheck[] = [
  {
    title: "Commercial",
    question:
      "Are the price, currency, fee responsibility and payment schedule clear?",
  },
  {
    title: "Delivery",
    question:
      "Are the milestones, deliverables and acceptance rules written down?",
  },
  {
    title: "Protection",
    question:
      "Which specific arrangement applies, if any, and where are its terms?",
  },
  {
    title: "Disputes",
    question: "What process and limits cover disagreement and cancellation?",
  },
  {
    title: "Authority",
    question: "Who can authorize a payment or accept the work?",
  },
  {
    title: "Records",
    question: "Where can you find receipts and case messages securely?",
  },
] as const;

const MILESTONE_POINTS: readonly MilestonePoint[] = [
  {
    label: "Scope",
    detail:
      "Agree the deliverables, review window and acceptance criteria before you fund anything.",
  },
  {
    label: "Evidence",
    detail:
      "Decide what counts as proof of work, and how revisions are handled.",
  },
  {
    label: "Approval",
    detail: "Be clear about who may accept work or request a release.",
  },
  {
    label: "Changes",
    detail: "Record changes to scope or price through the engagement itself.",
  },
  {
    label: "Disagreement",
    detail: "Use the approved route. Don't assume the money is frozen.",
  },
] as const;

const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
  {
    term: "Funding",
    meaning: "You make a payment for an engagement.",
  },
  {
    term: "Hold",
    meaning:
      "Money is kept back under stated conditions. Only the terms can tell you whether this applies.",
  },
  {
    term: "Release",
    meaning: "An instruction that a payment may go ahead.",
  },
  {
    term: "Payout",
    meaning:
      "Money becomes available to the provider, on the processor's timing.",
  },
  {
    term: "Settlement",
    meaning: "The transfer is actually complete.",
  },
] as const;

const RESOLUTION_ROWS: readonly ResolutionRow[] = [
  {
    label: "Cancellation",
    whatItIs: "Ending an engagement or part of it",
    whatItDependsOn:
      "The stage reached, the agreed terms and the law that applies",
    dontAssume: "That cancelling brings money back",
  },
  {
    label: "Refund",
    whatItIs: "Returning some or all of a payment",
    whatItDependsOn: "The terms, the payment method and the facts of the case",
    dontAssume: "The amount, or that one is due",
  },
  {
    label: "Chargeback",
    whatItIs: "A request made through your card or payment provider",
    whatItDependsOn: "That provider's own rules and deadlines",
    dontAssume: "That your payment method offers it",
  },
  {
    label: "Dispute",
    whatItIs: "A disagreement handled by an authorized specialist",
    whatItDependsOn: "The evidence and the process in your terms",
    dontAssume: "A set outcome, a deadline or a freeze on funds",
  },
] as const;

const NEED_ROUTES: readonly NeedRoute[] = [
  {
    title: "I'm still exploring",
    description: "Read how payment arrangements may work.",
    cta: "How It Works",
    href: "#how-it-works",
  },
  {
    title: "I have an engagement",
    description:
      "Your payment records are private. You need to sign in to see them.",
    cta: "Sign In",
    href: "/sign-in",
  },
  {
    title: "I have a payment concern",
    description: "Get help with a specific payment. You may need to sign in.",
    cta: "Get Payment Support",
    href: "/support/payments",
  },
  {
    title: "I need a refund",
    description:
      "Read the policy first, then use the support route if it applies.",
    cta: "Refunds & Cancellations",
    href: "#refunds-and-disputes",
  },
  {
    title: "I'm buying for a team",
    description:
      "Ask about approvals and reconciliation, where they are offered.",
    cta: "Enterprise Access",
    href: "/enterprise",
  },
] as const;

const RELATED_PAGES: readonly RelatedPage[] = [
  { label: "Payment Terms", href: "/terms/payments" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Dispute Resolution", href: "/dispute-resolution" },
  { label: "Professional Disclaimer", href: "/professional-disclaimer" },
  { label: "Privacy", href: "/privacy" },
  { label: "Request Proposals", href: "/proposals/new" },
] as const;

const PAYMENT_FAQS: readonly PaymentFaq[] = [
  {
    question: "What is payment protection?",
    answer:
      "A term for payment-related arrangements and controls that may apply to eligible engagements. Check the specific terms before paying.",
  },
  {
    question: "Is my payment held in escrow?",
    answer:
      "Not every engagement uses milestones or held funds. Paying does not automatically mean funds are held in escrow.",
  },
  {
    question: "When is a professional paid?",
    answer:
      "Payout and settlement depend on the agreed terms, release instructions, and payment processor timing.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Eligibility depends on the engagement stage, agreed terms, payment method, and applicable law.",
  },
  {
    question: "What if I disagree with delivery?",
    answer:
      "Review the agreed acceptance criteria and delivery evidence, then use the approved adjustment or dispute route in your terms.",
  },
  {
    question: "Where are my receipts?",
    answer:
      "Payment records and receipts are private to authorized accounts and accessible after signing in.",
  },
] as const;

export default function PaymentProtectionSuite() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. Sticky Section Anchor Bar */}
      <section
        id="payment-protection-nav"
        aria-label="Section navigation"
        className="w-full bg-white border-b border-black/10 py-4 px-4 md:px-8 lg:px-12 antialiased text-[#0E5A44]"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-start gap-6 sm:gap-10">
          {SUB_NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs sm:text-sm font-medium text-[#0E5A44] hover:text-[#093E2F] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      {/* 2. How Payment Arrangements May Work */}
      <section
        id="how-it-works"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
              How payment arrangements may work
            </h2>
            <p className="text-sm text-[#52605D] leading-relaxed">
              Your own engagement may have different stages, or fewer. The
              applicable terms control what happens.
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-black/10 divide-y divide-black/10 overflow-hidden">
            {ARRANGEMENT_STAGES.map((stage) => (
              <div
                key={stage.title}
                className="p-6 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full bg-[#0E6A58] shrink-0 mt-0.5"
                  />
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm sm:text-base font-bold text-[#102029]">
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52605D]">
                      {stage.description}
                    </p>
                  </div>
                </div>

                <div className="md:w-72 shrink-0 rounded-xl bg-[#F5F4F0] px-4 py-3 text-xs font-medium text-[#102029] leading-snug">
                  {stage.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What to Check Before You Pay */}
      <section
        id="before-you-pay"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
              What to check before you pay
            </h2>
            <p className="text-sm text-[#52605D]">
              If you can&apos;t answer one of these, ask before you commit any
              money.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-8">
            {PRE_PAY_CHECKS.map((item) => (
              <div
                key={item.title}
                className="border-t border-[#4E9B8C] pt-4 flex flex-col gap-1.5"
              >
                <h3 className="text-sm sm:text-base font-bold text-[#102029]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed">
                  {item.question}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div className="rounded-2xl bg-[#DCEBE6] p-6 flex flex-col gap-1.5">
              <h3 className="text-sm font-bold text-[#102029]">At checkout</h3>
              <p className="text-xs sm:text-sm text-[#34403D] leading-relaxed">
                Check the payee, total amount, currency, fees and due date. Use
                only the payment methods shown there, and keep the receipt it
                gives you.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FBF4E4] border border-[#E7D3A3] p-6 flex flex-col gap-1.5">
              <h3 className="text-sm font-bold text-[#102029]">Stay safe</h3>
              <p className="text-xs sm:text-sm text-[#4A3E24] leading-relaxed">
                Never share card numbers, passwords or one-time codes in
                messages. This page will never ask you for payment details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Milestones, Reviews and Releases + Glossary */}
      <section
        id="releases"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
                Milestones, reviews and releases
              </h2>
              <p className="text-sm text-[#52605D]">
                Settle these points with your provider while everyone still
                agrees.
              </p>
            </div>

            <dl className="divide-y divide-black/10 border-t border-b border-black/10">
              {MILESTONE_POINTS.map((point) => (
                <div
                  key={point.label}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <dt className="sm:col-span-3 text-xs sm:text-sm font-bold text-[#102029]">
                    {point.label}
                  </dt>
                  <dd className="sm:col-span-9 text-xs sm:text-sm text-[#52605D] leading-relaxed">
                    {point.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white border border-black/10 shadow-[0_8px_24px_#0000000A] p-7 sm:p-8 flex flex-col gap-4">
              <div className="flex flex-col gap-1 pb-2 border-b border-black/10">
                <h3 className="text-lg font-bold text-[#102029]">
                  Words that sound alike
                </h3>
                <p className="text-xs text-[#52605D] leading-relaxed">
                  Each one is a separate step. One happening doesn&apos;t mean
                  the next has.
                </p>
              </div>

              <div className="divide-y divide-black/10">
                {GLOSSARY_TERMS.map((item) => (
                  <div
                    key={item.term}
                    className="py-3.5 first:pt-1 last:pb-1 flex flex-col gap-1"
                  >
                    <h4 className="text-xs font-bold text-[#0E6A58]">
                      {item.term}
                    </h4>
                    <p className="text-xs text-[#52605D] leading-relaxed">
                      {item.meaning}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Refunds, Cancellations and Disputes */}
      <section
        id="refunds-and-disputes"
        className="w-full bg-[#091514] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Refunds, cancellations and disputes
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              These are four different things, with different rules. None of
              them has a guaranteed result.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] table-fixed border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 text-xs font-semibold text-[#4ED4A4]">
                  <th className="w-[18%] py-3.5 pr-4">
                    <span className="sr-only">Type</span>
                  </th>
                  <th className="w-[26%] py-3.5 pr-6">What it is</th>
                  <th className="w-[28%] py-3.5 pr-6">What it depends on</th>
                  <th className="w-[28%] py-3.5">Don&apos;t assume</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/15">
                {RESOLUTION_ROWS.map((row) => (
                  <tr key={row.label} className="align-top text-white/80">
                    <th scope="row" className="py-5 pr-4 font-bold text-white">
                      {row.label}
                    </th>
                    <td className="py-5 pr-6 leading-relaxed">
                      {row.whatItIs}
                    </td>
                    <td className="py-5 pr-6 leading-relaxed">
                      {row.whatItDependsOn}
                    </td>
                    <td className="py-5 leading-relaxed">{row.dontAssume}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-[#10201F] border border-white/10 p-6 sm:p-7 flex flex-col items-start gap-4">
              <div className="flex flex-col gap-1.5">
                <h3 className="text-base font-bold text-white">
                  If something goes wrong
                </h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  Review your engagement terms, the delivery evidence and your
                  payment records. Then use the approved support route, and
                  share private evidence only there.
                </p>
              </div>
              <Link
                href="/support/payments"
                className="inline-flex items-center justify-center rounded-full bg-[#53D8A8] hover:bg-[#62E2B4] px-5 py-2.5 text-xs font-semibold text-[#071614] transition-colors"
              >
                Get Payment Support
              </Link>
            </div>

            <div className="rounded-2xl bg-[#10201F] border border-white/10 p-6 sm:p-7 flex flex-col gap-1.5">
              <h3 className="text-base font-bold text-white">
                If you suspect fraud
              </h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                Contact your bank or payment provider straight away, using the
                official contact details on your card, statement or app.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. What Do You Need? */}
      <section
        id="what-do-you-need"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
              What do you need?
            </h2>
            <p className="text-sm text-[#52605D] leading-relaxed max-w-xs">
              Choosing an option only takes you to the right place. It
              doesn&apos;t pay, release, cancel or open a case.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10">
            {NEED_ROUTES.map((route) => (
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
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white hover:bg-[#EFEFE9] px-4 py-2 text-xs font-semibold text-[#102029] transition-colors shrink-0 w-fit"
                >
                  <span>{route.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Common Questions, Related Pages & Closing Banner */}
      <section
        id="payment-faqs"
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
              {PAYMENT_FAQS.map((item, idx) => {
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
                Read the terms
                <br />
                before you pay
              </h2>
              <p className="text-sm text-white/85 max-w-md leading-relaxed">
                Review the applicable terms and engagement details before making
                a payment. ZoikoRum provides marketplace and engagement
                infrastructure. Independent providers perform the services.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold">
                <Link
                  href="/terms/payments"
                  className="rounded-full bg-white px-5 py-2.5 text-[#102029] hover:bg-[#F5F5F2] transition-colors"
                >
                  Review Payment Terms
                </Link>
                <Link
                  href="/proposals/new"
                  className="rounded-full border border-white/40 px-5 py-2.5 text-white hover:bg-white/10 transition-colors"
                >
                  Request Proposals
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-60">
              <Image
                src="/images/payment-protection/2.png"
                alt="Buyers reviewing engagement documentation and payment terms together"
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
