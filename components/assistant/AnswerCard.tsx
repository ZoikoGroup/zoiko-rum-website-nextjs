"use client";

import Link from "next/link";
import { useState } from "react";
import type {
  AssistantAnswer,
  FeedbackReason,
  FeedbackVote,
} from "@/lib/assistant/types";
import {
  AlertIcon,
  CheckIcon,
  ChevronRightIcon,
  FileIcon,
  SparklesIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from "./icons";
import { PlanCards } from "./PlanCards";

type AnswerCardProps = {
  answer: AssistantAnswer;
  disabled?: boolean;
  onPrompt: (prompt: string) => void;
  onFeedback: (
    answerId: string,
    vote: FeedbackVote,
    reason?: FeedbackReason,
  ) => Promise<void>;
  onNavigate?: () => void;
};

const FEEDBACK_REASONS: { value: FeedbackReason; label: string }[] = [
  { value: "incorrect", label: "Incorrect" },
  { value: "outdated", label: "Out of date" },
  { value: "unclear", label: "Unclear" },
  { value: "missing_source", label: "Missing source" },
  { value: "other", label: "Other" },
];

const PRIMARY_ACTION_CLASS =
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-transparent bg-[linear-gradient(135deg,#075B59,#008F91)] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(7,91,89,0.18)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

const SECONDARY_ACTION_CLASS =
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-[#D5E4EA] bg-white px-3.5 py-2 text-xs font-semibold text-[#102B50] transition-colors hover:border-[#008F91]/45 hover:bg-[#EAF6FA] hover:text-[#075B59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

export default function AnswerCard({
  answer,
  disabled = false,
  onPrompt,
  onFeedback,
  onNavigate,
}: AnswerCardProps) {
  const [selectedVote, setSelectedVote] = useState<FeedbackVote | null>(null);
  const [feedbackStatus, setFeedbackStatus] = useState<
    "idle" | "saving" | "saved" | "error"
  >("idle");
  const [reasonOpen, setReasonOpen] = useState(false);
  const [selectedReason, setSelectedReason] = useState<
    FeedbackReason | undefined
  >();

  const showFeedback =
    answer.state === "grounded" ||
    answer.state === "limited" ||
    answer.state === "unknown";

  async function sendFeedback(vote: FeedbackVote, reason?: FeedbackReason) {
    if (disabled || feedbackStatus === "saving") return;
    setSelectedVote(vote);
    setSelectedReason(reason);
    setFeedbackStatus("saving");

    try {
      await onFeedback(answer.id, vote, reason);
      setFeedbackStatus("saved");
      setReasonOpen(false);
    } catch {
      setFeedbackStatus("error");
    }
  }

  function handleNotHelpful() {
    if (disabled || feedbackStatus === "saving") return;
    setSelectedVote("not_helpful");
    setFeedbackStatus("idle");
    setReasonOpen(true);
  }

  return (
    <article className="rounded-2xl border border-[#DCE9EE] bg-white p-4 shadow-[0_10px_28px_rgba(7,43,80,0.06)]">
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#EAF6FA] text-[#008F91]">
          <SparklesIcon className="h-3.5 w-3.5" />
        </span>
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#008F91]">
          Zoikorum AI Concierge
        </p>
      </div>

      <h3 className="mt-2 text-[15px] font-semibold leading-6 break-words text-[#102B50]">
        {answer.title}
      </h3>
      <p className="mt-1.5 text-sm leading-6 break-words text-slate-700">
        {answer.summary}
      </p>

      {answer.intentKey === "pricing_plans" && (
        <PlanCards answer={answer} />
      )}

      {answer.paragraphs.length > 0 && (
        <div className="mt-2 space-y-2">
          {answer.paragraphs.map((paragraph, index) => (
            <p
              key={`${index}-${paragraph}`}
              className="text-sm leading-6 break-words text-slate-600"
            >
              {paragraph}
            </p>
          ))}
        </div>
      )}

      {answer.bullets && answer.bullets.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {answer.bullets.map((bullet, index) => (
            <li
              key={`${index}-${bullet}`}
              className="flex gap-2 text-sm leading-5 text-slate-600"
            >
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#008F91]" />
              <span className="min-w-0 break-words">{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {answer.caveat && (
        <div className="mt-3 flex gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5">
          <AlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p className="text-xs leading-5 break-words text-amber-900">
            {answer.caveat}
          </p>
        </div>
      )}

      {answer.actions.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {answer.actions.map((action) =>
            action.kind === "link" ? (
              isExternalHref(action.href) ? (
                <a
                  key={`${action.kind}-${action.label}-${action.href}`}
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onNavigate}
                  className={
                    action.emphasis === "primary"
                      ? PRIMARY_ACTION_CLASS
                      : SECONDARY_ACTION_CLASS
                  }
                >
                  {action.label}
                  <ChevronRightIcon className="h-3.5 w-3.5" />
                </a>
              ) : (
                <Link
                  key={`${action.kind}-${action.label}-${action.href}`}
                  href={action.href}
                  onClick={onNavigate}
                  className={
                    action.emphasis === "primary"
                      ? PRIMARY_ACTION_CLASS
                      : SECONDARY_ACTION_CLASS
                  }
                >
                  {action.label}
                  <ChevronRightIcon className="h-3.5 w-3.5" />
                </Link>
              )
            ) : (
              <button
                key={`${action.kind}-${action.label}`}
                type="button"
                disabled={disabled}
                onClick={() => onPrompt(action.prompt)}
                className={
                  action.emphasis === "primary"
                    ? PRIMARY_ACTION_CLASS
                    : SECONDARY_ACTION_CLASS
                }
              >
                {action.label}
                <ChevronRightIcon className="h-3.5 w-3.5" />
              </button>
            ),
          )}
        </div>
      )}

      {answer.sources.length > 0 && (
        <div className="mt-4 rounded-xl border border-[#DCE9EE] bg-[#F5F8FA] p-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Published sources
          </p>
          <ul className="mt-2 space-y-1">
            {answer.sources.map((source) => (
              <li key={source.id}>
                {isExternalHref(source.route) ? (
                  <a
                    href={source.route}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={source.scope}
                    onClick={onNavigate}
                    className="group flex items-center gap-2 rounded-lg px-1.5 py-1.5 text-left transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#DCE9EE] bg-white text-[#008F91]">
                      <FileIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-medium text-[#102B50]">
                        {source.title}
                      </span>
                      <span className="block truncate text-[10px] text-slate-500">
                        {source.type} · {source.route}
                      </span>
                    </span>
                    <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5" />
                  </a>
                ) : (
                  <Link
                    href={source.route}
                    title={source.scope}
                    onClick={onNavigate}
                    className="group flex items-center gap-2 rounded-lg px-1.5 py-1.5 text-left transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#DCE9EE] bg-white text-[#008F91]">
                      <FileIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-medium text-[#102B50]">
                        {source.title}
                      </span>
                      <span className="block truncate text-[10px] text-slate-500">
                        {source.type} · {source.route}
                      </span>
                    </span>
                    <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {answer.followUps.length > 0 && (
        <div className="mt-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Related questions
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {answer.followUps.map((question, index) => (
              <button
                key={`${index}-${question}`}
                type="button"
                disabled={disabled}
                onClick={() => onPrompt(question)}
                className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[#DCE9EE] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#102B50] transition-colors hover:border-[#008F91]/45 hover:bg-[#EAF6FA] hover:text-[#075B59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {question}
                <ChevronRightIcon className="h-3 w-3" />
              </button>
            ))}
          </div>
        </div>
      )}

      {showFeedback && (
        <div className="mt-4 border-t border-[#E6F0F3] pt-3">
          {feedbackStatus === "saved" ? (
            <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#075B59]">
              <CheckIcon className="h-3.5 w-3.5" />
              Thanks for the feedback.
            </p>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[11px] text-slate-500">Was this helpful?</p>
                <button
                  type="button"
                  disabled={disabled || feedbackStatus === "saving"}
                  aria-pressed={selectedVote === "helpful"}
                  onClick={() => void sendFeedback("helpful")}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                    selectedVote === "helpful"
                      ? "border-[#075B59] bg-[#075B59] text-white"
                      : "border-[#DCE9EE] bg-white text-slate-600 hover:border-[#008F91]/45 hover:text-[#075B59]"
                  }`}
                >
                  <ThumbsUpIcon className="h-3.5 w-3.5" />
                  Helpful
                </button>
                <button
                  type="button"
                  disabled={disabled || feedbackStatus === "saving"}
                  aria-pressed={selectedVote === "not_helpful"}
                  aria-expanded={reasonOpen}
                  onClick={handleNotHelpful}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                    selectedVote === "not_helpful"
                      ? "border-[#075B59] bg-[#075B59] text-white"
                      : "border-[#DCE9EE] bg-white text-slate-600 hover:border-[#008F91]/45 hover:text-[#075B59]"
                  }`}
                >
                  <ThumbsDownIcon className="h-3.5 w-3.5" />
                  Not helpful
                </button>
                {feedbackStatus === "saving" && (
                  <span className="text-[10px] text-slate-500">Sending…</span>
                )}
              </div>

              {reasonOpen && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {FEEDBACK_REASONS.map((reason) => (
                    <button
                      key={reason.value}
                      type="button"
                      disabled={disabled || feedbackStatus === "saving"}
                      onClick={() => void sendFeedback("not_helpful", reason.value)}
                      className={`min-h-8 rounded-full border px-2.5 py-1 text-[10px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                        selectedReason === reason.value
                          ? "border-[#075B59] bg-[#075B59]/10 text-[#075B59]"
                          : "border-[#DCE9EE] bg-white text-slate-500 hover:border-[#008F91]/45 hover:text-[#075B59]"
                      }`}
                    >
                      {reason.label}
                    </button>
                  ))}
                </div>
              )}

              {feedbackStatus === "error" && (
                <p role="status" className="mt-2 text-[10px] text-red-600">
                  Feedback couldn&apos;t be sent. Try again.
                </p>
              )}
            </>
          )}
        </div>
      )}
    </article>
  );
}
