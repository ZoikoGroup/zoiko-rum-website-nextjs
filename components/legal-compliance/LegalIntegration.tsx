import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const questions = [
  { topic: 'SSO / identity', answer: 'Availability subject to approved enterprise capability.', link: 'Enterprise / Security', href: '/security-compliance' },
  { topic: 'API / integrations / webhooks', answer: 'Approved developer and integration documentation.', link: 'Developers', href: '/contact' },
  { topic: 'Reporting / exports', answer: 'Source-linked oversight and approved exports.', link: 'Audit & Reporting', href: '/audit-and-reporting' },
  { topic: 'Security review', answer: 'Routed to authoritative security evidence and process.', link: 'Security & Privacy', href: '/security-compliance' },
  { topic: 'Procurement pack', answer: 'Current approved artifact or request flow only.', link: 'Request pack', href: '/contact' },
  { topic: 'Cross-border review', answer: 'Availability and context can vary.', link: 'Request a Demo', href: '/contact' },
];

export const LegalIntegration: React.FC = () => {
  return (
    <section id="integration" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Integration & enterprise evaluation" title="Each question," accent="routed to its source." />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-stretch">
          <ul className="lg:col-span-7 border-t border-[#D9C7A6] divide-y divide-[#E6E1D8] border-b border-b-[#E6E1D8]">
            {questions.map((q) => (
              <li key={q.topic} className="py-4 grid grid-cols-1 sm:grid-cols-[170px_1fr_auto] gap-x-5 gap-y-1 sm:items-center">
                <span className="text-[#0F151B] text-sm sm:text-base font-medium">{q.topic}</span>
                <span className="text-[#5A6169] text-sm leading-5">{q.answer}</span>
                <Link href={q.href} className="inline-flex items-center gap-1.5 text-[#0B6E69] text-sm font-medium hover:underline whitespace-nowrap">
                  {q.link}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="lg:col-span-5 relative min-h-[380px] rounded-3xl overflow-hidden bg-stone-300 flex items-end p-3 sm:p-4">
            <Image
              src="/images/legal-compliance/calm-evaluation-workspace.webp"
              alt="A calm workspace for an enterprise evaluation"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="relative w-full p-4 sm:p-5 bg-white/90 backdrop-blur-md rounded-2xl">
              <div className="text-[#0B6E69] text-[11px] font-mono uppercase tracking-wider mb-1.5">Not a replacement</div>
              <p className="text-[#0F151B] text-sm sm:text-base leading-6">
                No claim to replace matter management, GRC, eDiscovery, CLM, e-billing or ERP systems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegalIntegration;
