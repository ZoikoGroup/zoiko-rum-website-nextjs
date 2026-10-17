"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function RequirementComposer() {
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Not sure",
    service: "Not sure",
    deliverables: "",
    expertise: "",
    credentials: "None specific",
    workMode: "Remote",
    timing: "Immediate",
  });

  const steps = [
    { id: 1, label: "Need" },
    { id: 2, label: "Scope & fit" },
    { id: 3, label: "Place & time" },
    { id: 4, label: "Files & privacy" },
    { id: 5, label: "Review" },
  ];

  // Calculate dynamic progress percentage
  const calculateProgress = () => {
    let score = 0;
    if (formData.title.trim() !== "") score += 20;
    if (formData.description.trim() !== "") score += 20;
    if (currentStep >= 2) score += 20;
    if (currentStep >= 3) score += 20;
    if (currentStep >= 5) score += 20;
    return score;
  };

  const progress = calculateProgress();

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  return (
    <section
      id="composer"
      className="bg-[#FFFFFF] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden"
    >
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                REQUIREMENT COMPOSER
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              Build it step by step.{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                Nothing is shared until you submit.
              </span>
            </h1>
          </div>

          <span className="text-xs text-[#777777] self-start md:self-auto mb-2">
            Interactive prototype &mdash; no data leaves this page.
          </span>
        </div>

        {/* Composer Main Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Main Form Card */}
          <div className="lg:col-span-8 bg-[#F2ECE1]/60 rounded-3xl border border-[#E6E2D8] shadow-[0_4px_12px_#0000001A] overflow-hidden flex flex-col">
            {/* Step Navigation Bar */}
            <div className="bg-[#EFE9DD]/80 px-6 py-4 border-b border-[#E6E2D8] flex items-center justify-between overflow-x-auto no-scrollbar gap-3">
              {steps.map((step) => {
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;

                return (
                  <button
                    key={step.id}
                    onClick={() => setCurrentStep(step.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all flex-shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-white text-[#0A6660] shadow-xs"
                        : isCompleted
                          ? "bg-[#D9E6E4] text-[#0A6660]"
                          : "text-[#777777] hover:text-[#1A1A1A]"
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[10px] ${
                        isActive
                          ? "bg-[#0A6660] text-white"
                          : isCompleted
                            ? "bg-[#0A6660] text-white"
                            : "bg-[#E0D9CB] text-[#555555]"
                      }`}
                    >
                      {isCompleted ? <Check className="w-3 h-3" /> : step.id}
                    </span>
                    <span>{step.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Step Body Content */}
            <div className="p-8 sm:p-10 flex flex-col gap-6 bg-white flex-grow min-h-[460px]">
              {/* STEP 1: NEED */}
              {currentStep === 1 && (
                <div className="flex flex-col gap-6 animate-fadeIn">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-semibold text-[#1A1A1A]">
                      Your need
                    </h2>
                    <p className="text-xs sm:text-sm text-[#777777] mt-1">
                      Start with the outcome. You can refine structure later.
                    </p>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-[#1A1A1A]">
                      Requirement title / outcome
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      placeholder="e.g., Interim finance leadership for a planning cycle"
                      className="w-full bg-white border border-[#E6E2D8] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#1A1A1A] placeholder:text-[#999999] focus:outline-none focus:border-[#0A6660] shadow-xs"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-[#1A1A1A]">
                      What do you need help with?
                    </label>
                    <span className="text-[11px] text-[#777777]">
                      Describe the outcome, current context and anything a
                      professional should understand before responding.
                    </span>
                    <textarea
                      rows={6}
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e.target.value,
                        })
                      }
                      placeholder="Type details here..."
                      className="w-full bg-white border border-[#E6E2D8] rounded-xl p-4 text-xs sm:text-sm text-[#1A1A1A] placeholder:text-[#999999] focus:outline-none focus:border-[#0A6660] shadow-xs resize-none"
                    />
                    <div className="text-right text-[10px] font-mono text-[#999999]">
                      {formData.description.length} / 2,000
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: SCOPE & FIT */}
              {currentStep === 2 && (
                <div className="flex flex-col gap-6 animate-fadeIn">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-semibold text-[#1A1A1A]">
                      Scope &amp; fit
                    </h2>
                    <p className="text-xs sm:text-sm text-[#777777] mt-1">
                      Optional structure. &ldquo;Not sure&rdquo; is always fine.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-[#1A1A1A]">
                        Category{" "}
                        <span className="text-[#777777] font-normal">
                          optional
                        </span>
                      </label>
                      <input
                        type="text"
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({ ...formData, category: e.target.value })
                        }
                        className="w-full bg-white border border-[#E6E2D8] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#1A1A1A] focus:outline-none focus:border-[#0A6660]"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-[#1A1A1A]">
                        Service{" "}
                        <span className="text-[#777777] font-normal">
                          optional
                        </span>
                      </label>
                      <input
                        type="text"
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        className="w-full bg-white border border-[#E6E2D8] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#1A1A1A] focus:outline-none focus:border-[#0A6660]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-[#1A1A1A]">
                      Deliverables / work expected{" "}
                      <span className="text-[#777777] font-normal">
                        optional
                      </span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={formData.deliverables}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            deliverables: e.target.value,
                          })
                        }
                        placeholder="e.g., A 12-month planning model"
                        className="w-full bg-white border border-[#E6E2D8] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#1A1A1A] placeholder:text-[#999999] focus:outline-none focus:border-[#0A6660]"
                      />
                      <button className="px-5 py-3 bg-[#F2ECE1] border border-[#E6E2D8] rounded-xl text-xs font-semibold text-[#1A1A1A]">
                        Add
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-[#1A1A1A]">
                      Must-have expertise{" "}
                      <span className="text-[#777777] font-normal">
                        optional
                      </span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={formData.expertise}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            expertise: e.target.value,
                          })
                        }
                        placeholder="Type and press Add"
                        className="w-full bg-white border border-[#E6E2D8] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#1A1A1A] placeholder:text-[#999999] focus:outline-none focus:border-[#0A6660]"
                      />
                      <button className="px-5 py-3 bg-[#F2ECE1] border border-[#E6E2D8] rounded-xl text-xs font-semibold text-[#1A1A1A]">
                        Add
                      </button>
                    </div>
                    <span className="text-[10px] text-[#777777]">
                      A preference, not a guarantee of match.
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-[#1A1A1A]">
                      Credential / eligibility needs{" "}
                      <span className="text-[#777777] font-normal">
                        contextual
                      </span>
                    </label>
                    <input
                      type="text"
                      value={formData.credentials}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          credentials: e.target.value,
                        })
                      }
                      className="w-full bg-white border border-[#E6E2D8] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#1A1A1A] focus:outline-none focus:border-[#0A6660]"
                    />
                    <span className="text-[10px] text-[#777777]">
                      Request criteria only &mdash; Trust &amp; Verification
                      remains authoritative.
                    </span>
                  </div>
                </div>
              )}

              {/* STEPS 3, 4, 5 Placeholder Mock View */}
              {currentStep >= 3 && (
                <div className="flex flex-col gap-6 animate-fadeIn py-8 items-center justify-center text-center">
                  <h2 className="text-2xl font-semibold text-[#1A1A1A]">
                    {steps[currentStep - 1].label} Step Configuration
                  </h2>
                  <p className="text-xs text-[#555555] max-w-md">
                    You are configuring step {currentStep} (
                    {steps[currentStep - 1].label}). Modify parameters or
                    advance to review your completed requirement.
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Footer Actions Bar */}
            <div className="bg-[#EFE9DD]/80 px-8 py-5 border-t border-[#E6E2D8] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button className="px-5 py-2.5 bg-white border border-[#E6E2D8] rounded-xl text-xs font-semibold text-[#1A1A1A] shadow-xs hover:bg-neutral-50 transition-colors">
                  Save draft
                </button>
                <span className="flex items-center gap-1.5 text-[11px] font-mono text-[#777777]">
                  <span className="w-2 h-2 rounded-full bg-[#0A6660]" />
                  {formData.title || formData.description
                    ? "Unsaved changes"
                    : "Not started"}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {currentStep > 1 && (
                  <button
                    onClick={handleBack}
                    className="px-6 py-2.5 bg-white border border-[#E6E2D8] rounded-xl text-xs font-semibold text-[#1A1A1A] hover:bg-neutral-50 transition-colors"
                  >
                    Back
                  </button>
                )}
                <button
                  onClick={handleNext}
                  className="px-6 py-2.5 bg-[#0B0F17] hover:bg-[#1F2937] text-white rounded-xl text-xs font-semibold shadow-md transition-colors"
                >
                  {currentStep === 5 ? "Submit" : "Next"}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Progress Tracking & Helper Card */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Progress Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E6E2D8] shadow-xs flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#1A1A1A]">
                  Progress
                </span>
                <span className="font-mono text-xs font-semibold text-[#0A6660]">
                  {progress}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-[#EAE6DD] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#0A6660] h-full transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Requirements Progress List */}
              <div className="flex flex-col gap-3 pt-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                      formData.title.trim() !== ""
                        ? "border-[#0A6660] bg-[#0A6660] text-white"
                        : "border-[#CBD5E1]"
                    }`}
                  >
                    {formData.title.trim() !== "" && (
                      <Check className="w-2.5 h-2.5" />
                    )}
                  </div>
                  <span className="text-xs text-[#555555] font-medium">
                    Title / outcome
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                      formData.description.trim() !== ""
                        ? "border-[#0A6660] bg-[#0A6660] text-white"
                        : "border-[#CBD5E1]"
                    }`}
                  >
                    {formData.description.trim() !== "" && (
                      <Check className="w-2.5 h-2.5" />
                    )}
                  </div>
                  <span className="text-xs text-[#555555] font-medium">
                    Need described
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                      currentStep >= 2
                        ? "border-[#0A6660] bg-[#0A6660] text-white"
                        : "border-[#CBD5E1]"
                    }`}
                  >
                    {currentStep >= 2 && <Check className="w-2.5 h-2.5" />}
                  </div>
                  <span className="text-xs text-[#555555] font-medium">
                    Scope or fit (optional)
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                      currentStep >= 3
                        ? "border-[#0A6660] bg-[#0A6660] text-white"
                        : "border-[#CBD5E1]"
                    }`}
                  >
                    {currentStep >= 3 && <Check className="w-2.5 h-2.5" />}
                  </div>
                  <span className="text-xs text-[#555555] font-medium">
                    Place &amp; time (optional)
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                      currentStep >= 5
                        ? "border-[#0A6660] bg-[#0A6660] text-white"
                        : "border-[#CBD5E1]"
                    }`}
                  >
                    {currentStep >= 5 && <Check className="w-2.5 h-2.5" />}
                  </div>
                  <span className="text-xs text-[#555555] font-medium">
                    Reviewed &amp; confirmed
                  </span>
                </div>
              </div>
            </div>

            {/* Profile Image Box */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] w-full bg-neutral-200 border border-[#E6E2D8] shadow-xs">
              <Image
                src="/images/post/6.png"
                alt="Requirement author profile photo"
                fill
                className="object-cover"
              />
            </div>

            {/* Tip Overlay Card */}
            <div className="bg-[#0B0F17] text-white rounded-3xl p-6 border border-[#1F2937] shadow-md flex flex-col gap-2">
              <span className="font-mono text-[9px] text-[#36B3A8] tracking-widest uppercase font-semibold">
                TIP
              </span>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Add commercial information only when you are ready to share it.
                A requirement helps structure your need &mdash; it doesn&apos;t
                guarantee proposals or a match.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
