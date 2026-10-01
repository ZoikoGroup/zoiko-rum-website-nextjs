import { ReactNode } from "react";
import Link from "next/link";
import clsx from "clsx";

export function DropdownCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-white/10 bg-[#0B1520]/95 p-6 shadow-2xl backdrop-blur-xl ring-1 ring-white/5",
        className
      )}
    >
      {children}
    </div>
  );
}

export function DropdownItem({
  href,
  title,
  description,
  badge,
}: {
  href: string;
  title: string;
  description?: string;
  badge?: string;
}) {
  return (
    <Link
      href={href}
      className="group/item flex flex-col gap-1 rounded-xl p-3 transition-colors duration-200 hover:bg-white/[0.05]"
    >
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-white transition-colors group-hover/item:text-emerald-400">
          {title}
        </span>
        {badge && (
          <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
            {badge}
          </span>
        )}
        <span
          aria-hidden
          className="ml-auto text-xs text-emerald-400 opacity-0 transition-all duration-200 group-hover/item:translate-x-1 group-hover/item:opacity-100"
        >
          →
        </span>
      </div>
      {description && <p className="text-xs text-gray-400 line-clamp-2">{description}</p>}
    </Link>
  );
}
