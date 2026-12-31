"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface GuideRow {
  readonly label: string;
  readonly detail: string;
}

interface GuideArticle {
  readonly id: string;
  readonly navLabel: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly rows: readonly GuideRow[];
  readonly keepInMind: string;
  readonly nextStepLabel: string;
  readonly nextStepHref: string;
}

const GUIDE_ARTICLES: readonly GuideArticle[] = [
  {
    id: "guide-define-need",
    navLabel: "Define your need",
    eyebrow: "Define your need",
    title: "How to write a clear professional services brief",
    description:
      "A good brief describes the result you want before it describes the work. Cover these six points and a provider can tell you whether they fit.",
    rows: [
      {
        label: "Objective",
        detail: "What will be different when the work is done?",
      },
      {
        label: "Deliverables",
        detail: "What exactly should you receive?",
      },
      {
        label: "Constraints",
        detail: "Which deadlines, rules or limits can't move?",
      },
      {
        label: "Dependencies",
        detail: "What has to happen first, and who does it?",
      },
      {
        label: "Budget",
        detail: "What can you spend, and who approves it?",
      },
      {
        label: "Acceptance",
        detail: "How will you decide the work is finished?",
      },
    ],
    keepInMind:
      "Leave confidential details out of a first brief. Share them later, with the right person, in the right place.",
    nextStepLabel: "Request Proposals",
    nextStepHref: "/for-buyers/request-proposals",
  },
  {
    id: "guide-find-expertise",
    navLabel: "Find expertise",
    eyebrow: "Find expertise",
    title: "How to find relevant professional expertise",
    description:
      "Start with the problem, then look for people who have handled something close to it. A well-known name matters less than relevant experience.",
    rows: [
      {
        label: "Specialty",
        detail: "Which skill does the hardest part of the work need?",
      },
      {
        label: "Relevant experience",
        detail: "Have they done similar work, at a similar size?",
      },
      {
        label: "Availability",
        detail: "Can they start when you need them, for as long as you need?",
      },
      {
        label: "Location and rules",
        detail:
          "Does the work need someone who can practice in a certain place?",
      },
    ],
    keepInMind:
      "If you're unsure between a person, a firm and a service, compare all three before you narrow down.",
    nextStepLabel: "Find Expertise",
    nextStepHref: "/for-buyers/find-expertise",
  },
  {
    id: "pre-engagement-questions",
    navLabel: "Evaluate professionals",
    eyebrow: "Evaluate professionals",
    title: "Questions to ask before engaging a professional",
    description:
      "Ask every candidate the same questions, and write the answers down. It makes a fair comparison much easier.",
    rows: [
      {
        label: "Past work",
        detail:
          "Which example is closest to my project, and what was your part in it?",
      },
      {
        label: "Credentials",
        detail: "Which qualifications apply here, and are they current?",
      },
      {
        label: "References",
        detail: "Who can I speak to about similar work?",
      },
      {
        label: "Verification",
        detail: "What was checked, and what wasn't?",
      },
      {
        label: "Communication",
        detail: "Who will I deal with, and how often will we talk?",
      },
    ],
    keepInMind:
      "Verification has a defined scope. It doesn't guarantee that someone suits your project.",
    nextStepLabel: "Compare Professionals",
    nextStepHref: "/for-buyers/compare-professionals",
  },
  {
    id: "guide-review-proposals",
    navLabel: "Review proposals",
    eyebrow: "Review proposals",
    title: "A practical checklist for comparing proposals",
    description:
      "The lowest price can cover the least work. Put the proposals side by side and compare what each one includes before you compare totals.",
    rows: [
      {
        label: "Scope",
        detail: "Does it answer the brief you wrote?",
      },
      {
        label: "Exclusions",
        detail: "What is left out, and will you need it?",
      },
      {
        label: "Deliverables",
        detail: "What will you receive, and in what form?",
      },
      {
        label: "Milestones",
        detail: "When is each part due?",
      },
      {
        label: "Dependencies",
        detail: "What does the provider need from you?",
      },
      {
        label: "Assumptions",
        detail: "What are they taking for granted?",
      },
      {
        label: "Commercial terms",
        detail: "How is the price built, and what could change it?",
      },
    ],
    keepInMind:
      "No checklist can choose for you. Your own judgment and approval process decide.",
    nextStepLabel: "Request Proposals",
    nextStepHref: "/for-buyers/request-proposals",
  },
  {
    id: "guide-understand-payments",
    navLabel: "Understand payments",
    eyebrow: "Understand payments",
    title: "Payment questions to ask before starting an engagement",
    description:
      "Know when money is due, and what has to happen first, before you agree to anything.",
    rows: [
      {
        label: "Milestones",
        detail: "What must be delivered before a payment is due?",
      },
      {
        label: "Funding",
        detail: "When are you asked to pay, and for what?",
      },
      {
        label: "Payout",
        detail: "What conditions apply before the provider is paid?",
      },
      {
        label: "Cancellation",
        detail: "What happens to money already paid if either side stops?",
      },
      {
        label: "Disputes",
        detail: "Which process applies if you disagree?",
      },
    ],
    keepInMind:
      "Don't assume escrow, refunds or insurance. Only the terms for your engagement can tell you what applies.",
    nextStepLabel: "Payment Protection",
    nextStepHref: "/for-buyers/payment-protection",
  },
  {
    id: "guide-manage-delivery",
    navLabel: "Manage delivery",
    eyebrow: "Manage delivery",
    title: "Managing deliverables and milestones",
    description:
      "Agree how you'll work together at the start. Small, regular reviews catch problems while they're still easy to fix.",
    rows: [
      {
        label: "Scope changes",
        detail: "How is a change requested, priced and agreed?",
      },
      {
        label: "Evidence",
        detail: "What shows that a milestone has been met?",
      },
      {
        label: "Communication",
        detail: "Who gives updates, and how often?",
      },
      {
        label: "Acceptance",
        detail: "Who signs off, and by when?",
      },
      {
        label: "Handover",
        detail: "Which files, access and notes do you need at the end?",
      },
    ],
    keepInMind:
      "Your agreement with the provider sets the actual obligations on both sides.",
    nextStepLabel: "Payment Protection",
    nextStepHref: "/for-buyers/payment-protection",
  },
] as const;

export default function BuyerGuidesArticlesSection() {
  return (
    <section
      id="buyer-guides-articles"
      className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Sticky Sidebar Navigation */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 flex flex-col gap-3">
          <h2 className="text-xs font-semibold text-[#52605D] uppercase tracking-wider">
            Guides
          </h2>
          <nav
            aria-label="Buyer guides index"
            className="flex flex-col border-l border-black/10"
          >
            {GUIDE_ARTICLES.map((article) => (
              <Link
                key={article.id}
                href={`#${article.id}`}
                className="pl-4 py-2 text-xs sm:text-sm font-medium text-[#34403D] hover:text-[#0E6A58] hover:border-l-2 hover:border-[#0E6A58] -ml-px transition-colors"
              >
                {article.navLabel}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Guide Articles Column */}
        <div className="lg:col-span-9 flex flex-col divide-y divide-black/10">
          {GUIDE_ARTICLES.map((article, idx) => (
            <article
              key={article.id}
              id={article.id}
              className={`${idx === 0 ? "pb-14 sm:pb-16" : "py-14 sm:py-16"} ${
                idx === GUIDE_ARTICLES.length - 1 ? "pb-0" : ""
              } flex flex-col gap-6 scroll-mt-24`}
            >
              <div className="flex flex-col gap-2 max-w-2xl">
                <span className="text-xs font-semibold text-[#0E6A58]">
                  {article.eyebrow}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#102029] leading-tight">
                  {article.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed">
                  {article.description}
                </p>
              </div>

              <dl className="divide-y divide-black/10 border-t border-b border-black/10">
                {article.rows.map((row) => (
                  <div
                    key={row.label}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
                  >
                    <dt className="sm:col-span-3 text-xs sm:text-sm font-bold text-[#102029]">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-9 text-xs sm:text-sm text-[#52605D] leading-relaxed">
                      {row.detail}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="rounded-2xl bg-white border border-black/10 px-5 py-4 text-xs sm:text-sm text-[#34403D] leading-relaxed">
                <strong className="font-semibold text-[#102029]">
                  Keep in mind:
                </strong>{" "}
                {article.keepInMind}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="text-xs font-medium text-[#52605D]">
                  Next step
                </span>
                <Link
                  href={article.nextStepHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0E6A58] hover:bg-[#0B5547] px-5 py-2 text-xs font-semibold text-white transition-colors"
                >
                  <span>{article.nextStepLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
