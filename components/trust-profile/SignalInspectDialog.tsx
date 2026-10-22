"use client";

import { useEffect } from "react";

export type SignalStatusTone = "current" | "neutral";

export interface SignalDetail {
  title: string;
  meta: string;
  status: string;
  statusTone: SignalStatusTone;
  means: string;
  doesNotMean: string;
}

export default function SignalInspectDialog({
  signal,
  onClose,
}: {
  signal: SignalDetail | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!signal) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [signal, onClose]);

  if (!signal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(15,21,27,0.45)] p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="signal-inspect-title"
        className="w-full max-w-[480px] rounded-[22px] border border-[#E2DDD3] bg-white p-6 shadow-[0_24px_60px_-24px_rgba(15,21,27,0.45)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="signal-inspect-title"
              className="text-[18px] font-semibold leading-[27.9px] text-[#141A21]"
            >
              {signal.title}
            </h2>
            <p className="mt-1 text-[12px] leading-[16.8px] text-[#565D67]">{signal.meta}</p>
          </div>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold leading-[17px] ${
              signal.statusTone === "current"
                ? "border border-[#B9D7D2] bg-[#E1EEEB] text-[#0A6660]"
                : "border border-[#E2DDD3] text-[#565D67]"
            }`}
          >
            {signal.status}
          </span>
        </div>

        <div className="mt-5 grid gap-3">
          <div className="rounded-2xl border border-[#E2DDD3] bg-[#F6F4EF] p-4">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#6B717A]">
              Meaning
            </p>
            <p className="mt-1.5 text-[14px] leading-[20.3px] text-[#141A21]">{signal.means}</p>
          </div>
          <div className="rounded-2xl border border-[#E7D5B3] bg-[#F4EAD7] p-4">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#8A5A12]">
              What it does not mean
            </p>
            <p className="mt-1.5 text-[14px] leading-[20.3px] text-[#4A3509]">
              {signal.doesNotMean}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 inline-flex h-11 items-center justify-center rounded-[10px] bg-[#141A21] px-5 text-[14px] font-semibold text-white"
        >
          Close
        </button>
      </div>
    </div>
  );
}
