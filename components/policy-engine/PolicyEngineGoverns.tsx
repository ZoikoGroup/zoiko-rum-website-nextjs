import React from 'react';
import Image from 'next/image';

interface GovernsCardProps {
  number: string;
  title: string;
  description: string;
  handoffDomain: string;
  handoffDetail?: string;
  theme?: 'white' | 'dark' | 'slate';
  className?: string;
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
}

const GovernsCard: React.FC<GovernsCardProps> = ({
  number,
  title,
  description,
  handoffDomain,
  handoffDetail,
  theme = 'white',
  className = '',
  image,
}) => {
  const isDark = theme === 'dark';
  const isSlate = theme === 'slate';

  const bgClasses = isDark
    ? 'bg-neutral-900 border-neutral-900 text-white'
    : isSlate
    ? 'bg-slate-200 border-slate-300 text-gray-900'
    : 'bg-white border-stone-300 text-gray-900';

  const badgeColor = isDark ? 'text-emerald-300' : 'text-teal-800';
  const descColor = isDark ? 'text-gray-400' : 'text-gray-600';
  const handoffBorder = isDark ? 'border-neutral-800' : 'border-stone-300';
  const handoffTextColor = isDark ? 'text-zinc-300' : 'text-gray-800';

  if (image) {
    return (
      <div
        className={`rounded-[20px] border ${bgClasses} overflow-hidden shadow-sm flex flex-col md:flex-row ${className}`}
      >
        <div className="relative md:w-1/2 min-h-[260px] bg-stone-200">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute left-3 bottom-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-md shadow-sm">
            <span className="text-gray-800 text-[11px] font-mono leading-none">
              {image.caption}
            </span>
          </div>
        </div>
        <div className="p-6 md:p-7 md:w-1/2 flex flex-col justify-between gap-6">
          <div className="space-y-2.5">
            <div className={`text-xs font-mono uppercase tracking-wider font-semibold ${badgeColor}`}>
              {number}
            </div>
            <h3 className="text-xl font-bold leading-snug">
              {title}
            </h3>
            <p className={`text-sm leading-relaxed ${descColor}`}>
              {description}
            </p>
          </div>
          <div className={`pt-4 border-t ${handoffBorder} flex items-center gap-2 text-xs`}>
            <svg
              className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-zinc-400' : 'text-gray-700'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            <span className={handoffTextColor}>Handoff:</span>
            <span className={`font-semibold ${handoffTextColor}`}>{handoffDomain}</span>
            {handoffDetail && (
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                {handoffDetail}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-[20px] border ${bgClasses} p-6 md:p-7 flex flex-col justify-between shadow-sm min-h-[280px] ${className}`}
    >
      <div className="space-y-2.5">
        <div className={`text-xs font-mono uppercase tracking-wider font-semibold ${badgeColor}`}>
          {number}
        </div>
        <h3 className="text-xl font-bold leading-snug">
          {title}
        </h3>
        <p className={`text-sm leading-relaxed ${descColor}`}>
          {description}
        </p>
      </div>
      <div className={`pt-4 mt-6 border-t ${handoffBorder} flex items-center gap-2 text-xs`}>
        <svg
          className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-zinc-400' : 'text-gray-700'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
        <span className={handoffTextColor}>Handoff:</span>
        <span className={`font-semibold ${handoffTextColor}`}>{handoffDomain}</span>
        {handoffDetail && (
          <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>
            {handoffDetail}
          </span>
        )}
      </div>
    </div>
  );
};

export const PolicyEngineGoverns: React.FC = () => {
  return (
    <section id="governs" className="py-20 sm:py-24 bg-[#F6F5F2] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header: Heading on left, Description on right */}
        <div className="mb-14 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4 text-[#0B6E69] text-xs font-mono tracking-widest uppercase font-semibold">
              <span className="w-4 h-0.5 bg-[#0B6E69]" />
              WHAT POLICY ENGINE GOVERNS
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-gray-900 tracking-tight leading-[1.08]">
              Seven questions every serious
              <br />
              <span className="font-['Instrument_Serif'] italic font-normal text-gray-900 block mt-1">
                engagement has to answer.
              </span>
            </h2>
          </div>

          <div className="lg:max-w-md self-start lg:pt-8">
            <p className="text-gray-600 text-base sm:text-lg font-normal leading-relaxed">
              Policy Engine evaluates the rule. The specialist domain beside it keeps ownership
              of the underlying evidence, contract, approval, or payment.
            </p>
          </div>
        </div>

        {/* 7 Questions 12-Column Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Row 1: 01 (7 cols) + 02 (5 cols) */}
          <GovernsCard
            className="lg:col-span-7"
            number="01 · ELIGIBILITY"
            title="Is this professional or firm eligible for this engagement context?"
            description="Evaluates approved buyer-policy conditions against authoritative trust, verification and professional standing attributes."
            handoffDomain="Trust & Verification"
            handoffDetail="owns evidence and status"
            image={{
              src: '/images/policy-engine/Team evaluating compliance credentials.png',
              alt: 'Governance team reviewing compliance credentials',
              caption: 'Photograph · Governance team reviewing compliance credentials',
            }}
          />

          <GovernsCard
            className="lg:col-span-5"
            number="02 · REQUIRED EVIDENCE"
            title="What must be present before the engagement can progress?"
            description="Enforces required coverage, jurisdiction compliance documents, and active standing prerequisites before project kickoff."
            handoffDomain="Security & Compliance"
          />

          {/* Row 2: 03 (4 cols) + 04 (4 cols, Dark) + 05 (4 cols) */}
          <GovernsCard
            className="lg:col-span-4"
            number="03 · CONTRACT CONDITIONS"
            title="Which agreement or SOW requirements apply?"
            description="Selects or enforces an approved contract template, required liability limits, or intellectual property clause attachments."
            handoffDomain="Contracts & SOWs"
          />

          <GovernsCard
            className="lg:col-span-4"
            number="04 · AUTHORITY & SIGN-OFF"
            title="Does this action require governed approval?"
            description="Emits an approval-required outcome and routes tasks dynamically to designated budget holders and risk approvers."
            handoffDomain="Approval Workflows"
            theme="dark"
          />

          <GovernsCard
            className="lg:col-span-4"
            number="05 · PAYMENT CONDITIONS"
            title="What funding or milestone prerequisites apply?"
            description="Links contractual releases to verified acceptance criteria and escrow release protocols under Payment Protection."
            handoffDomain="Payment Protection"
          />

          {/* Row 3: 06 (5 cols, Slate) + 07 (7 cols with image) */}
          <GovernsCard
            className="lg:col-span-5"
            number="06 · CHANGE CONTROL"
            title="When does a scope change require re-evaluation?"
            description="Triggers immediate re-checking whenever commercial thresholds, delivery timelines, or milestone scopes shift."
            handoffDomain="Change Workflows"
            theme="slate"
          />

          <GovernsCard
            className="lg:col-span-7"
            number="07 · EXCEPTIONS"
            title="Can a rule be overridden — by whom, and under what record?"
            description="Provides governed, auditable deviation mechanisms with defined expiry windows, justification logs, and senior approval."
            handoffDomain="Audit & Approvals"
            image={{
              src: '/images/policy-engine/Executive approver reviewing.png',
              alt: 'Executive approver reviewing exception request',
              caption: 'Photograph · Executive approver reviewing exception request',
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default PolicyEngineGoverns;
