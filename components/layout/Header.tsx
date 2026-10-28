"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container, Logo, SweepLink } from "@/components/shared";
import { primaryNav } from "@/lib/navigation";
import MobileMenu from "./MobileMenu";
import { NavDropdown } from "./menus";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Close dropdown on route change
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setActiveDropdown(null);
  }

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const handleDropdownClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    // If any link or button inside the dropdown was clicked, close the dropdown
    if (target.closest("a") || target.closest("button")) {
      setActiveDropdown(null);
    }
  };

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0B1520]/95 backdrop-blur-md"
      onMouseLeave={handleMouseLeave}
    >
      <Container className="relative flex h-16 sm:h-20 lg:h-24 items-center justify-between gap-4">
        {/* Brand Logo */}
        <Logo size="md" />

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex lg:items-center lg:gap-1 xl:gap-2">
          {primaryNav.map((group) => {
            const isOpen = activeDropdown === group.label;
            return (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => handleMouseEnter(group.label)}
              >
                <Link
                  href={group.href}
                  onClick={() => setActiveDropdown(null)}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isOpen
                      ? "text-white bg-white/10"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  <span>{group.label}</span>
                  <svg
                    aria-hidden
                    viewBox="0 0 20 20"
                    className={`h-4 w-4 text-gray-400 opacity-80 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-emerald-400" : ""
                    }`}
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.06l3.71-3.83a.75.75 0 1 1 1.08 1.04l-4.24 4.38a.75.75 0 0 1-1.08 0L5.21 8.27a.75.75 0 0 1 .02-1.06Z"
                      clipRule="evenodd"
                      fill="currentColor"
                    />
                  </svg>
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Action Buttons (Desktop) */}
        <div className="hidden lg:flex lg:items-center lg:gap-3">
          {/* Sign In button */}
          <SweepLink
            href="https://app.zoikorum.com/login"
            className="items-center justify-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-white/40"
            fillClassName="bg-white/10"
            hoverTextClassName="group-hover/sweep:text-white"
          >
            Sign In
          </SweepLink>

          {/* Enterprise Access button with signature sweep */}
          <SweepLink
            href="/enterprises"
            className="items-center justify-center gap-2 rounded-full border-2 border-[#10D096] bg-[#10D096] px-5 py-2.5 text-sm font-bold text-[#0B1520] shadow-[0_0_20px_rgba(16,208,150,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(16,208,150,0.5)]"
            fillClassName="bg-white"
            hoverTextClassName="group-hover/sweep:text-[#0B1520]"
          >
            <span>Enterprise Access</span>
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover/sweep:translate-x-1"
            >
              →
            </span>
          </SweepLink>
        </div>

        {/* Mobile Three-Lines Hamburger Menu Button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
          className="group relative flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl text-gray-200 hover:bg-white/10 active:bg-white/15 transition-all lg:hidden"
        >
          <span className="sr-only">Toggle navigation</span>
          <span
            className={`h-0.5 w-6 rounded-full bg-white transition-all duration-300 ${
              mobileOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 rounded-full bg-white transition-all duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 rounded-full bg-white transition-all duration-300 ${
              mobileOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </Container>

      {/* Unified Mega Dropdown Panel - ALL in ONE consistent centered position */}
      {activeDropdown && (
        <div
          className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 transition-all duration-200"
          onMouseEnter={() => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
          }}
          onMouseLeave={handleMouseLeave}
          onClick={handleDropdownClick}
        >
          <NavDropdown label={activeDropdown} />
        </div>
      )}

      {/* Mobile Drawer Menu */}
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
