"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container, Logo, SweepLink } from "@/components/shared";
import { primaryNav } from "@/lib/navigation";
import MobileMenu from "./MobileMenu";
import TopBar from "./TopBar";
import { NavDropdown } from "./menus";
import { Icon } from "./menus/icons";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setActiveDropdown(null);
    setMobileOpen(false);
  }

  const cancelClose = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const open = (label: string | null) => {
    cancelClose();
    setActiveDropdown(label);
  };

  const scheduleClose = () => {
    cancelClose();
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#1A2E3B]"
      onMouseEnter={cancelClose}
      onMouseLeave={scheduleClose}
      onKeyDown={(e) => e.key === "Escape" && open(null)}
    >
      <TopBar onMouseEnter={() => open(null)} />

      <div className="relative">
        <Container className="flex h-16 items-center justify-between gap-4 sm:h-20">
          <Logo size="md" />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 xl:flex"
          >
            {primaryNav.map((group) => {
              const isOpen = activeDropdown === group.label;
              return (
                <Link
                  key={group.label}
                  href={group.href}
                  aria-expanded={isOpen}
                  onMouseEnter={() => open(group.label)}
                  onFocus={() => open(group.label)}
                  onClick={() => open(null)}
                  className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-2 text-sm font-medium 2xl:px-3.5 ${
                    isOpen
                      ? "border-[#2F8F7F] bg-[#175A55] text-white"
                      : "border-transparent text-gray-100 hover:text-white"
                  }`}
                >
                  {group.label}
                  <Icon
                    name="chevronDown"
                    className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 xl:flex">
            <SweepLink
              href="https://app.zoikorum.com/login"
              className="items-center justify-center whitespace-nowrap rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white"
              fillClassName="bg-white/10"
              hoverTextClassName="group-hover/sweep:text-white"
            >
              Sign In
            </SweepLink>
            <SweepLink
              href="/enterprises"
              className="items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#A7F0CB] px-4 py-2.5 text-sm font-bold text-[#0F1D2B]"
              fillClassName="bg-white"
              hoverTextClassName="group-hover/sweep:text-[#0F1D2B]"
            >
              <span>Enterprise Access</span>
              <span aria-hidden>→</span>
            </SweepLink>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl hover:bg-white/10 xl:hidden"
          >
            <span
              className={`h-0.5 w-6 bg-white transition ${mobileOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition ${mobileOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </Container>

        {activeDropdown && (
          <div
            className="absolute left-1/2 top-full z-50 hidden -translate-x-1/2 pt-2 xl:block"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a")) open(null);
            }}
          >
            <NavDropdown label={activeDropdown} />
          </div>
        )}
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
