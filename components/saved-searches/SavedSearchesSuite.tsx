"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Search,
  X,
} from "lucide-react";

interface SearchCriterion {
  readonly label: string;
  readonly retired?: boolean;
}

interface SavedSearchItem {
  readonly id: string;
  readonly name: string;
  readonly source: string;
  readonly updatedAt: string;
  readonly alertsStatus: string;
  readonly criteria: readonly SearchCriterion[];
  readonly retiredWarning?: string;
  readonly actionType: "run" | "review";
}

interface PersonaGuide {
  readonly id: string;
  readonly label: string;
  readonly heading: string;
  readonly steps: readonly string[];
  readonly footerNote: string;
}

interface PolicyRow {
  readonly audience: string;
  readonly scope: string;
}

interface NextRouteItem {
  readonly prompt: string;
  readonly cta: string;
  readonly href: string;
}

interface SavedSearchFaq {
  readonly question: string;
  readonly answer: string;
}

const INITIAL_SEARCHES: readonly SavedSearchItem[] = [
  {
    id: "advisory-research",
    name: "Advisory research",
    source: "Browse Firms",
    updatedAt: "Dec 22, 2026",
    alertsStatus: "Alerts off",
    criteria: [
      { label: "Category: Consulting" },
      { label: "Delivery: Remote" },
      { label: "Sort: Name A-Z" },
    ],
    actionType: "run",
  },
  {
    id: "regional-services",
    name: "Regional services",
    source: "Browse Firms",
    updatedAt: "Dec 15, 2026",
    alertsStatus: "Alerts off",
    criteria: [
      { label: "Search: regional" },
      { label: "Category: Technology" },
      { label: "Delivery: On-site" },
      { label: "Sort: Name A-Z" },
    ],
    actionType: "run",
  },
  {
    id: "earlier-market-scan",
    name: "Earlier market scan",
    source: "Browse Firms",
    updatedAt: "Dec 3, 2026",
    alertsStatus: "Alerts off",
    criteria: [
      {
        label: "Category: Retired category (no longer available)",
        retired: true,
      },
      { label: "Delivery: Remote" },
      { label: "Sort: Name A-Z" },
    ],
    retiredWarning:
      "Some saved filters are no longer available. Review your criteria before running this search.",
    actionType: "review",
  },
  {
    id: "technology-firms-review",
    name: "Technology firms in review",
    source: "Browse Firms",
    updatedAt: "Nov 28, 2026",
    alertsStatus: "Alerts off",
    criteria: [
      { label: "Category: Technology" },
      { label: "Check: In review" },
      { label: "Sort: Name A-Z" },
    ],
    actionType: "run",
  },
] as const;

const WHAT_IT_KEEPS = [
  "Your search words",
  "The filters you applied",
  "Your sort order",
  "The name you give it",
  "Where the search came from",
] as const;

const WHAT_IT_DOESNT_KEEP = [
  "Firms, profiles or result counts",
  "A shortlist of providers",
  "A requirement or draft",
  "Permission to contact you",
  "Any promise that a firm is available or eligible",
] as const;

const SAVE_STEPS = [
  "Apply the filters you want. Choices you haven't applied are not included.",
  "Select Save search. If you're not signed in, you'll be asked to sign in first.",
  "Check the criteria, give it a name and confirm.",
] as const;

const SAVE_PREVIEW_TAGS = [
  "Browse Firms",
  "Category: Consulting",
  "Delivery: Remote",
  "Sort: Name A-Z",
] as const;

const RUN_BEHAVIOR_STEPS = [
  {
    title: "Your access is checked",
    description:
      "You need current permission to use the search and its source.",
  },
  {
    title: "Your filters are checked",
    description:
      "Retired filters stop the run. Your search is never widened without you knowing.",
  },
  {
    title: "Current results open",
    description:
      "You see what matches now. A firm that appeared before may be missing or have a different check status.",
  },
  {
    title: "Your saved search stays as it was",
    description:
      "Running it doesn't change it, turn on alerts, contact anyone or post a requirement.",
  },
] as const;

const PRIVACY_POLICY_ROWS: readonly PolicyRow[] = [
  {
    audience: "You",
    scope: "Your own saved searches. Private by default",
  },
  {
    audience: "Colleagues",
    scope: "Nothing, unless an approved sharing policy allows it",
  },
  {
    audience: "Organization administrators",
    scope: "Only what policy explicitly grants",
  },
  {
    audience: "Support",
    scope: "The least needed to help, without your search terms by default",
  },
  {
    audience: "Guests and the public",
    scope: "Nothing. Private searches are not indexed",
  },
] as const;

const PERSONA_GUIDES: readonly PersonaGuide[] = [
  {
    id: "returning-buyer",
    label: "Returning buyer",
    heading: "Returning buyer",
    steps: [
      "Open Saved Searches",
      "Check the criteria",
      "Select Run search",
      "Review current results",
    ],
    footerNote: "You don't have to rebuild your filters.",
  },
  {
    id: "research-buyer",
    label: "Research buyer",
    heading: "Research buyer",
    steps: [
      "Compare saved filter sets across markets",
      "Inspect retired or changed filter labels",
      "Run each search to compare current counts",
      "Export notes without saving result snapshots",
    ],
    footerNote: "Criteria stay consistent across comparative runs.",
  },
  {
    id: "first-time-visitor",
    label: "First-time visitor",
    heading: "First-time visitor",
    steps: [
      "Start from Browse Firms and apply filters",
      "Sign in when prompted to save criteria",
      "Name the search and confirm alerts are off",
      "Return later to run matching results",
    ],
    footerNote: "Synthetic examples can be tested before signing in.",
  },
  {
    id: "organization-member",
    label: "Organization member",
    heading: "Organization member",
    steps: [
      "Confirm tenant access and sharing policy",
      "Check whether filters remain within scope",
      "Run saved searches under current permissions",
      "Review criteria if an admin updates categories",
    ],
    footerNote: "Access is re-checked on every run.",
  },
] as const;

const NEXT_ROUTES: readonly NextRouteItem[] = [
  {
    prompt: "Start a new firm search",
    cta: "Browse Firms",
    href: "/firms",
  },
  {
    prompt: "Find an individual",
    cta: "Browse Professionals",
    href: "/professionals",
  },
  {
    prompt: "Find a type of work",
    cta: "Browse Services",
    href: "/services",
  },
  {
    prompt: "Describe an unmet need",
    cta: "Post a Requirement",
    href: "/requirements/new",
  },
  {
    prompt: "Check a credential",
    cta: "Professional Verification",
    href: "/verification",
  },
  {
    prompt: "Understand the platform",
    cta: "Platform Overview",
    href: "/overview",
  },
  {
    prompt: "Get help",
    cta: "Customer Support",
    href: "/support",
  },
] as const;

const COMMON_QUESTIONS: readonly SavedSearchFaq[] = [
  {
    question: "Does a saved search keep the results?",
    answer:
      "No. It keeps your criteria. Each time you run it, you see current matching results.",
  },
  {
    question: "Are alerts turned on when I save?",
    answer:
      "No. Saved searches start with alerts off unless you explicitly configure a permitted notification rule.",
  },
  {
    question: "Why does a search need review?",
    answer:
      "A search needs review when a previously saved filter or category is retired or no longer available, preventing silent widening.",
  },
  {
    question: "What if I save the same search twice?",
    answer:
      "Each saved search is stored as its own named entry with its own criteria so you can keep distinct labels or clean up duplicates.",
  },
  {
    question: "What does deleting do?",
    answer:
      "Deleting removes the saved criteria entry from your list. It does not delete firms, past engagements, or audit records.",
  },
  {
    question: "What if a search returns nothing?",
    answer:
      "An empty run reflects current matching inventory under your active permissions and filters; it does not modify your saved criteria.",
  },
  {
    question: "What if the same search is edited in two places?",
    answer:
      "The latest confirmed criteria save takes effect for subsequent runs; concurrent edits should be reviewed before running.",
  },
] as const;

export default function SavedSearchesSuite() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const [saveName, setSaveName] = useState("Advisory research");
  const [saveConfirmed, setSaveConfirmed] = useState(false);

  const [selectedPersonaId, setSelectedPersonaId] =
    useState<string>("returning-buyer");

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const filteredSearches = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const list = INITIAL_SEARCHES.filter((item) => {
      const matchesName =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        item.criteria.some((c) => c.label.toLowerCase().includes(normalized));

      const matchesType =
        typeFilter === "all" ||
        (typeFilter === "review" && item.actionType === "review") ||
        (typeFilter === "ready" && item.actionType === "run");

      return matchesName && matchesType;
    });

    if (sortBy === "name") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [query, typeFilter, sortBy]);

  const activePersona =
    PERSONA_GUIDES.find((persona) => persona.id === selectedPersonaId) ??
    PERSONA_GUIDES[0];

  const handleClearFilters = () => {
    setQuery("");
    setTypeFilter("all");
    setSortBy("recent");
    setActionNotice(null);
  };

  const handleFaqToggle = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      {/* 1. Saved Searches Directory & Filter Section */}
      <section
        id="saved-searches-directory"
        className="w-full bg-[#F5F5F2] py-14 px-4 md:px-8 lg:px-12 antialiased text-[#0E1A18]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          {/* Sign-in Notice Banner */}
          <div className="w-full rounded-2xl bg-[#E3EFEA] border border-[#0E5A44]/15 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#102421]">
              <span className="font-bold">
                Sign in to see your own saved searches.
              </span>{" "}
              The searches below are synthetic examples you can try out.
            </p>
            <Link
              href="/sign-in"
              className="inline-flex items-center justify-center rounded-full bg-[#0E1C1A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#172D2A] transition-colors shrink-0"
            >
              Sign In
            </Link>
          </div>

          {/* Section Heading & Controls */}
          <div className="flex flex-col gap-5">
            <div className="flex items-baseline gap-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1A18]">
                Your searches
              </h2>
              <span className="text-xs text-[#5E6B68]">
                {filteredSearches.length} examples
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              <div className="md:col-span-6 flex flex-col gap-1.5">
                <label
                  htmlFor="saved-search-filter"
                  className="text-xs font-semibold text-[#102421]"
                >
                  Search by name
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#6B7673] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="saved-search-filter"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-black/15 text-sm text-[#0E1A18] focus:outline-none focus:border-[#0E5A44]"
                  />
                </div>
              </div>

              <div className="md:col-span-2 flex flex-col gap-1.5">
                <label
                  htmlFor="saved-search-type"
                  className="text-xs font-semibold text-[#102421]"
                >
                  Type
                </label>
                <select
                  id="saved-search-type"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-white border border-black/15 text-xs sm:text-sm text-[#0E1A18] focus:outline-none focus:border-[#0E5A44]"
                >
                  <option value="all">All types</option>
                  <option value="ready">Ready to run</option>
                  <option value="review">Needs review</option>
                </select>
              </div>

              <div className="md:col-span-2 flex flex-col gap-1.5">
                <label
                  htmlFor="saved-search-sort"
                  className="text-xs font-semibold text-[#102421]"
                >
                  Sort by
                </label>
                <select
                  id="saved-search-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-white border border-black/15 text-xs sm:text-sm text-[#0E1A18] focus:outline-none focus:border-[#0E5A44]"
                >
                  <option value="recent">Recently updated</option>
                  <option value="name">Name A-Z</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="w-full h-11 px-3 rounded-full bg-transparent hover:bg-white border border-black/15 text-xs font-semibold text-[#102421] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Clear filters
                </button>
              </div>
            </div>
          </div>

          {actionNotice && (
            <div
              role="status"
              className="rounded-xl bg-[#E3EFEA] border border-[#0E5A44]/25 px-4 py-3 text-xs sm:text-sm text-[#0E5A44] font-medium"
            >
              {actionNotice}
            </div>
          )}

          {/* Saved Search Cards */}
          <div className="flex flex-col gap-4">
            {filteredSearches.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-white border border-black/10 p-5 sm:p-6 flex flex-col gap-4"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-base sm:text-lg font-bold text-[#0E1A18]">
                        {item.name}
                      </h3>
                      <span className="rounded-md bg-[#F4F5F4] border border-black/10 px-2 py-0.5 text-[11px] font-medium text-[#4A5653]">
                        Synthetic example
                      </span>
                    </div>

                    <p className="text-xs text-[#5E6B68]">
                      {item.source} · Updated {item.updatedAt} ·{" "}
                      {item.alertsStatus}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      {item.criteria.map((tag) => (
                        <span
                          key={tag.label}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-medium border ${
                            tag.retired
                              ? "bg-[#FCF3DF] border-[#D9B66A] text-[#5B4311]"
                              : "bg-[#F6F7F6] border-black/10 text-[#34403D]"
                          }`}
                        >
                          {tag.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setActionNotice(
                          `Opened actions for "${item.name}" (synthetic preview).`,
                        )
                      }
                      className="rounded-full border border-black/15 bg-white hover:bg-[#F6F7F6] px-4 py-2 text-xs font-semibold text-[#102421] transition-colors cursor-pointer"
                    >
                      More actions
                    </button>

                    {item.actionType === "review" ? (
                      <button
                        type="button"
                        onClick={() =>
                          setActionNotice(
                            `Reviewing retired filter criteria for "${item.name}".`,
                          )
                        }
                        className="rounded-full bg-[#0E1C1A] hover:bg-[#172D2A] px-5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                      >
                        Review criteria
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setActionNotice(
                            `Running current match check for "${item.name}" with alerts off.`,
                          )
                        }
                        className="rounded-full bg-[#0B6E69] hover:bg-[#095B57] px-5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                      >
                        Run search
                      </button>
                    )}
                  </div>
                </div>

                {item.retiredWarning && (
                  <div className="rounded-xl bg-[#FCF4E3] border border-[#E5CE9A] px-4 py-3 text-xs text-[#4A3B1B]">
                    {item.retiredWarning}
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Pagination Bar */}
          <div className="pt-2 flex items-center justify-center gap-3 text-xs">
            <button
              type="button"
              disabled
              className="rounded-full border border-black/10 bg-white px-4 py-1.5 text-[#9BA5A2] cursor-not-allowed"
            >
              Previous
            </button>
            <span className="font-semibold text-[#0E1A18]">Page 1</span>
            <button
              type="button"
              disabled
              className="rounded-full border border-black/10 bg-white px-4 py-1.5 text-[#9BA5A2] cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {/* 2. Criteria vs. Results Boundary Section */}
      <section
        id="criteria-boundary"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#0E1A18]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0E1A18] leading-[1.12]">
              Saved searches keep criteria, not results
            </h2>
            <p className="text-sm sm:text-base text-[#52605D] leading-relaxed max-w-md">
              You see current matching results each time you run one.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-[#DCEBE6] p-7 sm:p-8 flex flex-col gap-5">
              <h3 className="text-lg font-bold text-[#0E1A18]">
                What it keeps
              </h3>
              <ul className="flex flex-col gap-3.5 text-sm text-[#182B27]">
                {WHAT_IT_KEEPS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#0E5A44] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-[#F4F3EE] p-7 sm:p-8 flex flex-col gap-5">
              <h3 className="text-lg font-bold text-[#0E1A18]">
                What it doesn&apos;t keep
              </h3>
              <ul className="flex flex-col gap-3.5 text-sm text-[#32403D]">
                {WHAT_IT_DOESNT_KEEP.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <X className="w-4 h-4 text-[#52605D] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Save a Search Walkthrough & Illustrative Form Section */}
      <section
        id="how-saving-works"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#0E1A18]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-7">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0E1A18] leading-[1.12]">
              Save a search
              <br />
              from Browse Firms
            </h2>

            <ol className="flex flex-col gap-5">
              {SAVE_STEPS.map((step) => (
                <li key={step} className="flex items-center gap-4">
                  <span className="w-7 h-7 rounded-full bg-[#DCEBE6] shrink-0" />
                  <span className="text-sm sm:text-base text-[#1E2E2B]">
                    {step}
                  </span>
                </li>
              ))}
            </ol>

            <div className="pt-1">
              <Link
                href="/firms"
                className="inline-flex items-center justify-center rounded-full bg-[#0B6E69] hover:bg-[#095B57] px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                Go to Browse Firms
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white border border-black/10 shadow-[0_12px_32px_#0000000D] p-7 sm:p-9 flex flex-col gap-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold text-[#0E1A18]">
                  Save search
                </h3>
                <span className="rounded-full border border-black/15 px-3 py-1 text-[11px] font-medium text-[#52605D]">
                  Illustrative example
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="save-search-name"
                  className="text-xs font-semibold text-[#102421]"
                >
                  Search name
                </label>
                <input
                  id="save-search-name"
                  type="text"
                  value={saveName}
                  onChange={(e) => {
                    setSaveName(e.target.value);
                    setSaveConfirmed(false);
                  }}
                  className="w-full h-11 px-4 rounded-xl border border-black/15 bg-white text-sm text-[#0E1A18] focus:outline-none focus:border-[#0E5A44]"
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-semibold text-[#102421]">
                  What will be saved
                </span>
                <div className="flex flex-wrap gap-2">
                  {SAVE_PREVIEW_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-[#F4F5F4] border border-black/10 px-3 py-1.5 text-xs text-[#2E3B38]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[#5E6B68] pb-3 border-b border-black/10">
                Alerts are off.
              </p>

              {saveConfirmed && (
                <p role="status" className="text-xs font-medium text-[#0B6E69]">
                  Saved criteria preview updated for &ldquo;{saveName}&rdquo;.
                </p>
              )}

              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSaveName("Advisory research");
                    setSaveConfirmed(false);
                  }}
                  className="rounded-full border border-black/15 bg-white hover:bg-[#F6F7F6] px-5 py-2.5 text-xs font-semibold text-[#102421] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => setSaveConfirmed(true)}
                  className="rounded-full bg-[#0B6E69] hover:bg-[#095B57] px-5 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  Save search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. What Happens When You Run a Search Section */}
      <section
        id="what-happens-on-run"
        className="w-full bg-[#102029] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.12] max-w-xl">
            What happens when
            <br />
            you run a search
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {RUN_BEHAVIOR_STEPS.map((step) => (
              <div
                key={step.title}
                className="border-t border-[#4ED4A4]/70 pt-5 flex flex-col gap-2.5"
              >
                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Privacy & Least-Privilege Access Section */}
      <section
        id="privacy-and-access"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#0E1A18]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0E1A18] leading-[1.12]">
                Private unless policy
                <br />
                says otherwise
              </h2>
              <p className="text-sm sm:text-base text-[#52605D] leading-relaxed max-w-xl">
                Search terms can reveal what you&apos;re planning, so access is
                checked every time.
              </p>
            </div>

            <div className="divide-y divide-black/10 border-t border-b border-black/10">
              {PRIVACY_POLICY_ROWS.map((row) => (
                <div
                  key={row.audience}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-4 text-xs sm:text-sm font-bold text-[#0E1A18]">
                    {row.audience}
                  </span>
                  <span className="sm:col-span-8 text-xs sm:text-sm text-[#4A5653]">
                    {row.scope}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[12/11] rounded-3xl overflow-hidden bg-[#11201E]">
              <Image
                src="/images/saved-searches/2.png"
                alt="Engineer reviewing access settings on a monitor"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Ways to Use Saved Searches Section */}
      <section
        id="ways-to-use"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#0E1A18]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1A18]">
              Ways to use Saved Searches
            </h2>
            <p className="text-sm sm:text-base text-[#52605D]">
              Choose the description closest to you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-3 self-start flex flex-col gap-1.5">
              {PERSONA_GUIDES.map((persona) => {
                const active = persona.id === activePersona.id;
                return (
                  <button
                    key={persona.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedPersonaId(persona.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-colors cursor-pointer ${
                      active
                        ? "bg-[#0E1C1A] text-white font-semibold"
                        : "bg-transparent text-[#34403D] hover:bg-[#F4F5F4]"
                    }`}
                  >
                    {persona.label}
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-4">
              <div className="relative w-full aspect-[9/8] rounded-3xl overflow-hidden bg-[#ECEBE6] border border-black/10">
                <Image
                  src="/images/saved-searches/3.png"
                  alt="Buyer working at a desk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <h3 className="text-xl sm:text-2xl font-bold text-[#0E1A18]">
                {activePersona.heading}
              </h3>

              <ul className="flex flex-col gap-3.5">
                {activePersona.steps.map((step) => (
                  <li
                    key={step}
                    className="flex items-center gap-3.5 text-sm text-[#1E2E2B]"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#DCEBE6] shrink-0" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-[#5E6B68] pt-1">
                {activePersona.footerNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Where to Go Next Section */}
      <section
        id="where-to-go-next"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#0E1A18]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1A18]">
              Where to go next
            </h2>
            <p className="text-sm text-[#52605D] leading-relaxed max-w-xs">
              Your saved criteria are not passed along when you open one of
              these.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-black/10 border-t border-b border-black/10">
            {NEXT_ROUTES.map((route) => (
              <Link
                key={route.cta}
                href={route.href}
                className="py-4 grid grid-cols-[1fr_1fr_auto] items-center gap-4 group hover:bg-black/[0.02] transition-colors"
              >
                <span className="text-xs sm:text-sm text-[#5E6B68]">
                  {route.prompt}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#0E1A18] group-hover:text-[#0B6E69] transition-colors">
                  {route.cta}
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Common Questions Accordion Section */}
      <section
        id="common-questions"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#0E1A18]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1A18]">
              Common questions
            </h2>
          </div>

          <div className="lg:col-span-7 divide-y divide-black/10 border-t border-b border-black/10">
            {COMMON_QUESTIONS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => handleFaqToggle(idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#0E1A18] group-hover:text-[#0B6E69] transition-colors">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#4A5653] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#4A5653] shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <p className="mt-3 pr-8 text-xs sm:text-sm text-[#52605D] leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
