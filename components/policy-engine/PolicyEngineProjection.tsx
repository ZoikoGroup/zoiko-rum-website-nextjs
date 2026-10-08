import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const domainCards = [
  {
    title: 'Contracts & SOWs',
    badge: 'Contract Governance',
    image: '/images/policy-engine/Legal team marking up.png',
    policyDefines: (
      <>
        Required master agreements, SOW
        <br />
        attachments, and mandatory liability
        <br />
        caps.
      </>
    ),
    domainLabel: 'CONTRACT DOMAIN OWNS',
    domainOwns: (
      <>
        Clause authoring, redlining, electronic
        <br />
        execution, and amendments.
      </>
    ),
  },
  {
    title: 'Payment Protection',
    badge: 'Payment Protection',
    image: '/images/policy-engine/Compliance and finance lead.png',
    policyDefines: (
      <>
        Milestone funding preconditions and
        <br />
        release sign-off rules.
      </>
    ),
    domainLabel: 'PAYMENT DOMAIN OWNS',
    domainOwns: (
      <>
        Escrow account mechanics, milestone
        <br />
        disbursement, and reconciliation.
      </>
    ),
  },
  {
    title: 'Change Management',
    badge: 'Change Control',
    image: '/images/policy-engine/Team evaluating compliance credentials.png',
    policyDefines: (
      <>
        Criteria that invalidate approvals and
        <br />
        force fresh sign-off rounds.
      </>
    ),
    domainLabel: 'CHANGE DOMAIN OWNS',
    domainOwns: (
      <>
        Version differencing, audit logging, and
        <br />
        team notification flows.
      </>
    ),
  },
  {
    title: 'Audit & Evidence',
    badge: 'Audit & Reporting',
    image: '/images/policy-engine/Enterprise governance.png',
    policyDefines: (
      <>
        Retention thresholds and decision
        <br />
        justification structures.
      </>
    ),
    domainLabel: 'AUDIT DOMAIN OWNS',
    domainOwns: (
      <>
        SOC2 / ISO exports, institutional
        <br />
        evidence dossiers, and reviews.
      </>
    ),
  },
];

export const PolicyEngineProjection: React.FC = () => {
  return (
    <section id="projection" className="py-20 sm:py-24 bg-[#E2DDD3] border-b border-stone-300">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header: Heading on left, Explore Contracts Button on right */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 text-teal-800 text-xs font-mono uppercase tracking-widest font-semibold">
              <div className="w-4 h-0.5 bg-teal-800" />
              <span>CONTRACTS, PAYMENT &amp; CHANGE</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight leading-[52px]">
              One rule set,{' '}
              <span className="font-['Instrument_Serif'] italic font-normal text-gray-900">
                projected where it
                <br />
                matters.
              </span>
            </h2>
          </div>

          {/* Button matching snippet: rounded-[10px] min-h-11 px-5 bg-gray-900 */}
          <Link
            href="/contracts-and-controls"
            className="min-h-11 px-5 pt-2.5 pb-3 bg-gray-900 hover:bg-black rounded-[10px] inline-flex items-center justify-center text-white text-base font-medium transition-colors shadow-sm self-start md:self-end"
          >
            Explore Contracts
          </Link>
        </div>

        {/* 4 Domain Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {domainCards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-[20px] border border-stone-300 shadow-xs overflow-hidden flex flex-col justify-between"
            >
              {/* Photo Header */}
              <div className="relative h-40 bg-stone-300">
                <Image
                  src={card.image}
                  alt={card.badge}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute left-3 bottom-3 bg-white/90 backdrop-blur-xs px-2 pt-[3px] pb-1 rounded-md shadow-sm">
                  <span className="text-gray-800 text-xs font-mono leading-4">
                    {card.badge}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-gray-900 text-lg font-semibold leading-7 mb-3">
                    {card.title}
                  </h3>
                  <div className="space-y-1">
                    <div className="text-zinc-500 text-[10px] font-mono uppercase tracking-wide leading-4">
                      POLICY DEFINES
                    </div>
                    <div className="text-gray-900 text-sm font-normal leading-5">
                      {card.policyDefines}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-300 space-y-1">
                  <div className="text-zinc-500 text-[10px] font-mono uppercase tracking-wide leading-4">
                    {card.domainLabel}
                  </div>
                  <div className="text-gray-900 text-sm font-normal leading-5">
                    {card.domainOwns}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PolicyEngineProjection;
