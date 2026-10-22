"use client";

import { useState } from "react";
import { ArrowRight, Circle } from "lucide-react";

const dimensions = [
  {
    key: "Identity",
    badge: "Verified",
    tone: "verified",
    scope: "Scope: Individual · [market]",
    pub: "Public: Status + scope + currentness",
  },
  {
    key: "Credentials",
    badge: "Needs information",
    tone: "needs",
    scope: "Scope: [Credential type]",
    pub: "Public: No positive claim",
  },
  {
    key: "Eligibility",
    badge: "In progress",
    tone: "neutral",
    scope: "Scope: [Service] · [jurisdiction]",
    pub: "Public: No positive claim",
  },
  {
    key: "Professional standing",
    badge: "Not applicable",
    tone: "neutral",
    scope: "Scope: [Source, where supported]",
    pub: "Public: No positive claim",
  },
] as const;

const states = [
  "Not started",
  "In progress",
  "Submitted",
  "Under review",
  "Needs information",
  "Verified",
  "Unable to verify",
  "Expired / stale",
  "Not applicable",
  "Superseded",
] as const;

const actions = [
  {
    title: "Credentials · Needs information",
    body: "Provide the requested information.",
  },
  {
    title: "Eligibility · In progress",
    body: "Continue required steps.",
  },
] as const;

const history = [
  { title: "Credentials · Submitted", meta: "v2 · you · [date]" },
  { title: "Identity · Verified", meta: "Verification process · [date]" },
  { title: "Case opened", meta: "System · [date]" },
] as const;

const badgeTone = {
  verified: "border-[#BFD9D2] bg-[#DCEBE6] text-[#0B5E54]",
  needs: "border-[#F1C9C4] bg-[#FBE3E0] text-[#B4372D]",
  neutral: "border-[#DADCDD] bg-white text-[#3C434C]",
} as const;

const roles = ["Individual", "Firm"] as const;

export default function Workspace() {
  const [role, setRole] = useState<(typeof roles)[number]>("Individual");
  const [selected, setSelected] = useState<string>("Credentials");
  const [state, setState] = useState<string>("Needs information");

  return (
    <section className="w-full bg-[#F4F2EC]">
      <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="block h-px w-[14px] bg-[#0B5E54]" />
              <a
                href="#"
                className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0B5E54]"
              >
                Verification workspace · Signed in
              </a>
            </div>
            <h2 className="mt-5 text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] text-[#14181F] sm:text-[40px]">
              What do I need <span className="text-[#0B5E54]">to do next?</span>
            </h2>
          </div>
          <div>
            <p className="text-sm leading-[20px] text-[#5A616B]">
              Interactive demo with example data. Select a dimension, change its
              state, and try the evidence request.
            </p>
            <div className="mt-3 inline-flex rounded-[8px] border border-[#E2E0D8] bg-[#ECE9E1] p-[3px]">
              {roles.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`h-[30px] rounded-[6px] px-4 text-xs font-medium ${
                    role === r
                      ? "bg-white text-[#14181F] shadow-sm"
                      : "text-[#5A616B]"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Panel */}
        <div className="mt-10 overflow-hidden rounded-[20px] border border-[#E8E5DC] bg-white shadow-[0_30px_60px_-30px_rgba(20,24,31,0.25)]">
          {/* Summary bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEEBE3] bg-[#F8F6F1] px-5 py-3">
            <p className="text-sm text-[#14181F]">
              1 dimensions current · 1 need attention · {role} subject
            </p>
            <span className="rounded-[4px] border border-[#EBD7A0] bg-[#FBF0CF] px-2 py-1 font-mono text-xs uppercase tracking-[0.04em] text-[#9A6B12]">
              Descriptive summary — never a trust score
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[230px_minmax(0,1fr)]">
            {/* Sidebar */}
            <aside className="border-b border-[#EEEBE3] bg-[#FBFAF7] p-5 lg:border-b-0 lg:border-r">
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#6B727C]">
                Action required
              </p>
              <div className="mt-3 space-y-3">
                {actions.map((a) => (
                  <div
                    key={a.title}
                    className="rounded-[10px] bg-[#F5E7CC] px-3 py-3"
                  >
                    <p className="text-sm font-medium text-[#14181F]">
                      {a.title}
                    </p>
                    <p className="mt-1 text-xs text-[#5A616B]">{a.body}</p>
                  </div>
                ))}
              </div>

              <p className="mt-6 font-mono text-xs uppercase tracking-[0.1em] text-[#6B727C]">
                History
              </p>
              <ul className="mt-3 space-y-3">
                {history.map((h) => (
                  <li key={h.title} className="flex items-start gap-3">
                    <Circle
                      className="mt-[3px] h-[10px] w-[10px] shrink-0 text-[#0B5E54]"
                      strokeWidth={3}
                    />
                    <div>
                      <p className="text-xs text-[#14181F]">{h.title}</p>
                      <p className="mt-0.5 font-mono text-xs text-[#8A9098]">
                        {h.meta}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#14181F]"
              >
                Professional support
                <ArrowRight
                  className="h-[13px] w-[13px] text-[#0B5E54]"
                  strokeWidth={1.8}
                />
              </a>
            </aside>

            {/* Main */}
            <div className="p-5">
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#6B727C]">
                Dimensions
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {dimensions.map((d) => {
                  const active = selected === d.key;
                  return (
                    <button
                      key={d.key}
                      type="button"
                      onClick={() => setSelected(d.key)}
                      className={`rounded-[12px] bg-white px-4 py-4 text-left ${
                        active
                          ? "border-2 border-[#0B6B5E]"
                          : "border border-[#E2E0D8]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#14181F]">
                          {d.key}
                        </span>
                        <span
                          className={`inline-flex h-[20px] items-center whitespace-nowrap rounded-full border px-2 text-xs font-medium ${badgeTone[d.tone]}`}
                        >
                          {d.badge}
                        </span>
                      </div>
                      <p className="mt-3 text-xs text-[#5A616B]">{d.scope}</p>
                      <p className="mt-1.5 text-xs text-[#5A616B]">{d.pub}</p>
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 font-mono text-xs uppercase tracking-[0.1em] text-[#6B727C]">
                State of {selected}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {states.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setState(s)}
                    className={`h-[28px] rounded-[6px] border px-3 text-xs font-medium ${
                      state === s
                        ? "border-[#14181F] bg-[#14181F] text-white"
                        : "border-[#E2E0D8] bg-white text-[#14181F]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Detail */}
              <div className="mt-4 rounded-[12px] border border-[#E2E0D8] bg-white p-4">
                <dl className="space-y-3 font-mono text-xs uppercase tracking-[0.04em] text-[#6B727C]">
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[90px_minmax(0,1fr)] sm:gap-4">
                    <dt>Meaning</dt>
                    <dd className="text-[#14181F]">
                      Additional or corrected information is required.
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[90px_minmax(0,1fr)] sm:gap-4">
                    <dt>Public exposure</dt>
                    <dd className="text-[#14181F]">
                      No positive verification claim.
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[90px_minmax(0,1fr)] sm:gap-4">
                    <dt>Your next action</dt>
                    <dd className="text-[#14181F]">
                      Provide the requested information.
                    </dd>
                  </div>
                </dl>

                <div className="my-4 h-px w-full bg-[#EEEBE3]" />

                <dl className="space-y-3 text-sm">
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[90px_minmax(0,1fr)] sm:gap-4">
                    <dt className="font-mono text-xs uppercase tracking-[0.04em] text-[#6B727C]">
                      Request
                    </dt>
                    <dd className="text-[#14181F]">
                      <span className="font-medium">Updated evidence for</span>{" "}
                      <span className="font-mono text-xs uppercase">
                        {selected}
                      </span>
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[90px_minmax(0,1fr)] sm:gap-4">
                    <dt className="font-mono text-xs uppercase tracking-[0.04em] text-[#6B727C]">
                      Why requested
                    </dt>
                    <dd className="text-[#14181F]">To check the</dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[90px_minmax(0,1fr)] sm:gap-4">
                    <dt className="font-mono text-xs uppercase tracking-[0.04em] text-[#6B727C]">
                      {selected}
                    </dt>
                    <dd className="text-[#14181F]">
                      dimension for your stated scope.
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[90px_minmax(0,1fr)] sm:gap-4">
                    <dt className="font-mono text-xs uppercase tracking-[0.04em] text-[#6B727C]">
                      Who can see it
                    </dt>
                    <dd className="text-[#14181F]">
                      Private verification evidence — never copied to your
                      public profile.
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 rounded-[8px] border border-[#EBD7A0] bg-[#FBF3DC] px-3 py-2.5 text-xs text-[#5A4A1E]">
                  Don&rsquo;t upload unrelated personal data or extra
                  identifiers. Accepted inputs come from configuration.
                </div>

                <a
                  href="#"
                  className="mt-4 inline-flex h-[34px] items-center rounded-[8px] bg-[#14181F] px-4 text-xs font-medium text-white"
                >
                  Choose file (demo)
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
