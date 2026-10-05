"use client";

import Link from "next/link";
import { primaryNav } from "@/lib/navigation";
import { DropdownCard, DropdownItem } from "./shared";
import SweepLink from "@/components/shared/SweepLink";

import PlatformDropdown from "./PlatformDropdown";
import SolutionsDropdown from "./SolutionsDropdown";
import PaymentProtectionDropdown from "./PaymentProtectionDropdown";
import ContractsControlsDropdown from "./ContractsControlsDropdown";
import ProfessionalsDropdown from "./ProfessionalsDropdown";

export default function NavDropdown({ label }: { label: string }) {
  if (label === "Platform") {
    return <PlatformDropdown />;
  }

  if (label === "Contracts & Controls") {
    return <ContractsControlsDropdown />;
  }

  if (label === "Solutions") {
    return <SolutionsDropdown />;
  }

  if (label === "Payment Protection") {
    return <PaymentProtectionDropdown />;
  }

  if (label === "Professionals") {
    return <ProfessionalsDropdown />;
  }

  const current = primaryNav.find((item) => item.label === label);
  if (!current) return null;

  return (
    <DropdownCard className="w-[520px] max-w-[90vw]">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            {label}
          </span>
          <p className="text-xs text-gray-400 mt-0.5">Explore {label.toLowerCase()} architecture and features</p>
        </div>
        <Link
          href={current.href}
          className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-1">
        {current.links.map((link) => (
          <DropdownItem
            key={link.label}
            href={link.href}
            title={link.label}
            description={link.description}
          />
        ))}
      </div>

      <div className="mt-4 border-t border-white/10 pt-3">
        <SweepLink
          href={current.href}
          className="w-full justify-center rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-semibold text-white"
          hoverTextClassName="group-hover/sweep:text-white"
        >
          Learn more about {label} →
        </SweepLink>
      </div>
    </DropdownCard>
  );
}
