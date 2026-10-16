import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { families, type ServiceFamily } from './data';

// Bento layout spans for the eight family cards, in order.
const spans = [
  'md:col-span-6 lg:col-span-7 lg:row-span-2',
  'md:col-span-6 lg:col-span-5',
  'md:col-span-6 lg:col-span-5',
  'md:col-span-6 lg:col-span-4',
  'md:col-span-6 lg:col-span-4',
  'md:col-span-6 lg:col-span-4',
  'md:col-span-6 lg:col-span-6',
  'md:col-span-6 lg:col-span-6',
];

interface BrowseFamiliesProps {
  onFamily: (familyId: string) => void;
}

const FamilyCard: React.FC<{ family: ServiceFamily; index: number; span: string; onFamily: (id: string) => void }> = ({
  family,
  index,
  span,
  onFamily,
}) => (
  <div className={`relative min-h-[300px] rounded-3xl overflow-hidden bg-[#10161C] flex items-end ${span}`}>
    <Image src={family.image} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
    <div className="absolute inset-0 bg-linear-to-t from-[#10161C]/90 via-[#10161C]/50 to-[#10161C]/10" />
    <div className="relative p-5 sm:p-6">
      <div className="text-[#9ED3C8] text-xs font-mono tracking-wider">{String(index + 1).padStart(2, '0')}</div>
      <h3 className="mt-2 text-white text-2xl font-medium">{family.name}</h3>
      <p className="mt-2 max-w-[480px] text-white/85 text-sm leading-5">{family.description}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {family.services.map((s) => (
          <span
            key={s}
            className="px-2.5 py-0.5 bg-white/[0.16] backdrop-blur-[3px] rounded-full outline outline-1 outline-offset-[-1px] outline-white/25 text-white text-xs leading-5"
          >
            {s}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onFamily(family.id)}
        className="mt-4 inline-flex items-center gap-1.5 text-white text-sm font-medium hover:text-[#9ED3C8] transition-colors"
      >
        Browse {family.name}
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  </div>
);

export const BrowseFamilies: React.FC<BrowseFamiliesProps> = ({ onFamily }) => {
  return (
    <section id="families" className="bg-[#F6F5F2] py-16 sm:py-24">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Service families"
          title="Explore"
          accent="professional services."
          aside="Start with the area of expertise that best matches your need."
        />
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-12 gap-3.5">
          {families.map((f, idx) => (
            <FamilyCard key={f.id} family={f} index={idx} span={spans[idx]} onFamily={onFamily} />
          ))}
        </div>
        <p className="mt-4 text-[#5A6169] text-xs">Availability and professional eligibility may vary by service and market.</p>
      </div>
    </section>
  );
};

export default BrowseFamilies;
