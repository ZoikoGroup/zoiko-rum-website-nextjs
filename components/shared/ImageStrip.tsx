import React from 'react';
import Image from 'next/image';

export interface ImageStripTile {
  label: string;
  src: string;
  alt: string;
}

// Column spans for the three tiles: wide, medium, narrow.
const spans = ['md:col-span-5', 'md:col-span-4', 'md:col-span-3'];

export const ImageStrip: React.FC<{ tiles: ImageStripTile[] }> = ({ tiles }) => {
  return (
    <section className="bg-[#F6F5F2] py-24">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {tiles.map((t, idx) => (
            <div
              key={t.label}
              className={`relative h-64 sm:h-80 rounded-3xl overflow-hidden bg-stone-300 ${spans[idx % spans.length]}`}
            >
              <Image src={t.src} alt={t.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 40vw" />
              <span className="absolute left-3.5 bottom-3.5 px-3 py-1.5 bg-white/95 rounded-lg text-[#0F151B] text-sm font-medium">
                {t.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageStrip;
