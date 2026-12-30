"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp, Plus, X } from "lucide-react";

interface ProfessionalProfile {
  readonly id: string;
  readonly initials: string;
  readonly name: string;
  readonly specialty: string;
  readonly profileHref: string;
  readonly profileType: string;
  readonly firmAffiliation: string;
  readonly serviceCategory: string;
  readonly specialties: string;
  readonly yearsOfExperience: string;
  readonly qualifications: string;
  readonly deliveryMode: string;
  readonly officeLocation: string;
  readonly serviceMarket: string;
  readonly workingLanguages: string;
  readonly identityCheck: string;
  readonly credentialCheck: string;
  readonly credentialCheckMuted?: boolean;
  readonly feeBasis: string;
  readonly feeNote?: string;
}

interface ComparisonGroup {
  readonly label: string;
  readonly rows: readonly {
    readonly key: keyof Pick<
      ProfessionalProfile,
      | "profileType"
      | "firmAffiliation"
      | "serviceCategory"
      | "specialties"
      | "yearsOfExperience"
      | "qualifications"
      | "deliveryMode"
      | "officeLocation"
      | "serviceMarket"
      | "workingLanguages"
      | "identityCheck"
      | "credentialCheck"
      | "feeBasis"
    >;
    readonly label: string;
    readonly href: string;
    readonly hasScopeWarning?: boolean;
  }[];
}

const INITIAL_PROFESSIONALS: readonly ProfessionalProfile[] = [
  {
    id: "pro-a",
    initials: "EA",
    name: "Example Professional A",
    specialty: "Technology & AI",
    profileHref: "/professionals/example-a",
    profileType: "Individual",
    firmAffiliation: "Not provided",
    serviceCategory: "Technology & AI",
    specialties: "API integration, migration planning",
    yearsOfExperience: "8 years in this specialty",
    qualifications: "Declared on profile",
    deliveryMode: "Remote",
    officeLocation: "Not provided",
    serviceMarket: "Not provided",
    workingLanguages: "English",
    identityCheck: "In review",
    credentialCheck: "Not evaluated",
    feeBasis: "Hourly, amount not provided",
    feeNote: "Different scope. Review the profiles.",
  },
  {
    id: "pro-b",
    initials: "EB",
    name: "Example Professional B",
    specialty: "Technology & AI",
    profileHref: "/professionals/example-b",
    profileType: "Individual",
    firmAffiliation: "Not provided",
    serviceCategory: "Technology & AI",
    specialties: "Application architecture, engineering review",
    yearsOfExperience: "Not provided",
    qualifications: "Not provided",
    deliveryMode: "Remote, on-site",
    officeLocation: "Not provided",
    serviceMarket: "Not provided",
    workingLanguages: "English",
    identityCheck: "Not evaluated",
    credentialCheck: "Source unavailable",
    credentialCheckMuted: true,
    feeBasis: "Fixed scope, amount not provided",
  },
] as const;

const EXTRA_PROFESSIONAL: ProfessionalProfile = {
  id: "pro-c",
  initials: "EC",
  name: "Example Professional C",
  specialty: "Technology & AI",
  profileHref: "/professionals/example-c",
  profileType: "Individual",
  firmAffiliation: "Not provided",
  serviceCategory: "Technology & AI",
  specialties: "Cloud security, architecture audits",
  yearsOfExperience: "10 years in this specialty",
  qualifications: "Current",
  deliveryMode: "Remote, on-site",
  officeLocation: "London",
  serviceMarket: "UK & EU",
  workingLanguages: "English",
  identityCheck: "Current",
  credentialCheck: "Current",
  feeBasis: "Day rate, amount not provided",
};

const COMPARISON_GROUPS: readonly ComparisonGroup[] = [
  {
    label: "Who they are",
    rows: [
      { key: "profileType", label: "Profile type", href: "/verification" },
      {
        key: "firmAffiliation",
        label: "Firm affiliation",
        href: "/firms",
      },
    ],
  },
  {
    label: "Expertise",
    rows: [
      {
        key: "serviceCategory",
        label: "Service category",
        href: "/services",
      },
      {
        key: "specialties",
        label: "Specialties",
        href: "/services",
      },
    ],
  },
  {
    label: "Experience",
    rows: [
      {
        key: "yearsOfExperience",
        label: "Years of experience",
        href: "/verification",
      },
      {
        key: "qualifications",
        label: "Qualifications",
        href: "/verification",
      },
    ],
  },
  {
    label: "Delivery",
    rows: [
      { key: "deliveryMode", label: "Delivery mode", href: "/services" },
      {
        key: "officeLocation",
        label: "Office location",
        href: "/firms",
      },
      {
        key: "serviceMarket",
        label: "Service market",
        href: "/services",
      },
      {
        key: "workingLanguages",
        label: "Working languages",
        href: "/professionals",
      },
    ],
  },
  {
    label: "Checks",
    rows: [
      {
        key: "identityCheck",
        label: "Identity check",
        href: "/verification",
      },
      {
        key: "credentialCheck",
        label: "Credential check",
        href: "/verification",
      },
    ],
  },
  {
    label: "Commercial",
    rows: [
      {
        key: "feeBasis",
        label: "Fee basis",
        href: "/professional-disclaimer",
        hasScopeWarning: true,
      },
    ],
  },
] as const;

const HOW_TO_COMPARE_STEPS = [
  {
    title: "Define the outcome",
    description: "Be clear about what you need before you compare anyone.",
  },
  {
    title: "Check the evidence",
    description:
      "Separate what people say about themselves from what has been checked.",
  },
  {
    title: "Ask questions",
    description:
      "Confirm delivery expectations and the basis for fees directly.",
  },
  {
    title: "Consider your constraints",
    description:
      "Jurisdiction, procurement rules and scope may rule someone in or out.",
  },
  {
    title: "Follow up on gaps",
    description:
      "Open the profile or ask. A missing detail isn't a sign of poor quality.",
  },
] as const;

const MISSING_DETAIL_ITEMS = [
  {
    title: "Not provided",
    description:
      "The professional hasn't published this. It doesn't mean zero.",
  },
  {
    title: "Unavailable",
    description: "The information exists but can't be loaded right now.",
  },
  {
    title: "Not applicable",
    description: "This detail doesn't apply to this person.",
  },
  {
    title: "Different scope",
    description:
      "The values measure different things, so they can't be compared directly.",
  },
] as const;

const CHECK_STATUS_ITEMS = [
  {
    title: "Not evaluated",
    description: "No check has been carried out.",
  },
  {
    title: "In review",
    description: "A check is under way. There is no promised finish time.",
  },
  {
    title: "Current",
    description:
      "A specific check, with its scope and date. Never a general badge.",
  },
  {
    title: "Attention required or expired",
    description: "The check needs another look. It doesn't imply misconduct.",
  },
  {
    title: "Revoked",
    description: "An earlier positive result no longer applies.",
  },
  {
    title: "Source unavailable",
    description:
      "The details can't be retrieved, so nothing positive is shown.",
  },
] as const;

const NEXT_ACTIONS = [
  {
    title: "Ask for proposals",
    description:
      "You review the recipients and scope there before anything is sent.",
    cta: "Request Proposals",
    href: "/proposals/new",
  },
  {
    title: "Describe what you need instead",
    description:
      "Useful if nobody you've compared fits. Your selection isn't passed along.",
    cta: "Post a Requirement",
    href: "/requirements/new",
  },
  {
    title: "Look for more people",
    description: "Return to the directory and add others to compare.",
    cta: "Browse Professionals",
    href: "/professionals",
  },
  {
    title: "Compare organizations",
    description:
      "This page compares individuals only. Firms have their own directory.",
    cta: "Browse Firms",
    href: "/firms",
  },
  {
    title: "Rethink where to look",
    description: "Choose between a person, a firm or a service.",
    cta: "Find Expertise",
    href: "/services",
  },
] as const;

const RELATED_PAGES = [
  { label: "Professional Verification", href: "/verification" },
  { label: "Professional Disclaimer", href: "/professional-disclaimer" },
  { label: "Payment Protection", href: "/payment-protection" },
  { label: "Buyer Guides", href: "/guides/buyers" },
  { label: "Privacy", href: "/privacy" },
  { label: "Customer Support", href: "/support" },
] as const;

const COMPARE_FAQS = [
  {
    question: "Does ZoikoRum recommend a professional?",
    answer:
      "No. The comparison helps organize available information. It does not guarantee suitability or outcomes.",
  },
  {
    question: "What does a check mean?",
    answer:
      "Each check covers a defined scope and point in time; it is not a general endorsement or guarantee of future work.",
  },
  {
    question: "Can I request proposals?",
    answer:
      "Yes. You can open the proposal flow and review recipients and scope before anything is sent.",
  },
  {
    question: "Can I compare firms?",
    answer:
      "This view is scoped to individual professionals; firms have their own directory and comparison flow.",
  },
  {
    question: "Why only three people?",
    answer:
      "Limiting side-by-side comparison to three profiles keeps criteria, missing-data states, and check scopes legible.",
  },
  {
    question: "Is my comparison saved?",
    answer:
      "No. Your side-by-side selection is for the current session and is not saved as a shortlist or engagement record.",
  },
] as const;

export default function CompareProfessionalsSuite() {
  const [selected, setSelected] = useState<readonly ProfessionalProfile[]>(
    INITIAL_PROFESSIONALS,
  );
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleRemove = (id: string) => {
    setSelected((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearAll = () => {
    setSelected([]);
  };

  const handleAddThird = () => {
    setSelected((prev) => {
      if (
        prev.length >= 3 ||
        prev.some((p) => p.id === EXTRA_PROFESSIONAL.id)
      ) {
        return prev;
      }
      return [...prev, EXTRA_PROFESSIONAL];
    });
  };

  const visibleGroups = useMemo(() => {
    if (!differencesOnly || selected.length < 2) {
      return COMPARISON_GROUPS;
    }

    return COMPARISON_GROUPS.map((group) => ({
      ...group,
      rows: group.rows.filter((row) => {
        const distinctValues = new Set(
          selected.map((person) => String(person[row.key])),
        );
        return distinctValues.size > 1;
      }),
    })).filter((group) => group.rows.length > 0);
  }, [differencesOnly, selected]);

  const totalCriteriaCount = useMemo(
    () => COMPARISON_GROUPS.reduce((acc, g) => acc + g.rows.length, 0),
    [],
  );

  return (
    <>
      {/* 1. Selection & Side-by-Side Comparison Matrix */}
      <section
        id="comparison-matrix"
        className="w-full bg-[#F5F5F2] py-14 sm:py-16 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#102029]">
                Your selection
              </h2>
              <p className="text-xs text-[#52605D] mt-0.5">
                {selected.length} of 3 selected
              </p>
            </div>
            <button
              type="button"
              onClick={handleClearAll}
              className="rounded-full border border-black/15 bg-white hover:bg-[#EFEFE9] px-4 py-1.5 text-xs font-medium text-[#102029] transition-colors cursor-pointer"
            >
              Clear all
            </button>
          </div>

          {/* Selection Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {selected.map((person) => (
              <div
                key={person.id}
                className="rounded-2xl bg-white border border-black/10 p-5 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-[#DCEBE6] text-[#0E5A44] text-xs font-bold flex items-center justify-center shrink-0">
                  {person.initials}
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                  <h3 className="text-sm font-bold text-[#102029] leading-snug">
                    {person.name}
                  </h3>
                  <p className="text-xs text-[#52605D]">{person.specialty}</p>
                  <span className="inline-block w-fit rounded-md border border-black/10 bg-[#F7F8F7] px-2 py-0.5 text-[10px] font-medium text-[#4A5653]">
                    Synthetic example
                  </span>
                  <div className="pt-3 flex items-center justify-between gap-3">
                    <Link
                      href={person.profileHref}
                      className="text-xs font-semibold text-[#0E5A44] underline underline-offset-2 hover:text-[#094333]"
                    >
                      View profile
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleRemove(person.id)}
                      className="rounded-full border border-black/15 bg-white hover:bg-[#F5F5F2] px-3.5 py-1 text-xs font-medium text-[#102029] transition-colors cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {selected.length < 3 && (
              <button
                type="button"
                onClick={handleAddThird}
                className="min-h-[148px] rounded-2xl border border-dashed border-[#0E5A44]/35 bg-[#EEF3F0] hover:bg-[#E4ECE7] flex items-center justify-center gap-2 text-xs font-semibold text-[#0E5A44] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add another professional</span>
              </button>
            )}
          </div>

          {/* Filter Bar */}
          <div className="pt-2 flex items-center justify-between gap-4">
            <span className="text-xs text-[#52605D]">
              {totalCriteriaCount} criteria
            </span>
            <label className="inline-flex items-center gap-2.5 text-xs font-medium text-[#102029] cursor-pointer select-none">
              <button
                type="button"
                role="switch"
                aria-checked={differencesOnly}
                onClick={() => setDifferencesOnly((prev) => !prev)}
                className={`relative w-9 h-5 rounded-full transition-colors cursor-pointer ${
                  differencesOnly ? "bg-[#0E5A44]" : "bg-[#5B6864]"
                }`}
              >
                <span
                  className={`block w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                    differencesOnly ? "translate-x-4.5" : "translate-x-1"
                  }`}
                />
              </button>
              <span>Show differences only</span>
            </label>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-black/10">
                  <th className="w-[24%] p-4 font-semibold text-[#52605D] align-top">
                    Criteria
                  </th>
                  {selected.map((person) => (
                    <th
                      key={person.id}
                      className="p-4 border-l border-black/10 align-top"
                    >
                      <div className="font-bold text-[#102029]">
                        {person.name}
                      </div>
                      <Link
                        href={person.profileHref}
                        className="mt-1 inline-block text-xs font-medium text-[#0E5A44] underline underline-offset-2"
                      >
                        View profile
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleGroups.map((group) => (
                  <React.Fragment key={group.label}>
                    <tr className="bg-[#DCEBE6] border-b border-black/10">
                      <td
                        colSpan={Math.max(selected.length + 1, 2)}
                        className="px-4 py-2.5 text-xs font-bold text-[#0E5A44]"
                      >
                        {group.label}
                      </td>
                    </tr>
                    {group.rows.map((row) => (
                      <tr
                        key={row.key}
                        className="border-b border-black/10 last:border-b-0 align-top"
                      >
                        <td className="p-4">
                          <Link
                            href={row.href}
                            className="font-semibold text-[#102029] underline underline-offset-2 hover:text-[#0E5A44]"
                          >
                            {row.label}
                          </Link>
                          {row.hasScopeWarning && (
                            <p className="mt-1.5 text-[11px] font-medium text-[#8A5A00] leading-snug">
                              Different scope. Review the profiles.
                            </p>
                          )}
                        </td>
                        {selected.map((person, idx) => {
                          const value = String(person[row.key]);
                          const isMuted =
                            value === "Not provided" ||
                            value === "Not evaluated" ||
                            (row.key === "credentialCheck" &&
                              person.credentialCheckMuted &&
                              idx === 1);
                          return (
                            <td
                              key={`${person.id}-${row.key}`}
                              className={`p-4 border-l border-black/10 ${
                                isMuted ? "text-[#7D8784]" : "text-[#102029]"
                              }`}
                            >
                              {value}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 2. How to Compare Well */}
      <section
        id="how-to-compare"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/4.2] rounded-3xl overflow-hidden bg-[#1D2221]">
              <Image
                src="/images/cmp/1.png"
                alt="Buyers reviewing comparison notes and laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
              How to compare well
            </h2>

            <ol className="relative flex flex-col gap-6">
              {HOW_TO_COMPARE_STEPS.map((step, i) => (
                <li
                  key={step.title}
                  className="relative flex items-start gap-5"
                >
                  {i < HOW_TO_COMPARE_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-3.5 top-8 bottom-[-24px] w-px bg-black/15"
                    />
                  )}
                  <span className="w-7 h-7 rounded-full bg-[#0E6A58] shrink-0 mt-0.5 relative z-10" />
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm sm:text-base font-bold text-[#102029]">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52605D]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 3. When a Detail Is Missing */}
      <section
        id="when-detail-missing"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029] leading-[1.12]">
              When a detail
              <br />
              is missing
            </h2>
            <p className="text-sm text-[#52605D] leading-relaxed max-w-xs">
              Gaps are labeled, never guessed or scored.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {MISSING_DETAIL_ITEMS.map((item) => (
              <div
                key={item.title}
                className="border-t border-[#4E9B8C] pt-4 flex flex-col gap-1.5"
              >
                <h3 className="text-sm sm:text-base font-bold text-[#102029]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. What a Check's Status Tells You */}
      <section
        id="check-status-meaning"
        className="w-full bg-[#091514] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2.5 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              What a check&apos;s status tells you
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              Each check covers one thing about one person. A firm&apos;s checks
              never count toward an individual.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {CHECK_STATUS_ITEMS.map((item) => (
              <div
                key={item.title}
                className="border-t border-white/15 pt-4 flex flex-col gap-1.5"
              >
                <h3 className="text-sm sm:text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div>
            <Link
              href="/verification"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Professional Verification
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Decide What to Do Next */}
      <section
        id="decide-next-steps"
        className="w-full bg-[#F5F5F2] py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029] leading-[1.12]">
              Decide what
              <br />
              to do next
            </h2>
            <p className="text-sm text-[#52605D] leading-relaxed max-w-xs">
              Comparing doesn&apos;t contact anyone or create a request. Each
              next step is yours to start.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10">
            {NEXT_ACTIONS.map((action) => (
              <div
                key={action.title}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm sm:text-base font-bold text-[#102029]">
                    {action.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#52605D]">
                    {action.description}
                  </p>
                </div>
                <Link
                  href={action.href}
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white hover:bg-[#EFEFE9] px-4 py-2 text-xs font-semibold text-[#102029] transition-colors shrink-0 w-fit"
                >
                  <span>{action.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Common Questions & Related Pages */}
      <section
        id="compare-questions"
        className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col gap-6">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
              Common questions
            </h2>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-xs font-bold text-[#102029]">
                Related pages
              </h3>
              <ul className="flex flex-col gap-2">
                {RELATED_PAGES.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E6A58] hover:underline"
                    >
                      <span>{page.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10">
            {COMPARE_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : iFix(idx))}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#102029]">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#52605D] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#52605D] shrink-0" />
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

      {/* 7. Closing Callout Banner */}
      <section
        id="compare-closing-banner"
        className="w-full bg-white pb-16 sm:pb-20 px-4 md:px-8 lg:px-12 antialiased text-white"
      >
        <div className="max-w-7xl mx-auto overflow-hidden rounded-3xl bg-[#0B6E69] grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 p-8 sm:p-12 flex flex-col justify-center gap-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Nobody quite right?
            </h2>
            <p className="text-sm text-white/85 max-w-lg">
              Try a different place to look, or describe the work you need done.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/services"
                className="rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#102029] hover:bg-[#F5F5F2] transition-colors"
              >
                Find Expertise
              </Link>
              <Link
                href="/requirements/new"
                className="rounded-full border border-white/40 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Post a Requirement
              </Link>
            </div>
          </div>
          <div className="lg:col-span-4 relative min-h-60">
            <Image
              src="/images/cmp/2.png"
              alt="Colleagues reviewing specifications together"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function iFix(idx: number) {
  return idx;
}
