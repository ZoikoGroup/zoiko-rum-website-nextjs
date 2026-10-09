import React from 'react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const inputs = [
  { title: 'Contract', body: 'What governs the engagement?' },
  { title: 'Work', body: 'What has started, been delivered or accepted?' },
  { title: 'Money', body: 'What is funded, released, settled, paid out or held?' },
  { title: 'Authority', body: 'Who can request and approve the change?' },
  { title: 'Evidence', body: 'What record supports the outcome?' },
];

export const RefundInputs: React.FC = () => {
  return (
    <section id="inputs" className="bg-[#F6F5F2] py-16 sm:py-20">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Five inputs" title="Every outcome rests on" accent="five governed inputs." />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-y border-[#D9D2C5] divide-y sm:divide-y-0 divide-[#E6E1D8]">
          {inputs.map((input, idx) => (
            <div
              key={input.title}
              className={`px-5 py-6 sm:py-7 sm:border-[#E6E1D8] ${
                idx % 2 === 1 ? 'sm:border-l' : ''
              } ${idx >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${idx > 0 ? 'lg:border-l' : ''} ${
                idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="text-[#0B6E69] text-xs font-mono tracking-wide mb-2.5">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <h3 className="text-[#0F151B] text-xl font-medium mb-2">{input.title}</h3>
              <p className="text-[#5A6169] text-sm leading-5">{input.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RefundInputs;
