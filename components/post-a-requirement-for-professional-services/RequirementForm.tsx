"use client";

import { useState, type FormEvent, type ReactNode, type RefObject } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { SIGN_IN_URL } from "@/components/directory";
import { categories, DESCRIPTION_MAX, steps, TITLE_MAX, validate, type Draft, type Errors } from "./draft";

const control =
  "mt-2 block w-full rounded-xl border border-[#14202B]/40 bg-white px-[15px] text-base text-[#14202B] aria-invalid:border-[#B3261E] disabled:cursor-not-allowed disabled:border-[#14202B]/30 disabled:bg-[#F5F5F2] disabled:text-[#66707A] disabled:opacity-100";
const hintStyle = "text-[14px] leading-5 text-[#4A5560]";
const deliveryOptions = ["Remote", "On-site", "Remote or on-site"];
const timingOptions = ["Flexible", "Within 1 month", "In 1 to 3 months", "In more than 3 months"];
const visibilityOptions = [
  { value: "Only my organization", text: "Members with the right role in your workspace. Providers can’t see it." },
  { value: "Providers, after authorized sharing", text: "Providers see only approved details, and only once sharing is authorized." },
];

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  after?: string;
  children: ReactNode;
}

function Field({ id, label, required, hint, error, after, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-base font-semibold leading-6">
        {label}
        <span className={`ml-2.5 text-[14px] font-normal ${required ? "text-[#0A5A52]" : "text-[#4A5560]"}`}>
          {required ? "Required" : "Optional"}
        </span>
      </label>
      {hint && <p id={`${id}-hint`} className={`mt-1 ${hintStyle}`}>{hint}</p>}
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-[14px] font-semibold leading-5 text-[#B3261E]">{error}</p>}
      {after && <p className={`mt-1 ${hintStyle}`}>{after}</p>}
    </div>
  );
}

function SelectWrap({ children }: { children: ReactNode }) {
  return (
    <span className="relative block">
      {children}
      <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-[18px] h-4 w-4" />
    </span>
  );
}

interface RequirementFormProps {
  step: number;
  draft: Draft;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onChange: (changes: Partial<Draft>) => void;
  onStep: (step: number) => void;
  onSaveAndExit: () => void;
}

export default function RequirementForm({ step, draft, headingRef, onChange, onStep, onSaveAndExit }: RequirementFormProps) {
  const [errors, setErrors] = useState<Errors>({});

  const bind = (key: keyof Draft, hint?: boolean) => ({
    id: `requirement-${key}`,
    value: draft[key],
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": [hint && `requirement-${key}-hint`, errors[key] && `requirement-${key}-error`].filter(Boolean).join(" ") || undefined,
    onChange: (e: { target: { value: string } }) => {
      onChange({ [key]: e.target.value });
      setErrors((current) => ({ ...current, [key]: undefined }));
    },
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(step, draft);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) document.getElementById(`requirement-${first}`)?.focus();
    else onStep(step + 1);
  };

  const review: [string, string, number][] = [
    ["Title", draft.title, 0],
    ["Category", draft.category, 0],
    ["Description", draft.description, 0],
    ["Expected outcome", draft.outcome, 0],
    ["Delivery mode", draft.delivery, 1],
    ["Timing", draft.timing, 1],
    ["Estimated budget", draft.budget, 1],
    ["Who can see it", draft.visibility, 2],
  ];

  return (
    <form noValidate onSubmit={submit} className="rounded-[28px] border border-[#14202B]/10 bg-white p-5 sm:p-9">
      <p className="text-[15px] font-semibold leading-[22px] text-[#0A5A52]">Step {step + 1} of {steps.length}</p>
      <h2 ref={headingRef} tabIndex={-1} className="mt-1 scroll-mt-40 text-[28px] font-bold leading-10 tracking-[-0.02em] outline-none sm:text-[33px]">
        {steps[step].title}
      </h2>

      <div className="mt-6 space-y-6">
        {step === 0 && (
          <>
            <Field id="requirement-title" label="Requirement title" required hint={`A short, descriptive subject. Up to ${TITLE_MAX} characters.`} error={errors.title}>
              <input {...bind("title", true)} type="text" required maxLength={TITLE_MAX} className={`${control} h-[51px]`} />
            </Field>
            <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
              <Field id="requirement-category" label="Service category" required error={errors.category}>
                <SelectWrap>
                  <select {...bind("category")} required className={`${control} h-[51px] cursor-pointer appearance-none pr-9`}>
                    <option value="">Select a category</option>
                    {categories.map((v) => <option key={v}>{v}</option>)}
                  </select>
                </SelectWrap>
              </Field>
              <Field id="requirement-service" label="Service" after="You can continue without one.">
                <SelectWrap>
                  <select id="requirement-service" disabled className={`${control} h-[51px] appearance-none pr-9`}>
                    <option>Not listed yet</option>
                  </select>
                </SelectWrap>
              </Field>
            </div>
            <Field
              id="requirement-description"
              label="Description"
              required
              hint="Include expected deliverables and relevant constraints. Do not include credentials or unnecessary confidential information."
              error={errors.description}
              after={`${draft.description.length.toLocaleString("en-US")} of ${DESCRIPTION_MAX.toLocaleString("en-US")} characters`}
            >
              <textarea {...bind("description", true)} required maxLength={DESCRIPTION_MAX} className={`${control} h-44 py-3`} />
            </Field>
            <Field id="requirement-outcome" label="Expected outcome" hint="What should you have when the work is done?">
              <textarea {...bind("outcome", true)} maxLength={1000} className={`${control} h-[101px] py-3`} />
            </Field>
          </>
        )}

        {step === 1 && (
          <>
            <Field id="requirement-delivery" label="Delivery mode" hint="How the work should be carried out.">
              <SelectWrap>
                <select {...bind("delivery", true)} className={`${control} h-[51px] cursor-pointer appearance-none pr-9`}>
                  <option value="">Not specified</option>
                  {deliveryOptions.map((v) => <option key={v}>{v}</option>)}
                </select>
              </SelectWrap>
            </Field>
            <Field id="requirement-timing" label="Timing" hint="When you would like the work to start.">
              <SelectWrap>
                <select {...bind("timing", true)} className={`${control} h-[51px] cursor-pointer appearance-none pr-9`}>
                  <option value="">Not specified</option>
                  {timingOptions.map((v) => <option key={v}>{v}</option>)}
                </select>
              </SelectWrap>
            </Field>
            <Field id="requirement-budget" label="Estimated budget" hint="Include the currency. An estimate is not an offer or a commitment.">
              <input {...bind("budget", true)} type="text" maxLength={80} className={`${control} h-[51px]`} />
            </Field>
          </>
        )}

        {step === 2 && (
          <fieldset aria-describedby={errors.visibility ? "requirement-visibility-error" : undefined}>
            <legend className="text-base font-semibold leading-6">
              Visibility after you submit
              <span className="ml-2.5 text-[14px] font-normal text-[#0A5A52]">Required</span>
            </legend>
            <p className={`mt-1 ${hintStyle}`}>Your draft is never visible to providers.</p>
            <div className="mt-3 space-y-3">
              {visibilityOptions.map((option, i) => (
                <label key={option.value} className="flex cursor-pointer gap-3.5 rounded-xl border border-[#14202B]/40 p-4 has-checked:border-[#0B6E69] has-checked:bg-[#DCEBE8]/50">
                  <input
                    {...bind("visibility")}
                    id={i === 0 ? "requirement-visibility" : undefined}
                    type="radio"
                    name="visibility"
                    value={option.value}
                    checked={draft.visibility === option.value}
                    className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#0B6E69]"
                  />
                  <span>
                    <span className="block font-semibold leading-6">{option.value}</span>
                    <span className="block text-[15px] leading-6 text-[#4A5560]">{option.text}</span>
                  </span>
                </label>
              ))}
            </div>
            {errors.visibility && <p id="requirement-visibility-error" className="mt-2 text-[14px] font-semibold text-[#B3261E]">{errors.visibility}</p>}
          </fieldset>
        )}

        {step === 3 && (
          <>
            <dl className="border-t border-[#14202B]/10">
              {review.map(([label, value, source]) => (
                <div key={label} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-b border-[#14202B]/10 py-3 leading-6 sm:grid-cols-[170px_1fr_auto]">
                  <dt className="text-[#4A5560]">{label}</dt>
                  <dd className="col-span-2 row-start-2 whitespace-pre-wrap font-medium wrap-anywhere sm:col-span-1 sm:row-start-auto">{value.trim() || "Not specified"}</dd>
                  <dd className="col-start-2 row-start-1 sm:col-start-3">
                    <button type="button" aria-label={`Edit ${label.toLowerCase()}`} onClick={() => onStep(source)} className="cursor-pointer font-semibold text-[#0A5A52] underline underline-offset-2">
                      Edit
                    </button>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="rounded-2xl bg-[#DCEBE8] px-5 py-4 text-[15px] leading-6">
              <strong className="font-semibold">This requirement has not been submitted.</strong> You need to sign in with permission
              to post. Signing in doesn’t send these details, so save your draft first if you want to keep it in this browser.
            </p>
          </>
        )}
      </div>

      <div className="mt-8 flex flex-wrap justify-end gap-2.5 border-t border-[#14202B]/10 pt-6">
        {step > 0 && (
          <button type="button" onClick={() => onStep(step - 1)} className="mr-auto h-12 cursor-pointer rounded-full px-4 text-base font-semibold text-[#0A5A52] hover:underline">
            Back
          </button>
        )}
        <button type="button" onClick={onSaveAndExit} className="h-12 cursor-pointer rounded-full border border-[#14202B]/20 px-[22px] text-base font-semibold transition-colors hover:bg-[#F5F5F2]">
          Save and exit
        </button>
        {step < steps.length - 1 ? (
          <button type="submit" className="h-12 cursor-pointer rounded-full bg-[#0B6E69] px-6 text-base font-semibold text-white transition-colors hover:bg-[#095955]">
            Continue
          </button>
        ) : (
          <Link href={SIGN_IN_URL} className="inline-flex h-12 items-center rounded-full bg-[#0B6E69] px-6 text-base font-semibold text-white transition-colors hover:bg-[#095955]">
            Sign in to submit
          </Link>
        )}
      </div>
    </form>
  );
}
