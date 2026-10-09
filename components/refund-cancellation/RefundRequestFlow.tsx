'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Check, CircleCheck } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const requestTypes = ['Cancel remaining scope', 'Cancel specific milestones', 'Pause and review', 'Refund review only'];
const reasons = ['Business need changed', 'Scope no longer required', 'Delivery concern', 'Budget change', 'Other'];
const scopeOptions = [
  { id: 'entire', label: 'Entire remaining engagement', disabled: false },
  { id: 'm3', label: 'Milestone 3 · not started', disabled: false },
  { id: 'm4', label: 'Milestone 4 · not started', disabled: false },
  { id: 'm2', label: 'Milestone 2 · accepted', disabled: true },
];
const acknowledgements = [
  { id: 'request', label: 'I understand submitting is a request, not a completed cancellation.' },
  { id: 'refund', label: 'I understand cancellation does not automatically mean a refund.' },
];
const MAX_CHARS = 600;

const fieldClass =
  'w-full h-11 px-4 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] focus:outline-2 focus:outline-[#0B6E69] text-sm text-[#0F151B]';

const Field: React.FC<{ label: string; error?: string; children: React.ReactNode }> = ({ label, error, children }) => (
  <div className="px-5 sm:px-6 py-5 border-b border-[#E6E1D8]">
    <div className="text-[#0F151B] text-sm font-medium mb-2.5">{label}</div>
    {children}
    {error && <p className="mt-2 text-[#A3302A] text-xs">{error}</p>}
  </div>
);

const ToggleChip: React.FC<{ checked: boolean; disabled?: boolean; onChange: () => void; children: React.ReactNode }> = ({
  checked,
  disabled,
  onChange,
  children,
}) => (
  <label
    className={`min-h-10 px-3.5 py-2 rounded-xl outline outline-1 outline-offset-[-1px] inline-flex items-center gap-2.5 text-sm transition-colors ${
      disabled
        ? 'outline-[#E6E1D8] text-[#9AA1A8] cursor-not-allowed'
        : checked
          ? 'bg-[#E2EFEC] outline-[#0B6E69]/60 text-[#0F3B38] cursor-pointer'
          : 'bg-white outline-[#D9D2C5] text-[#0F151B] cursor-pointer hover:bg-stone-50'
    }`}
  >
    <input type="checkbox" className="sr-only" checked={checked} disabled={disabled} onChange={onChange} />
    <span
      className={`size-4 rounded-[4px] border flex items-center justify-center shrink-0 ${
        checked ? 'bg-[#0B6E69] border-[#0B6E69]' : 'border-[#B9B2A6] bg-white'
      }`}
    >
      {checked && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
    </span>
    {children}
  </label>
);

export const RefundRequestFlow: React.FC = () => {
  const [type, setType] = useState('');
  const [scope, setScope] = useState<string[]>(['m3', 'm4']);
  const [reason, setReason] = useState('');
  const [explanation, setExplanation] = useState('');
  const [acks, setAcks] = useState<string[]>([]);
  const [attempted, setAttempted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const errors = {
    type: !type ? 'Choose a request type.' : undefined,
    scope: scope.length === 0 ? 'Select at least one affected item.' : undefined,
    reason: !reason ? 'Choose a reason category.' : undefined,
    acks: acks.length < acknowledgements.length ? 'Both acknowledgements are required.' : undefined,
  };
  const valid = !Object.values(errors).some(Boolean);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    if (valid) setSubmitted(true);
  };

  const reset = () => {
    setType('');
    setScope(['m3', 'm4']);
    setReason('');
    setExplanation('');
    setAcks([]);
    setAttempted(false);
    setSubmitted(false);
  };

  return (
    <section id="request" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Request flow"
          title="Structured fields."
          accent="No ambiguity."
          aside="Try it — validation, confirmation and the “submitted ≠ completed” distinction all work."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Demo form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] overflow-hidden"
          >
            <div className="px-5 sm:px-6 py-5 bg-[#F6F5F2] border-b border-[#E6E1D8] flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0F151B] text-lg font-semibold">Cancellation request</h3>
              <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
                Demo · Nothing is sent
              </span>
            </div>

            {submitted ? (
              <div className="px-5 sm:px-6 py-10 flex flex-col items-start gap-4">
                <CircleCheck className="w-10 h-10 text-[#0B6E69]" strokeWidth={1.5} />
                <div>
                  <div className="text-[#0F151B] text-xl font-semibold">Request submitted — not yet completed</div>
                  <p className="mt-1 text-[#5A6169] text-sm leading-6">
                    Nothing has been cancelled or refunded. The request is now being evaluated against the
                    current contract, work and payment state.
                  </p>
                </div>
                <dl className="w-full divide-y divide-dashed divide-[#E6E1D8] text-sm">
                  {[
                    ['Request ID', 'REQ-•••• (demo)'],
                    ['Type', type],
                    ['Status', 'Under evaluation'],
                    ['Next responsible actor', 'Budget owner'],
                    ['Notified', 'Professional · Budget owner'],
                  ].map(([k, v]) => (
                    <div key={k} className="py-2.5 flex justify-between gap-3">
                      <dt className="text-[#5A6169]">{k}</dt>
                      <dd className="text-[#0F151B] font-medium text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
                <button
                  type="button"
                  onClick={reset}
                  className="min-h-10 px-4 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-sm hover:bg-stone-50"
                >
                  Start over
                </button>
              </div>
            ) : (
              <>
                <Field label="Engagement">
                  <div className="px-4 py-3 bg-[#F3F1EC] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] text-sm text-[#0F151B]">
                    Finance Transformation · Contract v4 · Milestone 2 accepted
                  </div>
                </Field>

                <Field label="Request type" error={attempted ? errors.type : undefined}>
                  <select value={type} onChange={(e) => setType(e.target.value)} className={fieldClass} aria-label="Request type">
                    <option value="">Select…</option>
                    {requestTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </Field>

                <Field label="Affected scope" error={attempted ? errors.scope : undefined}>
                  <div className="flex flex-wrap gap-2">
                    {scopeOptions.map((o) => (
                      <ToggleChip
                        key={o.id}
                        checked={scope.includes(o.id)}
                        disabled={o.disabled}
                        onChange={() => setScope(toggle(scope, o.id))}
                      >
                        {o.label}
                      </ToggleChip>
                    ))}
                  </div>
                  <p className="mt-2.5 text-[#5A6169] text-xs">Accepted work is not automatically reversible.</p>
                </Field>

                <Field label="Reason category" error={attempted ? errors.reason : undefined}>
                  <select value={reason} onChange={(e) => setReason(e.target.value)} className={fieldClass} aria-label="Reason category">
                    <option value="">Select…</option>
                    {reasons.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </Field>

                <Field label="Explanation (optional)">
                  <textarea
                    value={explanation}
                    maxLength={MAX_CHARS}
                    onChange={(e) => setExplanation(e.target.value)}
                    rows={3}
                    placeholder="Context for the reviewer. Avoid unnecessary sensitive data."
                    className="w-full px-4 py-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] focus:outline-2 focus:outline-[#0B6E69] text-sm text-[#0F151B] placeholder:text-[#6B7280] resize-none"
                  />
                  <p className="mt-1.5 text-[#5A6169] text-xs">
                    {explanation.length} / {MAX_CHARS}
                  </p>
                </Field>

                <Field label="Acknowledgements" error={attempted ? errors.acks : undefined}>
                  <div className="flex flex-col items-start gap-2">
                    {acknowledgements.map((a) => (
                      <ToggleChip key={a.id} checked={acks.includes(a.id)} onChange={() => setAcks(toggle(acks, a.id))}>
                        {a.label}
                      </ToggleChip>
                    ))}
                  </div>
                </Field>

                <div className="px-5 sm:px-6 py-4 bg-[#FBFAF8] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[#5A6169] text-xs">
                    Version revalidated before submit · duplicate submits are idempotent.
                  </span>
                  <button
                    type="submit"
                    className="min-h-11 px-5 bg-[#0F151B] hover:bg-[#1E2730] rounded-[10px] text-white text-sm font-medium transition-colors"
                  >
                    Review &amp; submit
                  </button>
                </div>
              </>
            )}
          </form>

          {/* Side notes */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative h-64 sm:h-72 rounded-3xl overflow-hidden bg-stone-300">
              <Image
                src="/images/refund-cancellation/professional-cancellation-request.webp"
                alt="Two colleagues reviewing a cancellation request in a lounge"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            {[
              {
                tag: 'Before submit',
                body: 'If contract, milestone, payment, hold, dispute or approval state changed, submit is blocked and the preview refreshes.',
              },
              {
                tag: 'After submit',
                body: 'Request ID, status, next responsible actor and notifications — without invented timing.',
              },
            ].map((n) => (
              <div key={n.tag} className="p-5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
                <div className="text-[#0B6E69] text-[11px] font-mono uppercase tracking-wider mb-2">{n.tag}</div>
                <p className="text-[#0F151B] text-sm leading-6">{n.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RefundRequestFlow;
