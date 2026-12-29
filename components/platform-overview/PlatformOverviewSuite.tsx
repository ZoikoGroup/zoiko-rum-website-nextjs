"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Building2,
  ChevronDown,
  ChevronUp,
  CircleHelp,
  File,
  Shield,
  User,
} from "lucide-react";

const img = (n: number) => `/images/platform-overview/${n}.png`;

const SECTION = "w-full py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased";
const WRAP = "max-w-7xl mx-auto";
const H2 = "text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15]";
const LEAD = "text-sm sm:text-base leading-relaxed";

const PATHS = [
  { eyebrow: "I want to find an individual", title: "Browse Professionals", text: "Explore individual professionals by the type of expertise you need.", href: "/professionals", image: 1 },
  { eyebrow: "I prefer to work with an organization", title: "Browse Firms", text: "Discover professional-services firms by name or service.", href: "/firms", image: 2 },
  { eyebrow: "I know the type of work", title: "Browse Services", text: "Start from the service, then see who provides it.", href: "/services", image: 3 },
  { eyebrow: "I have a defined need", title: "Post a Requirement", text: "Describe the work and review your details before you submit. It is not an award, contract or payment.", href: "/requirements/new", image: 4 },
  { eyebrow: "I want to return to a search", title: "Saved Searches", text: "Return to reusable search criteria and run a fresh search. You’ll need to sign in.", href: "/saved-searches", image: 5 },
];

const STEPS = [
  ["Discover", "Choose where to look: professionals, firms or services."],
  ["Evaluate", "Review the profile and what any verification check covers, including how current it is."],
  ["Decide", "Run another search, save your criteria, or describe your need."],
  ["Engage", "If it’s available and right for you, continue in the separate engagement workflow under its own terms."],
];

const ROLES_TABLE = [
  ["Role", "Provides marketplace and professional-engagement infrastructure", "Provide the underlying professional services"],
  ["Professional advice", "Does not itself provide legal, accounting, tax, investment or other regulated advice or services", "Are responsible for the professional services they deliver"],
  ["Relationship", "Does not replace the professional you select", "Are generally independent third parties, or members of professional-services organizations, unless expressly stated otherwise"],
  ["Terms", "Links to the policies and terms that apply", "Deliver services under the applicable engagement terms"],
];

const CHECKS = [
  ["Identity", "Who the person or organization is."],
  ["Credential", "The exact qualification, and where it applies."],
  ["Standing and eligibility", "Whether it is in good order, and for which service or market."],
];

const ROLE_CARDS = [
  { icon: Building2, title: "Buyer", text: "Browse freely, or post a requirement. You don’t need to sign in to read this page.", cta: "Browse Firms", href: "/firms" },
  { icon: Bookmark, title: "Returning user", text: "Go back to your saved criteria after signing in.", cta: "Saved Searches", href: "/saved-searches" },
  { icon: User, title: "Professional", text: "Find information about taking part, or get support.", cta: "Professional support", href: "/support" },
  { icon: File, title: "Firm", text: "Ask about your firm’s listing and how to correct its details.", cta: "Firm support", href: "/support" },
  { icon: Shield, title: "Enterprise evaluator", text: "Understand engagement governance and find enterprise information.", cta: "Enterprise Access", href: "/enterprise" },
  { icon: CircleHelp, title: "Support seeker", text: "Get help with the platform. Support can’t give regulated professional advice.", cta: "Customer Support", href: "/support" },
];

const POLICIES = [
  ["Professional Verification", "/verification"],
  ["Professional Disclaimer", "/professional-disclaimer"],
  ["Trust and Safety", "/trust-and-safety"],
  ["Ethics & Code of Conduct", "/code-of-conduct"],
  ["AI Transparency", "/ai-transparency"],
];

const ELSEWHERE = [
  ["Selecting or awarding work", "This page doesn’t choose, recommend or authorize a provider."],
  ["Contracts", "Commitments, scopes of work and milestones belong to separate contract workflows, where supported."],
  ["Payments", "Settlement and records belong to authorized financial workflows, where supported."],
  ["Terms and policies", "The applicable terms and policies are authoritative. This page is not contractual language."],
];

const FAQS = [
  ["What is ZoikoRum?", "ZoikoRum provides marketplace and professional-engagement infrastructure. Independent professionals or professional-services organizations provide the underlying services, subject to applicable engagement terms."],
  ["Does ZoikoRum provide professional advice?", "No. ZoikoRum does not itself provide legal, accounting, tax, investment or other regulated advice or services."],
  ["What does verification mean?", "It describes defined checks. It does not guarantee suitability, performance or outcomes."],
  ["Can I find a firm?", "Yes. Use Browse Firms to discover professional-services firms by name or service."],
  ["Can I save my search criteria?", "Yes. Sign in to save criteria and run a fresh search later from Saved Searches."],
  ["Can I submit a need?", "Yes. Use Post a Requirement. Submitting is not an award, contract or payment."],
];

export default function PlatformOverviewSuite() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="text-[#102029]">
      {/* 1. Choose a path */}
      <section className={`${SECTION} bg-[#F5F5F2]`}>
        <div className={WRAP}>
          <h2 className={H2}>What do you want to do?</h2>
          <p className={`${LEAD} mt-3 text-[#52605D]`}>
            Pick the statement that fits. Each one opens the place that handles it.
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-6 gap-5">
            {PATHS.map((p, i) => {
              const wide = i > 2;
              return (
                <Link
                  key={p.title}
                  href={p.href}
                  className={`group overflow-hidden rounded-2xl bg-white border border-black/10 flex flex-col ${wide ? "md:col-span-3 sm:flex-row" : "md:col-span-2"}`}
                >
                  <div className={`relative shrink-0 ${wide ? "h-48 sm:h-auto sm:w-1/3" : "aspect-[5/3]"}`}>
                    <Image src={img(p.image)} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                  </div>
                  <div className="p-6 flex flex-col justify-center gap-2">
                    <p className="text-xs text-[#0B6E69]">{p.eyebrow}</p>
                    <h3 className="flex items-center gap-2 text-lg sm:text-xl font-bold">
                      {p.title}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed">{p.text}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. How it works */}
      <section className={`${SECTION} bg-white`}>
        <div className={WRAP}>
          <h2 className={H2}>How it works</h2>
          <p className={`${LEAD} mt-3 max-w-xl text-[#52605D]`}>
            This is a typical path, not a required one. You can go back, stop or ask for help at any point.
          </p>
          <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8">
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <div className="flex items-center">
                  <span className="w-11 h-11 shrink-0 rounded-full bg-[#0B6E69]" />
                  {i < STEPS.length - 1 && <span className="hidden lg:block h-px flex-1 bg-black/20" />}
                </div>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 pr-6 text-xs sm:text-sm text-[#52605D] leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 border-t border-black/10 pt-5 text-xs text-[#52605D]">
            Your options depend on availability, permissions and applicable terms.
          </p>
        </div>
      </section>

      {/* 3. Platform and providers */}
      <section className={`${SECTION} bg-[#102029] text-white`}>
        <div className={WRAP}>
          <h2 className={`${H2} max-w-xl`}>The platform and the provider have different jobs</h2>
          <p className={`${LEAD} mt-3 text-white/70`}>Knowing the difference helps you decide who to ask.</p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] table-fixed text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 text-base">
                  <th className="w-[16%] py-4"><span className="sr-only">Topic</span></th>
                  <th className="w-[36%] py-4">ZoikoRum</th>
                  <th className="py-4">Independent providers</th>
                </tr>
              </thead>
              <tbody>
                {ROLES_TABLE.map(([topic, platform, provider]) => (
                  <tr key={topic} className="border-b border-white/15 align-top text-white/80">
                    <th scope="row" className="py-5 pr-4 font-semibold text-[#4ED4A4]">{topic}</th>
                    <td className="py-5 pr-8 leading-relaxed">{platform}</td>
                    <td className="py-5 leading-relaxed">{provider}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Verification */}
      <section className={`${SECTION} bg-[#F5F5F2]`}>
        <div className={`${WRAP} grid grid-cols-1 lg:grid-cols-12 gap-10 items-center`}>
          <div className="lg:col-span-5 relative aspect-[24/25] rounded-3xl overflow-hidden">
            <Image src={img(6)} alt="Two colleagues reviewing documents" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
          </div>
          <div className="lg:col-span-7">
            <h2 className={H2}>What verification means</h2>
            <p className={`${LEAD} mt-3 text-[#52605D]`}>
              Verification describes defined checks and does not guarantee suitability, performance or outcomes.
            </p>
            <dl className="mt-6 border-t border-black/10">
              {CHECKS.map(([term, text]) => (
                <div key={term} className="grid sm:grid-cols-3 gap-2 py-4 border-b border-black/10 text-sm">
                  <dt className="font-bold">{term}</dt>
                  <dd className="sm:col-span-2 text-[#52605D]">{text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm font-semibold">
              These are separate facts. One never stands in for another, and there is no overall score.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Paths by role */}
      <section className={`${SECTION} bg-[#DCEBE7]`}>
        <div className={WRAP}>
          <h2 className={H2}>Find your path by role</h2>
          <p className={`${LEAD} mt-3 max-w-md text-[#52605D]`}>
            These are starting points. They don’t change what you’re allowed to do.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ROLE_CARDS.map(({ icon: Icon, title, text, cta, href }) => (
              <div key={title} className="rounded-2xl bg-white p-6 flex flex-col gap-3">
                <Icon className="w-5 h-5 text-[#0B6E69]" />
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed">{text}</p>
                <Link href={href} className="mt-auto pt-2 inline-flex items-center gap-2 text-xs font-bold text-[#0B6E69] hover:underline">
                  {cta} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Handled elsewhere */}
      <section className={`${SECTION} bg-white`}>
        <div className={`${WRAP} grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20`}>
          <div>
            <h2 className={H2}>What is handled elsewhere</h2>
            <p className={`${LEAD} mt-3 text-[#52605D]`}>
              This page explains. It doesn’t collect a brief, save a search or start an engagement.
            </p>
            <h3 className="mt-8 text-sm font-bold">Trust and policies</h3>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {POLICIES.map(([label, href]) => (
                <Link key={label} href={href} className="inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-xs font-semibold hover:bg-[#F5F5F2]">
                  {label} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>
          <div className="divide-y divide-black/10 border-y border-black/10">
            {ELSEWHERE.map(([title, text]) => (
              <div key={title} className="py-5">
                <h3 className="text-base font-bold">{title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#52605D] leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ and closing banner */}
      <section className={`${SECTION} bg-[#F5F5F2]`}>
        <div className={`${WRAP} grid grid-cols-1 lg:grid-cols-12 gap-10`}>
          <h2 className={`${H2} lg:col-span-5`}>Common questions</h2>
          <div className="lg:col-span-7 divide-y divide-black/10 border-b border-black/10">
            {FAQS.map(([q, a], i) => {
              const open = openFaq === i;
              const Chevron = open ? ChevronUp : ChevronDown;
              return (
                <div key={q} className="py-5">
                  <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? null : i)} className="w-full flex items-center justify-between gap-4 text-left text-sm sm:text-base font-bold cursor-pointer">
                    {q}
                    <Chevron className="w-4 h-4 shrink-0" />
                  </button>
                  {open && <p className="mt-3 pr-8 text-xs sm:text-sm text-[#52605D] leading-relaxed">{a}</p>}
                </div>
              );
            })}
          </div>
        </div>

        <div className={`${WRAP} mt-16 overflow-hidden rounded-3xl bg-[#0B6E69] text-white grid grid-cols-1 lg:grid-cols-3`}>
          <div className="lg:col-span-2 p-8 sm:p-12">
            <h2 className={`${H2} max-w-md`}>Choose how you want to explore ZoikoRum.</h2>
            <p className="mt-4 text-sm text-white/80">Start with firms, describe a need, or return to a search you saved.</p>
            <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold">
              <Link href="/firms" className="rounded-full bg-white px-5 py-3 text-[#102029]">Browse Firms</Link>
              <Link href="/requirements/new" className="rounded-full border border-white/40 px-5 py-3 hover:bg-white/10">Post a Requirement</Link>
              <Link href="/saved-searches" className="rounded-full border border-white/40 px-5 py-3 hover:bg-white/10">Saved Searches</Link>
            </div>
          </div>
          <div className="relative min-h-56">
            <Image src={img(7)} alt="Professionals talking over coffee" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}
