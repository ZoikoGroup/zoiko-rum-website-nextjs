import React from 'react';
import Image from 'next/image';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { outcomes, type Outcome } from './data';

interface BrowseOutcomesProps {
  onOutcome: (outcome: Outcome) => void;
  onService: (name: string) => void;
}

export const BrowseOutcomes: React.FC<BrowseOutcomesProps> = ({ onOutcome, onService }) => {
  return (
    <section id="outcomes" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Browse by outcome"
          title="Start with"
          accent="the outcome."
          aside={
            <>
              Not sure which professional label fits? Browse approved service paths by the problem you are trying to solve.
              <span className="mt-3 block w-fit px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
                Example paths · shown only once approved
              </span>
            </>
          }
        />

        <div className="mt-10 sm:mt-14 flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible">
          {outcomes.map((o) => (
            <div
              key={o.title}
              className="snap-start shrink-0 w-[85%] sm:w-[45%] lg:w-auto bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] overflow-hidden flex flex-col"
            >
              <div className="relative h-44 bg-stone-300">
                <Image src={o.image} alt="" fill className="object-cover" sizes="(max-width: 1024px) 85vw, 25vw" />
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <div className="text-[#0B6E69] text-[11px] font-mono uppercase tracking-wider">Outcome</div>
                <h3 className="mt-2 text-[#0F151B] text-xl font-medium">{o.title}</h3>
                <p className="mt-2 text-[#5A6169] text-sm leading-5">{o.body}</p>
                <div className="mt-4 flex flex-wrap gap-1.5 flex-1 content-start">
                  {o.services.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => onService(s)}
                      className="h-8 px-3 rounded-full outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-sm hover:outline-[#0B6E69] hover:text-[#0B6E69] transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onOutcome(o)}
                  className="mt-6 w-fit min-h-11 px-5 bg-[#0F151B] hover:bg-[#1E2730] text-white text-sm font-medium rounded-[10px] transition-colors"
                >
                  Explore relevant services
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrowseOutcomes;
