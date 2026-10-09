import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  accent: React.ReactNode;
  aside?: React.ReactNode;
  dark?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  accent,
  aside,
  dark = false,
}) => {
  const tone = dark ? 'text-[#9ED3C8]' : 'text-[#0B6E69]';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
      <div className="lg:col-span-8">
        <div className={`flex items-center gap-2.5 mb-5 ${tone}`}>
          <span className={`w-4 h-px ${dark ? 'bg-[#9ED3C8]' : 'bg-[#0B6E69]'}`} />
          <span className="text-xs font-mono uppercase tracking-widest">{eyebrow}</span>
        </div>
        <h2
          className={`text-[32px] sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] ${
            dark ? 'text-white' : 'text-[#0F151B]'
          }`}
        >
          {title}
          <br />
          <span className={tone}>{accent}</span>
        </h2>
      </div>
      {aside && (
        <p
          className={`lg:col-span-4 text-base leading-6 max-w-[420px] ${
            dark ? 'text-gray-400' : 'text-[#5A6169]'
          }`}
        >
          {aside}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
