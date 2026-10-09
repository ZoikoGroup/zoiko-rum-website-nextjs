import React from 'react';
import Image from 'next/image';
import { Eye, Lock, ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const PhotoCard: React.FC<{ num: string; title: string; body: string; src: string; alt: string; className?: string }> = ({
  num,
  title,
  body,
  src,
  alt,
  className = '',
}) => (
  <div className={`relative min-h-56 sm:min-h-64 rounded-3xl overflow-hidden bg-[#10161C] flex flex-col justify-end ${className}`}>
    <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 60vw" />
    <div className="absolute inset-0 bg-linear-to-t from-[#10161C]/90 via-[#10161C]/50 to-[#10161C]/10" />
    <div className="relative p-6">
      <div className="text-[#9ED3C8] text-xs font-mono tracking-wide mb-2">{num}</div>
      <h3 className="text-white text-xl sm:text-2xl font-medium leading-7 mb-2">{title}</h3>
      <p className="text-white/85 text-sm sm:text-base leading-6 max-w-[560px]">{body}</p>
    </div>
  </div>
);

export const DisputePrinciples: React.FC = () => {
  return (
    <section id="principles" className="bg-[#F6F5F2] py-16 sm:py-24">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Fair-process principles"
          title="Neutral by design."
          accent="Explainable at every step."
          aside="Five principles that shape every case — without promising a particular outcome."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4">
          <PhotoCard
            className="md:col-span-6 lg:col-span-7"
            num="01"
            title="The record travels with the case"
            body="Relevant engagement evidence stays connected instead of being reconstructed across disconnected tools."
            src="/images/dispute-resolution/team-shared-record.webp"
            alt="A team reviewing a shared engagement record"
          />

          <div className="md:col-span-6 lg:col-span-5 p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
            <span className="size-12 bg-[#E2EFEC] rounded-2xl flex items-center justify-center mb-4">
              <Eye className="w-6 h-6 text-[#0B6E69]" strokeWidth={1.6} />
            </span>
            <div className="text-[#0B6E69] text-xs font-mono tracking-wide mb-2">02</div>
            <h3 className="text-[#0F151B] text-xl sm:text-2xl font-medium leading-7 mb-2">The process is visible</h3>
            <p className="text-[#5A6169] text-sm sm:text-base leading-6">
              Authorized participants can see case status, requested actions and the applicable route.
            </p>
          </div>

          <div className="md:col-span-3 lg:col-span-4 p-6 bg-[#10161C] rounded-3xl">
            <span className="size-12 bg-[#173A37] rounded-2xl flex items-center justify-center mb-4">
              <Lock className="w-6 h-6 text-[#9ED3C8]" strokeWidth={1.6} />
            </span>
            <div className="text-[#7FBFB3] text-xs font-mono tracking-wide mb-2">03</div>
            <h3 className="text-white text-xl sm:text-2xl font-medium leading-7 mb-2">Payment state is not hidden</h3>
            <p className="text-[#A9B4BE] text-sm sm:text-base leading-6">
              Where supported, holds or release restrictions are shown with their current reason and owner.
            </p>
          </div>

          <div className="md:col-span-3 lg:col-span-4 p-6 bg-[#E2EFEC] rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#A8D5CC]">
            <span className="size-12 bg-white rounded-2xl flex items-center justify-center mb-4">
              <ArrowRight className="w-6 h-6 text-[#0B6E69]" strokeWidth={1.6} />
            </span>
            <div className="text-[#0B6E69] text-xs font-mono tracking-wide mb-2">04</div>
            <h3 className="text-[#0F151B] text-xl sm:text-2xl font-medium leading-7 mb-2">Routes are disclosed, not assumed</h3>
            <p className="text-[#5A6169] text-sm sm:text-base leading-6">
              Mediation or other routes appear only when they apply under the governing terms and
              supported program.
            </p>
          </div>

          <PhotoCard
            className="md:col-span-6 lg:col-span-4"
            num="05"
            title="Important actions leave evidence"
            body="Filing, submissions, case events and resolution state can remain part of the engagement record."
            src="/images/dispute-resolution/reviewer-documents-desk.webp"
            alt="A reviewer working through documents at a desk"
          />
        </div>
      </div>
    </section>
  );
};

export default DisputePrinciples;
