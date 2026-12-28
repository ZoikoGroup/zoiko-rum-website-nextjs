"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SweepLink } from "@/components/shared";
import { primaryNav, topNav } from "@/lib/navigation";
import { Icon } from "./menus/icons";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="overflow-hidden border-t border-white/10 bg-[#0B1520]/98 backdrop-blur-xl text-white lg:hidden"
        >
          <div className="max-h-[calc(100vh-4.5rem)] overflow-y-auto overscroll-contain px-4 py-5 sm:px-6">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {primaryNav.map((group) => {
                const isExpanded = expanded === group.label;
                return (
                  <div
                    key={group.label}
                    className="border-b border-white/10 last:border-none"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpanded(isExpanded ? null : group.label)
                      }
                      aria-expanded={isExpanded}
                      className="flex min-h-[48px] w-full items-center justify-between py-3 text-left text-base font-semibold text-gray-200 transition-colors hover:text-white"
                    >
                      <span>{group.label}</span>
                      <svg
                        aria-hidden
                        viewBox="0 0 20 20"
                        className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${
                          isExpanded ? "rotate-180 text-emerald-400" : ""
                        }`}
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.06l3.71-3.83a.75.75 0 1 1 1.08 1.04l-4.24 4.38a.75.75 0 0 1-1.08 0L5.21 8.27a.75.75 0 0 1 .02-1.06Z"
                          clipRule="evenodd"
                          fill="currentColor"
                        />
                      </svg>
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-1 pb-3 pl-3 border-l-2 border-emerald-400/30 ml-1">
                            {group.columns.map((column) => (
                              <div key={column.title}>
                                <p className="px-2 pb-1 pt-3 text-xs font-bold text-emerald-400">
                                  {column.title}
                                </p>
                                {column.items.map((item) => (
                                  <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={onClose}
                                    className="flex items-center gap-2.5 rounded-lg px-2 py-2.5 text-sm text-gray-100 active:bg-white/5"
                                  >
                                    <Icon
                                      name={item.icon}
                                      className="h-4 w-4 text-emerald-400"
                                    />
                                    {item.label}
                                  </Link>
                                ))}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* Action Buttons for Mobile */}
              <div className="mt-6 flex flex-col gap-3 pt-2">
                <SweepLink
                  href="https://app.zoikorum.com/login"
                  onClick={onClose}
                  className="w-full justify-center rounded-full border border-white/20 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40"
                  fillClassName="bg-white/10"
                  hoverTextClassName="group-hover/sweep:text-white"
                >
                  Sign In
                </SweepLink>

                <SweepLink
                  href="/enterprises"
                  onClick={onClose}
                  className="w-full justify-center gap-2 rounded-full border-2 border-[#10D096] bg-[#10D096] py-3 text-sm font-bold text-[#0B1520] shadow-[0_0_20px_rgba(16,208,150,0.3)]"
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
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
