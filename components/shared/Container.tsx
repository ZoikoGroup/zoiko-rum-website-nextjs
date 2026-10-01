import { ReactNode } from "react";
import clsx from "clsx";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  size?: "default" | "wide";
};

export default function Container({ children, className, size = "wide" }: ContainerProps) {
  return (
    <div
      className={clsx(
        "mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-16",
        size === "wide" ? "max-w-[1440px]" : "max-w-7xl",
        className
      )}
    >
      {children}
    </div>
  );
}
