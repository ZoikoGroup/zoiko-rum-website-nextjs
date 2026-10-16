"use client";

import { useState } from "react";
import Link from "next/link";
import Lines from "./Lines";
import { ShieldIcon, CheckIcon, ChevronDownIcon } from "./icons";

const topics = [
  {
    title: "Source expertise",
    d: ["Marketplace discovery, professional fit and", "repeatable sourcing."],
  },
  {
    title: "Standardize controls",
    d: ["Policy profiles, eligibility rules and governed", "exceptions."],
  },
  {
    title: "Approvals & authority",
    d: ["Requester, approver, budget owner and", "acceptance authority workflows."],
    m: ["Requester, approver, budget owner and acceptance", "authority workflows."],
  },
  {
    title: "Contracts & change",
    d: ["Scope, versioning, milestones and controlled", "change."],
  },
  {
    title: "Payment governance",
    d: ["Supported funding, release, hold and payout-", "state visibility."],
    m: ["Supported funding, release, hold and payout-state", "visibility."],
  },
  {
    title: "Evidence & reporting",
    d: ["Source-linked engagement records, reporting", "and exports."],
    m: ["Source-linked engagement records, reporting and", "exports."],
  },
  {
    title: "Cross-border",
    d: ["Jurisdiction-aware engagement context and", "supported-market boundaries."],
  },
  {
    title: "Integrations & security",
    d: ["SSO, APIs/integrations, security review and", "data-handling evaluation where supported."],
    m: ["SSO, APIs/integrations, security review and data-", "handling evaluation where supported."],
  },
];

const roles = [
  "Procurement",
  "Legal",
  "Finance",
  "Operations",
  "Security",
  "Executive",
  "Other",
];

const labelClass = "text-[13.5px] font-semibold leading-[20.93px] text-[#141a21]";
const inputClass =
  "block h-12 w-full rounded-xl border border-[#d3ccbf] bg-white px-[14px] text-[15px] text-[#141a21] outline-none placeholder:text-[#757575] focus:border-[#0a6660]";

export default function DemoRequestForm() {
  const [selected, setSelected] = useState<string[]>([]);
  const [contextOpen, setContextOpen] = useState(false);
  const [message, setMessage] = useState("");

  const toggleTopic = (title: string) =>
    setSelected((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );

  return (
    <form
      id="request-demo-form"
      onSubmit={(e) => e.preventDefault()}
      className="flex w-full flex-col overflow-clip rounded-[28px] border border-[#141a21]/[0.07] bg-white shadow-[0px_1px_2px_0px_rgba(15,21,27,0.04),0px_50px_90px_-50px_rgba(15,21,27,0.4)]"
    >
      <div className="flex flex-col gap-[5px] px-[18px] pb-[6px] pt-[22px] lg:px-[26px]">
        <h2 className="text-[24px] font-semibold leading-[37.2px] tracking-[-0.48px] text-[#141a21]">
          Request a Demo
        </h2>
        <p className="pb-[0.69px] text-[14px] leading-[21.7px] text-[#565d67]">
          <Lines
            d={["Tell us what to focus on. All fields are required unless marked optional."]}
            m={["Tell us what to focus on. All fields are required", "unless marked optional."]}
          />
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[14px] px-[18px] py-[18px] lg:grid-cols-2 lg:px-[26px]">
        <div className="flex flex-col gap-[6px] lg:col-span-2">
          <label htmlFor="demo-email" className={labelClass}>
            Work email
          </label>
          <input
            id="demo-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-[6px]">
          <label htmlFor="demo-first-name" className={labelClass}>
            First name
          </label>
          <input
            id="demo-first-name"
            name="firstName"
            type="text"
            required
            autoComplete="given-name"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-[6px]">
          <label htmlFor="demo-last-name" className={labelClass}>
            Last name
          </label>
          <input
            id="demo-last-name"
            name="lastName"
            type="text"
            required
            autoComplete="family-name"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-[6px] lg:col-span-2">
          <label htmlFor="demo-organization" className={labelClass}>
            Organization
          </label>
          <input
            id="demo-organization"
            name="organization"
            type="text"
            required
            autoComplete="organization"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-[6px] lg:col-span-2">
          <label htmlFor="demo-role" className={labelClass}>
            Role / function
          </label>
          <select
            id="demo-role"
            name="role"
            required
            defaultValue=""
            className="block min-h-12 w-full appearance-none rounded-xl border border-[#d3ccbf] bg-white py-[12.5px] pl-[18px] pr-[30px] text-[15px] leading-[19px] text-[#141a21] outline-none focus:border-[#0a6660]"
          >
            <option value="" disabled>
              Select your role…
            </option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="flex flex-col gap-[5.5px] lg:col-span-2">
          <legend className={`${labelClass} px-[2px]`}>What would you like to explore?</legend>
          <p className="text-[12px] leading-[18.6px] text-[#565d67]">
            <Lines
              d={["Select one or more. Your choices help us route your request and shape the agenda."]}
              m={["Select one or more. Your choices help us route your", "request and shape the agenda."]}
            />
          </p>
          <div className="grid grid-cols-1 gap-[8px] pt-[2.34px] lg:grid-cols-2 lg:gap-x-[6px]">
            {topics.map((topic) => {
              const isOn = selected.includes(topic.title);
              return (
                <button
                  key={topic.title}
                  type="button"
                  role="checkbox"
                  aria-checked={isOn}
                  onClick={() => toggleTopic(topic.title)}
                  className={`flex min-h-[44px] flex-col items-start gap-[1.395px] rounded-[14px] border bg-white px-3 py-[10px] text-left transition-colors ${
                    isOn ? "border-[#0a6660]" : "border-[#d3ccbf]"
                  }`}
                >
                  <span className="flex items-center gap-[6px]">
                    <span
                      className={`flex size-4 items-center justify-center rounded-[5px] border ${
                        isOn ? "border-[#0a6660] bg-[#0a6660]" : "border-[#d3ccbf]"
                      }`}
                    >
                      {isOn && <CheckIcon className="size-[11px]" />}
                    </span>
                    <span className="text-[12px] font-semibold leading-[16.8px] text-[#565d67]">
                      {topic.title}
                    </span>
                  </span>
                  <span className="text-[12px] leading-[16.8px] text-[#565d67]">
                    <Lines d={topic.d} m={topic.m} />
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <button
          type="button"
          aria-expanded={contextOpen}
          onClick={() => setContextOpen((open) => !open)}
          className="flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#f6f4ef] px-[14px] py-3 text-left lg:col-span-2"
        >
          <span className="text-[13.5px] leading-[20.93px]">
            <span className="font-semibold text-[#141a21]">Add more context </span>
            <span className="text-[#565d67]">(optional)</span>
          </span>
          <ChevronDownIcon
            className={`size-4 transition-transform ${contextOpen ? "rotate-180" : ""}`}
          />
        </button>

        <div className="flex flex-col gap-[6px] lg:col-span-2">
          <div className="flex items-end gap-1">
            <label htmlFor="demo-message" className={labelClass}>
              Message
            </label>
            <span className="text-[12.5px] leading-[19.38px] text-[#565d67]">optional</span>
          </div>
          <textarea
            id="demo-message"
            name="message"
            maxLength={1000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="High-level business context only."
            className="block min-h-[96px] w-full resize-none rounded-xl border border-[#d3ccbf] bg-white px-[14px] pb-[59.5px] pt-[11px] text-[15px] leading-[22.5px] text-[#141a21] outline-none placeholder:text-[#757575] focus:border-[#0a6660]"
          />
          <p className="text-[12px] leading-[18.6px] text-[#565d67]">
            {message.length} / 1,000
          </p>
        </div>

        <div className="flex items-start gap-[10px] rounded-xl border border-[#e7d5b3] bg-[#f4ead7] px-3 py-[10px] lg:col-span-2">
          <ShieldIcon className="size-4 shrink-0" color="#4A3509" />
          <p className="text-[12.5px] leading-[18.75px] text-[#4a3509]">
            <Lines
              d={[
                "Please don’t include confidential client or matter information, identity documents,",
                "credential files, payment details, passwords, health information or other sensitive personal",
                "data.",
              ]}
              m={[
                "Please don’t include confidential client or",
                "matter information, identity documents,",
                "credential files, payment details, passwords,",
                "health information or other sensitive personal",
                "data.",
              ]}
            />
          </p>
        </div>

        <label className="flex items-start gap-[10px] lg:col-span-2">
          <span className="flex h-[22px] w-[25px] shrink-0 flex-col pb-[3px] pl-1 pr-[3px] pt-px">
            <input
              type="checkbox"
              name="productUpdates"
              className="peer size-[18px] cursor-pointer appearance-none rounded-[2.5px] border border-[#767676] bg-white checked:border-[#0a6660] checked:bg-[#0a6660]"
            />
          </span>
          <span className="text-[13.5px] leading-[19.58px] text-[#2a313a]">
            <Lines
              d={[
                "Send me occasional product updates from ZoikoRum. (Optional — not required to",
                "request a demo.)",
              ]}
              m={[
                "Send me occasional product updates from",
                "ZoikoRum. (Optional — not required to",
                "request a demo.)",
              ]}
            />
          </span>
        </label>
      </div>

      <div className="flex flex-col gap-[10.875px] px-[18px] pb-6 pt-[18px] lg:px-[26px]">
        <button
          type="submit"
          className="flex min-h-[52px] w-full items-center justify-center rounded-[10px] bg-[#0a6660] px-5 py-[13px] text-[15.5px] font-semibold leading-6 tracking-[-0.077px] text-white"
        >
          Request a Demo
        </button>
        <p className="pb-[0.625px] text-center text-[12.5px] leading-[18.75px] text-[#565d67]">
          By submitting, your information is handled as
          <br className="lg:hidden" />
          <span className="hidden lg:inline"> </span>
          described in our{" "}
          <Link href="/privacy" className="font-semibold text-[#0a6660]">
            Privacy Notice
          </Link>
          . Requesting a demo
          <br />
          creates no commercial commitment.
        </p>
      </div>
    </form>
  );
}
