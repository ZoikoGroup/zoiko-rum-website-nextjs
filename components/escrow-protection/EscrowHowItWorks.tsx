'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FileText, Lock, Package, Check, TriangleAlert, Layers } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

type Perspective = 'buyer' | 'professional' | 'platform';

const perspectives: { id: Perspective; label: string }[] = [
  { id: 'buyer', label: 'Buyer' },
  { id: 'professional', label: 'Professional' },
  { id: 'platform', label: 'Platform' },
];

const steps = [
  {
    icon: FileText,
    title: 'Agree milestone',
    copy: {
      buyer: 'Review scope, deliverable, acceptance criteria and commercial terms.',
      professional: 'Confirm scope, deliverable, acceptance criteria and commercial terms.',
      platform: 'Records the governing contract and milestone version.',
    },
  },
  {
    icon: Lock,
    title: 'Fund where supported',
    copy: {
      buyer: 'Complete the required funding step after applicable disclosures.',
      professional: 'See whether funding is required before work and which status confirms it.',
      platform: 'Shows applicable disclosures and links funding to the milestone via the approved provider.',
    },
  },
  {
    icon: Package,
    title: 'Deliver',
    copy: {
      buyer: 'Wait for the agreed deliverable.',
      professional: 'Submit the deliverable and supporting evidence against the agreed milestone.',
      platform: 'Records the submission and moves the milestone into review.',
    },
  },
  {
    icon: Check,
    title: 'Review & accept',
    copy: {
      buyer: 'Accept, request changes or use an available exception route under governing terms.',
      professional: 'Respond to change requests or see the recorded acceptance decision.',
      platform: 'Reads acceptance and approval outcomes from their owning workflows.',
    },
  },
  {
    icon: TriangleAlert,
    title: 'Release or hold',
    copy: {
      buyer: 'If conditions are satisfied the supported workflow proceeds; otherwise state stays blocked or held.',
      professional: 'Track release eligibility, pending release or any active hold and its route.',
      platform: 'Evaluates release conditions and routes holds to their owning process.',
    },
  },
  {
    icon: Layers,
    title: 'Record',
    copy: {
      buyer: 'Review final payment-protection events in the engagement record.',
      professional: 'Review the release outcome and payout route in the engagement record.',
      platform: 'Preserves funding, release, hold and refund events with provider references where permitted.',
    },
  },
];

export const EscrowHowItWorks: React.FC = () => {
  const [perspective, setPerspective] = useState<Perspective>('buyer');

  return (
    <section id="how-it-works" className="bg-[#F6F5F2] pb-24">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How protection works"
          title="From agreed milestone"
          accent="to recorded outcome."
          aside={
            <>
              Switch perspective to see each step as a buyer, a professional, or the platform.
              <span
                role="tablist"
                aria-label="Perspective"
                className="mt-4 p-1 bg-[#EFEDE7] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] flex w-fit gap-1"
              >
                {perspectives.map((p) => {
                  const active = perspective === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPerspective(p.id)}
                      className={`min-h-10 px-4 rounded-lg text-sm transition-all ${
                        active
                          ? 'bg-white text-[#0F151B] font-medium shadow-[0px_4px_12px_-6px_rgba(15,21,27,0.18),0px_1px_2px_0px_rgba(15,21,27,0.08)]'
                          : 'text-[#5A6169] hover:text-[#0F151B]'
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </span>
            </>
          }
        />

        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {steps.map(({ icon: Icon, ...step }, idx) => (
            <div
              key={step.title}
              className="sm:min-h-64 px-4 pt-5 pb-8 bg-white rounded-[20px] outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="size-9 bg-[#E2EFEC] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#A8D5CC] flex items-center justify-center text-[#0B6E69] text-xs font-mono">
                  {idx + 1}
                </span>
                <Icon className="w-5 h-5 text-[#6B7280]" strokeWidth={1.33} />
              </div>
              <h3 className="text-[#0F151B] text-base font-semibold leading-7">{step.title}</h3>
              <p className="text-[#2B333B] text-sm leading-5">{step.copy[perspective]}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 relative h-72 rounded-3xl overflow-hidden bg-stone-300">
            <Image
              src="/images/escrow-protection/team-planning-engagement.webp"
              alt="A team meeting around a table to plan their engagement"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
          <div className="lg:col-span-5 min-h-72 px-7 py-10 bg-[#10161C] rounded-3xl flex flex-col justify-center gap-3">
            <div className="text-[#E2B26B] text-xs font-mono font-medium uppercase tracking-wider">Important</div>
            <p className="text-[#DDE3E8] text-base leading-7">
              This six-step explanation is a communication model. It does not assert that every
              market, provider or engagement uses identical payment rails or legal structures.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EscrowHowItWorks;
