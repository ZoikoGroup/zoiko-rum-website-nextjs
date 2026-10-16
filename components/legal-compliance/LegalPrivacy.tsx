'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { TriangleAlert } from 'lucide-react';

const controls = [
  { title: 'Matter titles', body: 'Restricted or generalized titles where confidentiality requires.' },
  { title: 'Permissions', body: 'Tenant isolation and object/field-level authorization, server-side.' },
  { title: 'Analytics', body: 'No free text, contract content or sensitive matter data.' },
  { title: 'Exports', body: 'Role- and purpose-aware with approved fields only.' },
];

// Demo-only heuristics: flag text that looks like data the intake should not hold.
const sensitivePatterns: { label: string; test: RegExp }[] = [
  { label: 'an email address', test: /[^\s@]+@[^\s@]+\.[^\s@]+/ },
  { label: 'a long number (account, card or ID)', test: /\d{8,}/ },
  { label: 'a password or credential', test: /\b(password|passcode|pin|login)\b/i },
  { label: 'privileged or confidential wording', test: /\b(privileged|confidential|attorney[- ]client)\b/i },
  { label: 'health data', test: /\b(diagnosis|medical|health record)\b/i },
];

export const LegalPrivacy: React.FC = () => {
  const [text, setText] = useState('');
  const hits = sensitivePatterns.filter((p) => p.test.test(text)).map((p) => p.label);

  return (
    <section id="privacy" className="bg-[#F6F5F2] pb-16 sm:pb-24">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-10 lg:p-12 bg-[#10161C] rounded-3xl sm:rounded-[32px] grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          <div className="flex flex-col">
            <div className="flex items-center gap-2.5 mb-5 text-[#9ED3C8]">
              <span className="w-4 h-px bg-[#9ED3C8]" />
              <span className="text-xs font-mono uppercase tracking-widest">Privacy, security &amp; safe data</span>
            </div>
            <h2 className="text-white text-[32px] sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] mb-5">
              Minimum necessary context <span className="text-[#9ED3C8]">— by design.</span>
            </h2>
            <p className="text-white/80 text-base leading-7 mb-6">
              Intake asks only for business context needed to evaluate fit. Confidential matter facts stay out of
              general fields. Try typing below.
            </p>
            <div className="relative mt-auto min-h-52 rounded-3xl overflow-hidden bg-stone-700 flex items-end">
              <Image
                src="/images/legal-compliance/team-collaborating-office.webp"
                alt="A team collaborating across desks in an office"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#10161C]/85 via-[#10161C]/20 to-transparent" />
              <div className="relative p-5">
                <div className="text-white text-lg font-medium">Security claims</div>
                <p className="text-white/85 text-sm">Linked to Security &amp; Privacy — no duplicated certifications.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="p-4 sm:p-5 bg-[#151D24] rounded-3xl outline outline-1 outline-offset-[-1px] outline-white/10">
              <label htmlFor="legal-intake" className="block text-white text-sm font-medium mb-3">
                Describe your need (example intake)
              </label>
              <textarea
                id="legal-intake"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
                placeholder="e.g., We need privacy advisory support for an EMEA program."
                className="w-full px-4 py-3 bg-[#1C252D] rounded-xl outline outline-1 outline-offset-[-1px] outline-white/10 focus:outline-[#9ED3C8] text-sm text-white placeholder:text-gray-500 resize-none"
              />
              {hits.length > 0 ? (
                <div role="status" className="mt-3 px-4 py-3 bg-[#3A1F1D] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#A3302A]/60 flex items-start gap-2.5 text-[#F3C3BE] text-sm leading-6">
                  <TriangleAlert className="w-4 h-4 shrink-0 mt-1" />
                  <span>This looks like it may contain {hits.join(', ')}. Remove it — general intake fields are not a secure channel.</span>
                </div>
              ) : (
                <p className="mt-3 px-4 py-3 bg-[#2A2414] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#6B5520] text-[#E8C26E] text-sm leading-6">
                  Do not enter privileged or confidential client matter details, identity documents, credentials,
                  passwords, payment credentials, health data or other sensitive personal information unless an
                  approved secure workflow explicitly requires it.
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {controls.map((c) => (
                <div key={c.title} className="p-4 sm:p-5 bg-[#151D24] rounded-2xl outline outline-1 outline-offset-[-1px] outline-white/10">
                  <h3 className="text-white text-sm font-semibold mb-1.5">{c.title}</h3>
                  <p className="text-gray-400 text-sm leading-5">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegalPrivacy;
