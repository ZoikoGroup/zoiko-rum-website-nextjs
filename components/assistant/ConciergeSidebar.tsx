"use client";

import Link from "next/link";
import {
  BriefcaseIcon,
  BuildingIcon,
  CalendarIcon,
  CardIcon,
  ChatIcon,
  ChevronRightIcon,
  HeadsetIcon,
  HelpIcon,
  ShieldIcon,
  SparklesIcon,
} from "./icons";

type ConciergeSidebarProps = {
  activeId: string;
  disabled?: boolean;
  onSelect: (id: string) => void;
  onLinkNavigate?: () => void;
};

const NAV_ITEMS = [
  {
    id: "new",
    label: "New Conversation",
    description: "Chat with Zoikorum AI.",
  },
  {
    id: "platform_overview",
    label: "Platform Overview",
    description: "What is Zoikorum?",
  },
  {
    id: "enterprise_discovery",
    label: "For Enterprises",
    description: "Hire and engage professionals.",
  },
  {
    id: "professional_onboarding",
    label: "For Professionals",
    description: "Get verified and work globally.",
  },
  {
    id: "pricing_public",
    label: "Pricing & Plans",
    description: "Find the right plan.",
  },
  {
    id: "security_privacy",
    label: "Security & Compliance",
    description: "Data, security and governance.",
  },
  {
    id: "support_handoff",
    label: "Help & Support",
    description: "Guides and resources.",
  },
  {
    id: "demo",
    label: "Book a Demo",
    description: "See Zoikorum in action.",
  },
] as const;

function NavIcon({ id }: { id: string }) {
  switch (id) {
    case "new":
      return <ChatIcon className="h-4 w-4" />;
    case "platform_overview":
      return <SparklesIcon className="h-4 w-4" />;
    case "enterprise_discovery":
      return <BuildingIcon className="h-4 w-4" />;
    case "professional_onboarding":
      return <BriefcaseIcon className="h-4 w-4" />;
    case "pricing_public":
      return <CardIcon className="h-4 w-4" />;
    case "security_privacy":
      return <ShieldIcon className="h-4 w-4" />;
    case "support_handoff":
      return <HelpIcon className="h-4 w-4" />;
    case "demo":
      return <CalendarIcon className="h-4 w-4" />;
    default:
      return <SparklesIcon className="h-4 w-4" />;
  }
}

export default function ConciergeSidebar({
  activeId,
  disabled = false,
  onSelect,
  onLinkNavigate,
}: ConciergeSidebarProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <nav
        aria-label="Assistant navigation"
        className="no-scrollbar flex-1 overflow-y-auto px-3 py-4"
      >
        <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          Navigation
        </p>
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  disabled={disabled}
                  aria-current={active ? "page" : undefined}
                  aria-label={
                    item.id === "new"
                      ? "Start a new conversation"
                      : undefined
                  }
                  onClick={() => onSelect(item.id)}
                  className={`group flex min-h-[54px] w-full items-center gap-2.5 rounded-2xl border px-2.5 py-2 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 ${
                    active
                      ? "border-[#008F91]/25 bg-[#EAF6FA] shadow-[0_6px_16px_rgba(0,143,145,0.10)]"
                      : "border-transparent hover:border-[#DCE9EE] hover:bg-[#F5F8FA]"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      active
                        ? "bg-[linear-gradient(135deg,#075B59,#008F91)] text-white shadow-sm"
                        : "bg-[#EAF6FA] text-[#075B59] group-hover:bg-[#D7EEF5]"
                    }`}
                  >
                    <NavIcon id={item.id} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block truncate text-xs font-semibold leading-4 ${
                        active ? "text-[#075B59]" : "text-[#102B50]"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="mt-0.5 block truncate text-[10px] leading-4 text-slate-500">
                      {item.description}
                    </span>
                  </span>
                  <ChevronRightIcon
                    className={`h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                      active ? "text-[#008F91]" : "text-slate-300"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-[#DCE9EE] p-3">
        <div className="relative overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#075B59_0%,#0A6C78_55%,#102B50_100%)] p-3.5 text-white shadow-[0_10px_24px_rgba(7,91,89,0.20)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/10 blur-xl"
          />
          <div className="relative flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
              <HeadsetIcon className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11px] font-semibold">Human Support</p>
              <p className="text-[10px] text-white/70">Talk to our team</p>
            </div>
          </div>
          <p className="relative mt-2 text-[10px] leading-4 text-white/75">
            Need guidance for your organization? Our specialists can help.
          </p>
          <Link
            href="/contact-sales"
            onClick={onLinkNavigate}
            className="relative mt-2.5 flex min-h-9 items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[11px] font-semibold text-[#075B59] shadow-sm transition-colors hover:bg-[#EAF6FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#075B59]"
          >
            Contact Sales
            <ChevronRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
