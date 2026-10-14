"use client";

import React, { useState } from "react";
import Link from "next/link";

const CAPABILITIES = [
  { label: "SSO", status: "Available by agreement", statusType: "green" },
  { label: "Segregation of duties", status: "Available by agreement", statusType: "green" },
  { label: "Security questionnaires / DPA", status: "On request", statusType: "green" },
  { label: "API integration", status: "Conditional", statusType: "amber" },
];

export default function PricingEnterpriseForm() {
  const [formData, setFormData] = useState({
    workEmail: "",
    organization: "",
    country: "Select",
    role: "Procurement",
    annualSpend: "Select a band",
    buyingTimeline: "1–3",
    needs: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Enterprise Value & Statuses (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          {/* Tag line */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-4 h-[2px] bg-[#63D6A6]" />
            <span className="text-xs sm:text-[13px] font-bold text-[#63D6A6] tracking-wide">
              Enterprise
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.12] tracking-tight text-white mb-4">
            Professional services procurement, with the controls your organization expects.
          </h2>

          {/* Body */}
          <p className="text-[#9DB0BD] text-sm sm:text-base leading-relaxed mb-8 max-w-lg">
            Evaluate governed access to external professional capacity with
            configurable approval pathways, clear commercial terms,
            procurement-ready documentation, and a consistent evidence trail.
          </p>

          {/* Capability Statuses */}
          <div className="border-t border-[#1C384A] pt-4 space-y-3 max-w-lg">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.label}
                className="flex items-center justify-between py-2 border-b border-[#183242] text-xs sm:text-[13px]"
              >
                <span className="text-[#B9CAD6] font-medium">{cap.label}</span>
                <span
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                    cap.statusType === "green"
                      ? "bg-[#16384C] text-[#8FE3BF]"
                      : "bg-[#1E3A42] text-[#F3C474]"
                  }`}
                >
                  {cap.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive Form Card (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-7 sm:p-9 text-[#0D1C27] shadow-2xl">
          <h3 className="text-xl sm:text-2xl font-bold text-[#0D1C27] mb-1">
            Talk to Enterprise Sales
          </h3>
          <p className="text-xs text-[#5A6A78] mb-6">
            No buyer account needed. Please don't include sensitive project details.
          </p>

          {submitted ? (
            <div className="p-8 text-center bg-[#E3F1EA] rounded-2xl text-[#13382D]">
              <h4 className="text-lg font-bold mb-1">Thank you for reaching out</h4>
              <p className="text-xs sm:text-sm">
                Our enterprise solutions team will review your requirements and follow up within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Work Email */}
                <div>
                  <label className="block text-xs font-bold text-[#3B4D5B] mb-1.5">
                    Work email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.workEmail}
                    onChange={(e) =>
                      setFormData({ ...formData, workEmail: e.target.value })
                    }
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 text-xs sm:text-[13px] rounded-xl border border-gray-200 focus:outline-none focus:border-[#0B6657] text-[#0D1C27]"
                  />
                </div>

                {/* Organization */}
                <div>
                  <label className="block text-xs font-bold text-[#3B4D5B] mb-1.5">
                    Organization
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.organization}
                    onChange={(e) =>
                      setFormData({ ...formData, organization: e.target.value })
                    }
                    placeholder="Company name"
                    className="w-full px-3.5 py-2.5 text-xs sm:text-[13px] rounded-xl border border-gray-200 focus:outline-none focus:border-[#0B6657] text-[#0D1C27]"
                  />
                </div>

                {/* Country */}
                <div>
                  <label className="block text-xs font-bold text-[#3B4D5B] mb-1.5">
                    Country
                  </label>
                  <select
                    value={formData.country}
                    onChange={(e) =>
                      setFormData({ ...formData, country: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-xs sm:text-[13px] rounded-xl border border-gray-200 focus:outline-none focus:border-[#0B6657] text-[#0D1C27] bg-white"
                  >
                    <option value="Select">Select</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="Germany">Germany</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Your Role */}
                <div>
                  <label className="block text-xs font-bold text-[#3B4D5B] mb-1.5">
                    Your role
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-xs sm:text-[13px] rounded-xl border border-gray-200 focus:outline-none focus:border-[#0B6657] text-[#0D1C27] bg-white"
                  >
                    <option value="Procurement">Procurement</option>
                    <option value="Legal & Compliance">Legal & Compliance</option>
                    <option value="Finance">Finance</option>
                    <option value="Engineering / Tech Lead">Engineering / Tech Lead</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Annual Spend */}
                <div>
                  <label className="block text-xs font-bold text-[#3B4D5B] mb-1.5">
                    Annual engagement spend
                  </label>
                  <select
                    value={formData.annualSpend}
                    onChange={(e) =>
                      setFormData({ ...formData, annualSpend: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-xs sm:text-[13px] rounded-xl border border-gray-200 focus:outline-none focus:border-[#0B6657] text-[#0D1C27] bg-white"
                  >
                    <option value="Select a band">Select a band</option>
                    <option value="Under $100k">Under $100k</option>
                    <option value="$100k - $500k">$100k - $500k</option>
                    <option value="$500k - $2M">$500k - $2M</option>
                    <option value="$2M+">$2M+</option>
                  </select>
                </div>

                {/* Buying Timeline */}
                <div>
                  <label className="block text-xs font-bold text-[#3B4D5B] mb-1.5">
                    Buying timeline
                  </label>
                  <select
                    value={formData.buyingTimeline}
                    onChange={(e) =>
                      setFormData({ ...formData, buyingTimeline: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-xs sm:text-[13px] rounded-xl border border-gray-200 focus:outline-none focus:border-[#0B6657] text-[#0D1C27] bg-white"
                  >
                    <option value="1–3">1–3 months</option>
                    <option value="3–6">3–6 months</option>
                    <option value="Immediate">Immediate</option>
                    <option value="Exploring">Exploring</option>
                  </select>
                </div>
              </div>

              {/* What do you need? */}
              <div>
                <label className="block text-xs font-bold text-[#3B4D5B] mb-1.5">
                  What do you need? (optional)
                </label>
                <input
                  type="text"
                  value={formData.needs}
                  onChange={(e) =>
                    setFormData({ ...formData, needs: e.target.value })
                  }
                  placeholder="Capabilities, jurisdictions, timing"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-[13px] rounded-xl border border-gray-200 focus:outline-none focus:border-[#0B6657] text-[#0D1C27]"
                />
              </div>

              {/* Form Bottom Bar */}
              <div className="pt-2 flex items-center justify-between flex-wrap gap-4">
                <p className="text-xs text-[#5A6A78]">
                  See our{" "}
                  <Link
                    href="/privacy"
                    className="underline hover:text-[#0D1C27]"
                  >
                    Privacy notice
                  </Link>
                  .
                </p>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-[#0B6657] text-white font-semibold text-xs sm:text-sm hover:bg-[#084D42] transition-colors shadow-md cursor-pointer"
                >
                  Talk to Enterprise Sales
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
