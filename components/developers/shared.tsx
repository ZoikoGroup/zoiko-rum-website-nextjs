import type { ReactNode } from "react";

export const IMG = "/images/developer-overview";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#0F6B5E]">
      <span aria-hidden="true" className="block h-px w-4 bg-[#0F6B5E]" />
      {children}
    </p>
  );
}

export function SectionHeading({
  lead,
  accent,
  className = "",
}: {
  lead: ReactNode;
  accent: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`mt-5 text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] text-[#12181D] sm:text-[48px] lg:text-[54px] ${className}`}
    >
      {lead} <span className="text-[#0F6B5E]">{accent}</span>
    </h2>
  );
}

export const sectionX = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-20";
