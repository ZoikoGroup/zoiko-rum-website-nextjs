import React from 'react';
import Image from 'next/image';

const notes = [
  { title: 'Applicable terms', body: 'Versioned terms, dispute route, privacy and legal links are shown for your context.' },
  { title: 'No legal advice', body: 'ZoikoRum explains handoffs; it does not advise on legal rights.' },
  { title: 'Data protection', body: 'Submissions follow privacy rules; avoid uploading irrelevant sensitive data.' },
  { title: 'No outcome guarantee', body: 'Infrastructure for process and evidence — not a promised result.' },
];

export const DisputeGlobal: React.FC = () => {
  return (
    <section className="bg-[#F6F5F2]">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl sm:rounded-[32px] overflow-hidden bg-[#10161C]">
          <Image
            src="/images/dispute-resolution/open-plan-office-regions.webp"
            alt="An open-plan office with teams working across regions"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#10161C]/80 md:bg-transparent md:bg-linear-to-r md:from-[#10161C]/90 md:via-[#10161C]/70 md:to-[#10161C]/50" />

          <div className="relative p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2.5 mb-5 text-[#9ED3C8]">
                <span className="w-4 h-px bg-[#9ED3C8]" />
                <span className="text-xs font-mono uppercase tracking-widest">Global, jurisdiction &amp; terms</span>
              </div>
              <h2 className="text-white text-[32px] sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] mb-5">
                Process availability,
                <br />
                <span className="text-[#9ED3C8]">stated before use.</span>
              </h2>
              <p className="text-white/80 text-base leading-7 max-w-[460px]">
                Process, payment protection, mediation and other features can vary by jurisdiction,
                market and program terms.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {notes.map((n) => (
                <div key={n.title} className="p-4 sm:p-5 bg-white/[0.06] backdrop-blur-md rounded-2xl outline outline-1 outline-offset-[-1px] outline-white/15">
                  <h3 className="text-white text-base font-semibold mb-1.5">{n.title}</h3>
                  <p className="text-white/75 text-sm leading-6">{n.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DisputeGlobal;
