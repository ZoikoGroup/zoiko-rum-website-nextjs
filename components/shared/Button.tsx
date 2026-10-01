import clsx from "clsx";
import { ReactNode } from "react";
import SweepLink from "./SweepLink";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "enterprise" | "ghost";
  className?: string;
  onClick?: () => void;
  showArrow?: boolean;
};

export default function Button({
  href,
  children,
  variant = "primary",
  className,
  onClick,
  showArrow = true,
}: ButtonProps) {
  return (
    <SweepLink
      href={href}
      onClick={onClick}
      className={clsx(
        "items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300",
        variant === "primary" &&
          "border-2 border-[#10D096] bg-[#10D096] text-[#0A1A24] shadow-[0_0_20px_rgba(16,208,150,0.25)] hover:shadow-[0_0_25px_rgba(16,208,150,0.4)]",
        variant === "enterprise" &&
          "border-2 border-[#10D096] bg-[#10D096] text-[#0B1520] font-bold shadow-[0_0_20px_rgba(16,208,150,0.3)]",
        variant === "outline" &&
          "border border-white/20 bg-transparent text-white hover:border-white/40",
        variant === "ghost" &&
          "border border-transparent bg-transparent text-gray-200 hover:text-white",
        className
      )}
      fillClassName={
        variant === "enterprise" || variant === "primary"
          ? "bg-white"
          : "bg-white/10"
      }
      hoverTextClassName={clsx(
        (variant === "primary" || variant === "enterprise") && "group-hover/sweep:text-[#0B1520]",
        variant === "outline" && "group-hover/sweep:text-white",
        variant === "ghost" && "group-hover/sweep:text-white"
      )}
    >
      <span>{children}</span>
      {showArrow && (
        <span
          aria-hidden
          className="transition-transform duration-300 group-hover/sweep:translate-x-1"
        >
          →
        </span>
      )}
    </SweepLink>
  );
}
