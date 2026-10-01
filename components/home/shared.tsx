import { ReactNode } from "react";
import clsx from "clsx";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div className={clsx("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <div
          className={clsx(
            "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider mb-3.5",
            isDark
              ? "bg-[#10D096]/10 text-[#10D096] border border-[#10D096]/20"
              : "bg-emerald-50 text-emerald-800 border border-emerald-200/80"
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#10D096] animate-pulse" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={clsx(
          "text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl leading-[1.15]",
          isDark ? "text-white" : "text-gray-950 "
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={clsx(
            "mt-4 text-base sm:text-lg leading-relaxed font-normal",
            isDark ? "text-gray-300" : "text-gray-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function LocationCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-gray-200/80 bg-white p-6 text-gray-900 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1">
      <div>
        <h3 className="text-base font-bold text-gray-950">{title}</h3>
        <p className="mt-2 text-xs text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
