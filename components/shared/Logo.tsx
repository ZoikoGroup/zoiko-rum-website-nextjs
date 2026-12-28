import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

type LogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  withTrademark?: boolean;
  onClick?: () => void;
};

export default function Logo({
  className,
  size = "md",
  withTrademark = true,
  onClick,
}: LogoProps) {
  const dimensions = {
    sm: { width: 130, height: 28, imgClass: "h-5 sm:h-6" },
    md: { width: 170, height: 36, imgClass: "h-6 sm:h-7 lg:h-8" },
    lg: { width: 220, height: 48, imgClass: "h-7 sm:h-8 lg:h-10" },
  }[size];

  return (
    <Link
      href="/"
      aria-label="Zoikorum Home"
      onClick={onClick}
      className={clsx("inline-flex items-center gap-1 shrink-0 group", className)}
    >
      <Image
        src="/images/Group 38.png"
        alt="Zoikorum"
        width={dimensions.width}
        height={dimensions.height}
        priority
        className={clsx(
          "w-auto object-contain transition-opacity duration-200 group-hover:opacity-90",
          dimensions.imgClass
        )}
      />
      {withTrademark && (
        <span className="text-[9px] sm:text-[10px] font-semibold text-white/80 select-none -translate-y-1">
          ™
        </span>
      )}
    </Link>
  );
}
