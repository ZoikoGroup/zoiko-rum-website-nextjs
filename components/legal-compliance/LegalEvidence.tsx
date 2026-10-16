import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

interface Family {
  title: string;
  body: string;
  boundary: string;
  image?: { src: string; alt: string };
  span: string;
}

const families: Family[] = [
  {
    title: 'Requirement evidence',
    body: 'Requirement profile/version, evaluation timestamp and applicable context.',
    boundary: 'No claim that the platform determines legal obligation.',
    image: { src: '/images/legal-compliance/professional-blue-room.webp', alt: 'A professional reviewing requirements at a laptop' },
    span: 'md:col-span-6 lg:col-span-7',
  },
  {
    title: 'Trust evidence',
    body: 'Verification/eligibility status, source and currentness.',
    boundary: 'No raw identity or credential documents here.',
    span: 'md:col-span-6 lg:col-span-5',
  },
  {
    title: 'Authority evidence',
    body: 'Approval/decision events and authority references.',
    boundary: 'No inferred authority.',
    span: 'md:col-span-4',
  },
  {
    title: 'Contract / change evidence',
    body: 'Agreement/SOW/change versions and signature status.',
    boundary: 'Owned by the Contracts domain.',
    span: 'md:col-span-4',
  },
  {
    title: 'Delivery / payment / dispute',
    body: 'Authorized milestone, acceptance, payment and dispute state.',
    boundary: 'Owned by specialist domains.',
    span: 'md:col-span-4',
  },
  {
    title: 'Audit / export',
    body: 'Authorized activity and evidence package references.',
    boundary: 'No “legally admissible” or “regulator accepted” guarantee.',
    image: { src: '/images/legal-compliance/team-reviewing-documents.webp', alt: 'A team reviewing documents together' },
    span: 'md:col-span-12',
  },
];

export const LegalEvidence: React.FC = () => {
  return (
    <section id="evidence" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Evidence, records & auditability"
          title="Six evidence families,"
          accent="each with its owner."
          aside={
            <Link href="/audit-and-reporting" className="inline-flex items-center gap-2 text-[#0F151B] font-medium hover:text-[#0B6E69] transition-colors">
              Records &amp; Exports <ArrowRight className="w-4 h-4 text-[#0B6E69]" />
            </Link>
          }
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-12 gap-3.5">
          {families.map((f) =>
            f.image ? (
              <div key={f.title} className={`relative min-h-56 sm:min-h-60 rounded-3xl overflow-hidden bg-[#10161C] flex items-end ${f.span}`}>
                <Image src={f.image.src} alt={f.image.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 60vw" />
                <div className="absolute inset-0 bg-linear-to-t from-[#10161C]/90 via-[#10161C]/40 to-transparent" />
                <div className="relative p-5 sm:p-6">
                  <h3 className="text-white text-lg font-medium">{f.title}</h3>
                  <p className="mt-1.5 text-white/85 text-sm">{f.body}</p>
                  <p className="mt-2 text-white/75 text-xs">
                    <span className="text-[#E2B26B] text-[10px] font-mono uppercase tracking-wide">Boundary · </span>
                    {f.boundary}
                  </p>
                </div>
              </div>
            ) : (
              <div key={f.title} className={`p-5 sm:p-6 min-h-48 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] flex flex-col ${f.span}`}>
                <h3 className="text-[#0F151B] text-lg font-medium">{f.title}</h3>
                <p className="mt-2 text-[#2B333B] text-sm leading-6 flex-1">{f.body}</p>
                <p className="mt-4 text-[#5A6169] text-xs">
                  <span className="text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">Boundary · </span>
                  {f.boundary}
                </p>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
};

export default LegalEvidence;
