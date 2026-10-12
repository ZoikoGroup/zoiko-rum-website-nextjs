"use client";

import React, { useState } from "react";

export default function EnterpriseDemoForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    workEmail: "",
    organization: "",
    role: "Procurement",
    countries: "",
    goals: {
      sourceExpertise: false,
      standardizeControls: false,
      approvalsAndAuthority: false,
      paymentGovernance: false,
      reportingAndEvidence: false,
      crossBorder: false,
      integrationsAndSecurity: false,
    },
    message: "",
  });

  const handleCheckboxChange = (goal: keyof typeof formData.goals) => {
    setFormData((prev) => ({
      ...prev,
      goals: {
        ...prev.goals,
        [goal]: !prev.goals[goal],
      },
    }));
  };

  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Description */}
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#63D6A6]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#63D6A6] uppercase">
              Get started
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.1] tracking-tight text-white mb-6">
            Evaluate ZoikoRum for governed professional-services programs.
          </h2>

          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            Request a guided demo, request approved procurement materials, or
            sign in through your existing enterprise route.
          </p>
        </div>

        {/* Right Column: White Form Card */}
        <div className="lg:col-span-7 w-full bg-white text-[#0E2430] rounded-3xl p-8 md:p-10 shadow-lg">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-[#0E2430] mb-1">
              Request an enterprise demo
            </h3>
            <p className="text-xs text-gray-500">
              Please don't include confidential client, matter or payment
              information.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
            {/* First & Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  First name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0B6657]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Last name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0B6657]"
                />
              </div>
            </div>

            {/* Work Email & Organization */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Work email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0B6657]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Organization
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0B6657]"
                />
              </div>
            </div>

            {/* Role & Countries */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Role
                </label>
                <input
                  type="text"
                  defaultValue="Procurement"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0B6657]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Countries or regions (optional)
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0B6657]"
                />
              </div>
            </div>

            {/* Primary Goals Checkboxes */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-3">
                Primary goals
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-gray-700">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.goals.sourceExpertise}
                    onChange={() => handleCheckboxChange("sourceExpertise")}
                    className="rounded border-gray-300 text-[#0B6657] focus:ring-[#0B6657]"
                  />
                  <span>Source expertise</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.goals.standardizeControls}
                    onChange={() => handleCheckboxChange("standardizeControls")}
                    className="rounded border-gray-300 text-[#0B6657] focus:ring-[#0B6657]"
                  />
                  <span>Standardize controls</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.goals.approvalsAndAuthority}
                    onChange={() =>
                      handleCheckboxChange("approvalsAndAuthority")
                    }
                    className="rounded border-gray-300 text-[#0B6657] focus:ring-[#0B6657]"
                  />
                  <span>Approvals and authority</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.goals.paymentGovernance}
                    onChange={() => handleCheckboxChange("paymentGovernance")}
                    className="rounded border-gray-300 text-[#0B6657] focus:ring-[#0B6657]"
                  />
                  <span>Payment governance</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.goals.reportingAndEvidence}
                    onChange={() =>
                      handleCheckboxChange("reportingAndEvidence")
                    }
                    className="rounded border-gray-300 text-[#0B6657] focus:ring-[#0B6657]"
                  />
                  <span>Reporting and evidence</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.goals.crossBorder}
                    onChange={() => handleCheckboxChange("crossBorder")}
                    className="rounded border-gray-300 text-[#0B6657] focus:ring-[#0B6657]"
                  />
                  <span>Cross-border</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer sm:col-span-3">
                  <input
                    type="checkbox"
                    checked={formData.goals.integrationsAndSecurity}
                    onChange={() =>
                      handleCheckboxChange("integrationsAndSecurity")
                    }
                    className="rounded border-gray-300 text-[#0B6657] focus:ring-[#0B6657]"
                  />
                  <span>Integrations and security</span>
                </label>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Message (optional)
              </label>
              <textarea
                rows={3}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0B6657]"
              />
            </div>

            {/* Bottom Row: Privacy & Submit Button */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
              <p className="text-xs text-gray-500">
                See our{" "}
                <a href="#" className="underline hover:text-gray-700">
                  Privacy notice
                </a>
                .
              </p>

              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-[#0B6657] text-white font-semibold text-sm hover:bg-[#095245] transition-all shadow-sm"
              >
                Request Enterprise Demo
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
