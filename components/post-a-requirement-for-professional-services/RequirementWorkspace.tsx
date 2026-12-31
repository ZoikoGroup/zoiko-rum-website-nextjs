"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { wrap } from "@/components/directory";
import RequirementForm from "./RequirementForm";
import { clearDraft, emptyDraft, loadDraft, saveDraft, steps, type Draft } from "./draft";

export default function RequirementWorkspace() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [step, setStep] = useState(0);
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState("");

  const goTo = (next: number) => {
    setStep(next);
    // Wait for the new step to render before moving focus to its heading.
    requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView();
    });
  };

  const updateDraft = (changes: Partial<Draft>) => {
    setDraft((d) => ({ ...d, ...changes }));
    setSaved(false);
  };

  const continueDraft = () => {
    const stored = loadDraft();
    if (!stored) {
      setNotice("There’s no saved draft in this browser.");
      return;
    }
    setDraft(stored.draft);
    setSaved(true);
    setNotice("");
    goTo(stored.step);
  };

  const saveAndExit = () => {
    const ok = saveDraft(draft, step);
    setSaved(ok);
    setNotice(
      ok
        ? "Draft saved in this browser. It has not been submitted."
        : "Your draft couldn’t be saved. Check that this browser allows site storage.",
    );
    window.scrollTo({ top: 0 });
  };

  const deleteDraft = () => {
    clearDraft();
    setDraft(emptyDraft);
    setSaved(false);
    goTo(0);
  };

  return (
    <>
      <section className="bg-[#0F1D26] text-white">
        <div className={`${wrap} grid grid-cols-1 items-center gap-10 pb-12 pt-10 lg:grid-cols-[minmax(0,680px)_minmax(0,500px)] lg:justify-between lg:pb-16 lg:pt-11`}>
          <div>
            <nav aria-label="Breadcrumb" className="text-[15px] text-[#5FD6AE]">
              <ol className="flex gap-2.5">
                <li><Link href="/" className="hover:underline">Home</Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page">Post a Requirement</li>
              </ol>
            </nav>
            <h1 className="mt-5 text-[44px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[64px]">Post a Requirement</h1>
            <p className="mt-[19px] max-w-[600px] text-lg leading-[1.55] text-[#BFCBCB] sm:text-xl sm:leading-[31px]">
              Describe the professional-services work you need. Review your details and who may see them before submitting.
            </p>
            <div className="mt-[29px] flex flex-wrap gap-3">
              <button type="button" onClick={() => goTo(step)} className="h-12 cursor-pointer rounded-full bg-[#5FD6AE] px-6 text-base font-semibold text-[#0F1D26] transition-colors hover:bg-[#8AE5C6]">
                Start requirement
              </button>
              <button type="button" onClick={continueDraft} className="h-12 cursor-pointer rounded-full border border-white/35 px-6 text-base font-semibold transition-colors hover:bg-white/10">
                Continue draft
              </button>
            </div>
            <p role="status" className={notice ? "mt-5 font-semibold text-[#5FD6AE]" : ""}>{notice}</p>
            <p className="mt-5 text-[15px] leading-6 text-[#BFCBCB]">Submitting does not create an award, contract or payment.</p>
          </div>
          <Image
            src="/images/post-a-requirement-for-professional-services/hero-reviewing-documents.webp"
            alt="Two people working through printed documents at a desk"
            width={500}
            height={375}
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full max-w-[500px] rounded-[28px]"
          />
        </div>
      </section>

      <section aria-label="Requirement form" className={`${wrap} pb-16 pt-10 lg:pb-24 lg:pt-12`}>
        <ol className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {steps.map((item, i) => {
            const current = i === step;
            const done = i < step;
            return (
              <li
                key={item.label}
                aria-current={current ? "step" : undefined}
                className={`flex items-center gap-3 border-t-2 pt-4 ${current || done ? "border-[#0B6E69]" : "border-[#14202B]/20"}`}
              >
                <span aria-hidden className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-[15px] font-bold ${current || done ? "bg-[#0B6E69] text-white" : "border-2 border-[#14202B]/20 bg-white text-[#4A5560]"}`}>
                  {done ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <span>
                  <span className={`block text-[17px] font-bold leading-5 ${current || done ? "" : "text-[#4A5560]"}`}>{item.label}</span>
                  <span className="block text-[14px] leading-4 text-[#4A5560]">{current ? "Current" : done ? "Completed" : "Not completed"}</span>
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-[34px] grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,32.75%)]">
          <RequirementForm key={step} step={step} draft={draft} headingRef={headingRef} onChange={updateDraft} onStep={goTo} onSaveAndExit={saveAndExit} />

          <aside className="space-y-4">
            <div className="rounded-3xl bg-[#14202B] p-[26px] text-white">
              <h2 className="text-xl font-bold leading-7">What to prepare</h2>
              <ul className="mt-3 space-y-2.5">
                {["A descriptive title, not a job title", "The deliverables you expect", "Constraints and context that shape the work"].map((item) => (
                  <li key={item} className="flex gap-[11px] text-base leading-6">
                    <span aria-hidden className="mt-[9px] h-[7px] w-[7px] shrink-0 rounded-full bg-[#5FD6AE]" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-[17px] border-t border-white/15 pt-4 text-[15px] leading-[23px] text-[#BFCBCB]">
                Leave out passwords, payment details, confidential personal data and client names that aren’t needed.
              </p>
            </div>
            <div className="rounded-3xl border border-[#14202B]/10 bg-white p-[26px]">
              <h2 className="text-xl font-bold leading-7">Your draft</h2>
              <p className="mt-1 text-[15px] font-semibold leading-6">
                {saved ? "Saved in this browser. Not submitted." : "Not saved and not submitted."}
              </p>
              <p className="mt-1 text-[15px] leading-[23px] text-[#4A5560]">
                You need to be signed in with permission to post before you can submit.
              </p>
              {saved && (
                <button type="button" onClick={deleteDraft} className="mt-3 cursor-pointer text-[15px] font-semibold text-[#0A5A52] underline underline-offset-2">
                  Delete saved draft
                </button>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
