"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { Logo } from "@/components/shared";
import {
  FALLBACK_BOOTSTRAP,
  MAX_MESSAGE_CHARS,
  getRegionLabel,
} from "@/lib/assistant/config";
import {
  detectSensitiveInput,
  getSensitiveWarning,
} from "@/lib/assistant/safety";
import type {
  AssistantAnswer,
  BootstrapPayload,
  FeedbackReason,
  FeedbackVote,
  MessageResponse,
  RegionCode,
  Topic,
} from "@/lib/assistant/types";
import AnswerCard from "./AnswerCard";
import {
  AlertIcon,
  ArrowDownIcon,
  ChevronRightIcon,
  CloseIcon,
  PlusIcon,
  SendIcon,
  SettingsIcon,
  SparklesIcon,
  TopicGlyph,
} from "./icons";

type AssistantPanelProps = {
  open: boolean;
  onClose: () => void;
};

type RetryPayload = {
  text?: string;
  topicKey?: string;
};

type ChatMessage =
  | {
      id: string;
      role: "user";
      text: string;
      createdAt: string;
    }
  | {
      id: string;
      role: "assistant";
      answer: AssistantAnswer;
      createdAt: string;
    }
  | {
      id: string;
      role: "error";
      text: string;
      retry: RetryPayload;
      createdAt: string;
    };

const ASSISTANT_BASE = "/public/assistant/v1";
const SESSION_STORAGE_KEY = "zkr-assistant-session";

function createClientId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

class AssistantRequestError extends Error {
  readonly code?: string;
  readonly status?: number;

  constructor(message: string, code?: string, status?: number) {
    super(message);
    this.name = "AssistantRequestError";
    this.code = code;
    this.status = status;
  }
}

function readError(data: unknown): { message?: string; code?: string } {
  if (!data || typeof data !== "object" || !("error" in data)) {
    return {};
  }

  const error = (data as { error?: unknown }).error;
  if (!error || typeof error !== "object") {
    return {};
  }

  const message = (error as { message?: unknown }).message;
  const code = (error as { code?: unknown }).code;

  return {
    message: typeof message === "string" ? message : undefined,
    code: typeof code === "string" ? code : undefined,
  };
}

async function requestJson<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 15_000);
  const headers = new Headers(init?.headers);

  if (init?.body) {
    headers.set("Content-Type", "application/json");
  }

  try {
    const response = await fetch(`${ASSISTANT_BASE}${path}`, {
      ...init,
      headers,
      cache: "no-store",
      signal: controller.signal,
    });
    const data: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      const error = readError(data);
      throw new AssistantRequestError(
        error.message ?? "The request could not be completed.",
        error.code,
        response.status,
      );
    }

    return data as T;
  } finally {
    window.clearTimeout(timeout);
  }
}

function isInvalidSessionError(error: unknown): boolean {
  return (
    error instanceof AssistantRequestError &&
    (error.code === "INVALID_SESSION" ||
      error.code === "SESSION_EXPIRED" ||
      error.code === "SESSION_NOT_FOUND")
  );
}

function toUserErrorMessage(error: unknown): string {
  if (error instanceof DOMException && error.name === "AbortError") {
    return "The answer took too long. Please try again.";
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "I couldn't load an answer. Please try again or use a published page.";
}

function getFocusableElements(panel: HTMLElement): HTMLElement[] {
  return Array.from(
    panel.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter(
    (element) =>
      element.getClientRects().length > 0 &&
      element.getAttribute("aria-hidden") !== "true",
  );
}

export default function AssistantPanel({
  open,
  onClose,
}: AssistantPanelProps) {
  const [bootstrap, setBootstrap] =
    useState<BootstrapPayload>(FALLBACK_BOOTSTRAP);
  const [bootstrapWarning, setBootstrapWarning] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [pendingText, setPendingText] = useState("");
  const [sensitiveWarning, setSensitiveWarning] = useState<string | null>(null);
  const [region, setRegion] = useState<RegionCode>("GLOBAL");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [clearConfirm, setClearConfirm] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [clearError, setClearError] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [isNearBottom, setIsNearBottom] = useState(true);

  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sessionRef = useRef<string | null>(null);
  const sessionPromiseRef = useRef<Promise<string> | null>(null);
  const regionRef = useRef<RegionCode>("GLOBAL");
  const pendingRef = useRef(false);

  const welcomeTopics = bootstrap.topics.filter((topic) =>
    bootstrap.welcomeTopicKeys.includes(topic.key),
  );
  const navTopics = bootstrap.topics.filter((topic) => topic.nav);
  const languageLabel =
    bootstrap.assistant.supportedLocales[0]?.label ?? "English (US)";

  const scrollToLatest = useCallback(
    (behavior: ScrollBehavior = "smooth") => {
      const element = scrollRef.current;
      if (!element) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      element.scrollTo({
        top: element.scrollHeight,
        behavior: reduced ? "auto" : behavior,
      });
      setIsNearBottom(true);
    },
    [],
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 599px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (saved && /^pa_[0-9a-f-]{36}$/i.test(saved)) {
        sessionRef.current = saved;
      }
    } catch {
      sessionRef.current = null;
    }
  }, []);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const data = await requestJson<BootstrapPayload>("/bootstrap");
        if (active) {
          setBootstrap(data);
          setBootstrapWarning(false);
        }
      } catch {
        if (active) setBootstrapWarning(true);
      }
    };

    void load();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (open) return;

    setSettingsOpen(false);
    setClearConfirm(false);
    setSensitiveWarning(null);
  }, [open]);

  useEffect(() => {
    if (!open || !isMobile) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open, isMobile]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !isMobile) return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusable = getFocusableElements(panel);
      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;
      const activeInside =
        activeElement instanceof Node && panel.contains(activeElement);

      if (event.shiftKey) {
        if (!activeInside || activeElement === first) {
          event.preventDefault();
          last.focus();
        }
        return;
      }

      if (!activeInside || activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, isMobile]);

  useEffect(() => {
    if (!open) return;

    setIsNearBottom(true);
    const frame = window.requestAnimationFrame(() =>
      scrollToLatest("auto"),
    );

    return () => window.cancelAnimationFrame(frame);
  }, [open, scrollToLatest]);

  useEffect(() => {
    if (!open || !isNearBottom) return;

    const frame = window.requestAnimationFrame(() =>
      scrollToLatest("smooth"),
    );

    return () => window.cancelAnimationFrame(frame);
  }, [open, messages, pending, isNearBottom, scrollToLatest]);

  useEffect(() => {
    regionRef.current = region;
  }, [region]);

  function handleScroll() {
    const element = scrollRef.current;
    if (!element) return;

    const next =
      element.scrollHeight - element.scrollTop - element.clientHeight < 96;
    setIsNearBottom((current) => (current === next ? current : next));
  }

  function resetSession() {
    sessionRef.current = null;
    sessionPromiseRef.current = null;
    try {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Session identifiers remain memory-only when storage is unavailable.
    }
  }

  async function ensureSession(): Promise<string> {
    if (sessionRef.current) return sessionRef.current;

    if (!sessionPromiseRef.current) {
      sessionPromiseRef.current = requestJson<{ sessionId: string }>(
        "/sessions",
        {
          method: "POST",
          body: JSON.stringify({
            locale: "en-US",
            region: regionRef.current,
          }),
        },
      )
        .then((data) => {
          sessionRef.current = data.sessionId;
          try {
            window.sessionStorage.setItem(
              SESSION_STORAGE_KEY,
              data.sessionId,
            );
          } catch {
            return data.sessionId;
          }
          return data.sessionId;
        })
        .finally(() => {
          sessionPromiseRef.current = null;
        });
    }

    return sessionPromiseRef.current;
  }

  async function submit(
    input: RetryPayload,
    options?: {
      appendUser?: boolean;
      retryMessageId?: string;
    },
  ) {
    if (pendingRef.current || clearing) return;

    const text = (input.text ?? "").trim();
    const topic = input.topicKey
      ? bootstrap.topics.find((item) => item.key === input.topicKey)
      : undefined;

    if (!text && !topic) return;

    if (text) {
      const sensitive = detectSensitiveInput(text);
      if (sensitive) {
        setSensitiveWarning(getSensitiveWarning(sensitive));
        setAnnouncement("Remove sensitive information before sending.");
        return;
      }
    }

    setSensitiveWarning(null);
    setClearError(null);
    setSettingsOpen(false);
    setClearConfirm(false);

    if (options?.retryMessageId) {
      setMessages((current) =>
        current.filter((message) => message.id !== options.retryMessageId),
      );
    }

    if (options?.appendUser !== false) {
      const userText = text || topic?.sampleQuestion || "Tell me about this topic";
      setMessages((current) => [
        ...current,
        {
          id: `cm_${createClientId()}`,
          role: "user",
          text: userText,
          createdAt: new Date().toISOString(),
        },
      ]);
      window.requestAnimationFrame(() => scrollToLatest("smooth"));
    }

    pendingRef.current = true;
    setPending(true);
    setPendingText(text || topic?.label || "this topic");
    setAnnouncement("Checking published information.");
    setIsNearBottom(true);

    const clientMessageId = `cm_${createClientId()}`;
    const sendMessage = (sessionId: string) =>
      requestJson<MessageResponse>("/messages", {
        method: "POST",
        body: JSON.stringify({
          sessionId,
          clientMessageId,
          text: text || undefined,
          topicKey: input.topicKey,
          locale: "en-US",
          region: regionRef.current,
        }),
      });

    try {
      let response: MessageResponse;

      try {
        response = await sendMessage(await ensureSession());
      } catch (error) {
        if (!isInvalidSessionError(error)) throw error;
        resetSession();
        response = await sendMessage(await ensureSession());
      }

      setMessages((current) => [
        ...current,
        {
          id: response.answer.id,
          role: "assistant",
          answer: response.answer,
          createdAt: response.timestamp,
        },
      ]);
      setAnnouncement(`Answer ready: ${response.answer.title}.`);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: `err_${createClientId()}`,
          role: "error",
          text: toUserErrorMessage(error),
          retry: input,
          createdAt: new Date().toISOString(),
        },
      ]);
      setAnnouncement(
        "The assistant couldn't load an answer. You can retry.",
      );
    } finally {
      pendingRef.current = false;
      setPending(false);
      setPendingText("");
    }
  }

  function handleComposerSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = draft.trim();
    if (!value || pendingRef.current || clearing) return;

    const sensitive = detectSensitiveInput(value);
    if (sensitive) {
      setSensitiveWarning(getSensitiveWarning(sensitive));
      setAnnouncement("Remove sensitive information before sending.");
      textareaRef.current?.focus();
      return;
    }

    setDraft("");
    void submit({ text: value });
  }

  function handleComposerKeyDown(
    event: ReactKeyboardEvent<HTMLTextAreaElement>,
  ) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  function handleTopic(topic: Topic) {
    setSettingsOpen(false);
    setClearConfirm(false);
    void submit({ topicKey: topic.key });
  }

  function handlePrompt(prompt: string) {
    setSettingsOpen(false);
    setClearConfirm(false);
    void submit({ text: prompt });
  }

  function handleRetry(message: Extract<ChatMessage, { role: "error" }>) {
    setClearConfirm(false);
    void submit(message.retry, {
      appendUser: false,
      retryMessageId: message.id,
    });
  }

  async function handleFeedback(
    answerId: string,
    vote: FeedbackVote,
    reason?: FeedbackReason,
  ) {
    const sessionId = await ensureSession();
    await requestJson("/feedback", {
      method: "POST",
      body: JSON.stringify({
        sessionId,
        answerId,
        vote,
        reason,
      }),
    });
  }

  function requestNewChat() {
    if (pendingRef.current || clearing) return;

    setSettingsOpen(false);

    if (messages.length === 0) {
      setClearConfirm(false);
      textareaRef.current?.focus();
      return;
    }

    setClearConfirm(true);
  }

  async function clearConversation() {
    if (clearing) return;

    const sessionId = sessionRef.current;
    setClearing(true);
    setMessages([]);
    setDraft("");
    setSensitiveWarning(null);
    setClearError(null);
    setClearConfirm(false);
    setSettingsOpen(false);
    setIsNearBottom(true);
    setAnnouncement("Clearing conversation.");

    sessionRef.current = null;
    try {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // The local view is still cleared even if storage is unavailable.
    }

    let serverClearFailed = false;

    if (sessionId) {
      try {
        await requestJson(
          `/sessions/${encodeURIComponent(sessionId)}/clear`,
          {
            method: "POST",
            body: JSON.stringify({}),
          },
        );
      } catch {
        serverClearFailed = true;
      }
    }

    setClearing(false);

    if (serverClearFailed) {
      setClearError(
        "This conversation was cleared on this device, but the service cache clear could not be confirmed.",
      );
      setAnnouncement(
        "Conversation cleared on this device. The service cache clear could not be confirmed.",
      );
    } else {
      setClearError(null);
      setAnnouncement("Conversation cleared.");
    }

    window.setTimeout(() => textareaRef.current?.focus(), 30);
  }

  function toggleSettings() {
    setSettingsOpen((current) => !current);
    setClearConfirm(false);
  }

  function handleLinkNavigate() {
    if (isMobile) onClose();
  }

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal={isMobile ? true : undefined}
      aria-labelledby="assistant-title"
      tabIndex={-1}
      className="zkr-assistant-enter fixed bottom-6 right-6 z-[80] flex h-[min(720px,calc(100dvh-3rem))] w-[420px] flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_28px_80px_rgba(7,19,27,0.35)] focus-visible:outline-none max-[599px]:inset-0 max-[599px]:h-[100dvh] max-[599px]:w-full max-[599px]:rounded-none max-[599px]:border-0"
    >
      <header className="flex shrink-0 items-center justify-between gap-3 bg-[#0B1520] px-3.5 py-3 text-white">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#10D096] text-[#0B1520]">
            <span aria-hidden="true" className="zkr-brand-symbol h-4 w-4" />
          </span>
          <div className="min-w-0">
            <Logo
              size="sm"
              withTrademark={false}
              className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10D096] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1520]"
            />
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#10D096]">
              {bootstrap.assistant.descriptor}
            </p>
            <h2 id="assistant-title" className="sr-only">
              {bootstrap.assistant.name}
            </h2>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={toggleSettings}
            aria-label="Assistant settings"
            aria-expanded={settingsOpen}
            aria-controls="assistant-settings"
            title="Settings"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10D096]"
          >
            <SettingsIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={requestNewChat}
            disabled={pending || clearing}
            aria-label="Start a new conversation"
            title="New conversation"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10D096] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <PlusIcon className="h-4 w-4" />
          </button>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close Zoikorum assistant"
            title="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10D096]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
      </header>

      <nav
        aria-label="Assistant topics"
        className="no-scrollbar flex shrink-0 gap-1.5 overflow-x-auto border-b border-slate-100 bg-white px-3.5 py-2"
      >
        {navTopics.map((topic) => (
          <button
            key={topic.key}
            type="button"
            disabled={pending || clearing}
            onClick={() => handleTopic(topic)}
            className="shrink-0 rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-600 transition-colors hover:border-[#0B6E69]/40 hover:bg-[#10D096]/5 hover:text-[#0B6E69] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E69] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {topic.label}
          </button>
        ))}
      </nav>

      {settingsOpen && (
        <div
          id="assistant-settings"
          className="shrink-0 border-b border-slate-200 bg-slate-50 px-3.5 py-3"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#0B1520]">
                Guidance settings
              </p>
              <p className="mt-1 text-[11px] leading-5 text-slate-500">
                Region selection tailors public guidance. It does not confirm
                availability, eligibility, fees, or local requirements.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              aria-label="Close settings"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:text-[#0B6E69] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E69]"
            >
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
          </div>

          <label
            htmlFor="assistant-region"
            className="mt-3 block text-[11px] font-medium text-slate-600"
          >
            Region
          </label>
          <select
            id="assistant-region"
            value={region}
            disabled={pending || clearing}
            onChange={(event) => {
              const next = event.target.value as RegionCode;
              setRegion(next);
              regionRef.current = next;
              setAnnouncement(
                `Region set to ${getRegionLabel(next)}. Region choice does not confirm availability.`,
              );
            }}
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700 focus:border-[#0B6E69] focus:outline-none focus:ring-2 focus:ring-[#0B6E69]/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
          >
            {bootstrap.assistant.regions.map((item) => (
              <option key={item.code} value={item.code}>
                {item.label}
              </option>
            ))}
          </select>

          <p className="mt-2 text-[11px] text-slate-500">
            Language: {languageLabel} · Read-only public guidance
          </p>

          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
            <Link
              href={bootstrap.links.privacy}
              onClick={handleLinkNavigate}
              className="font-medium text-[#0B6E69] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E69]"
            >
              Privacy center
            </Link>
            <Link
              href={bootstrap.links.dataProtection}
              onClick={handleLinkNavigate}
              className="font-medium text-[#0B6E69] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E69]"
            >
              Data protection
            </Link>
            <Link
              href={bootstrap.links.status}
              onClick={handleLinkNavigate}
              className="font-medium text-[#0B6E69] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E69]"
            >
              Service status
            </Link>
          </div>
        </div>
      )}

      {clearConfirm && (
        <div
          role="group"
          aria-label="Confirm clear conversation"
          className="shrink-0 border-b border-amber-200 bg-amber-50 px-3.5 py-3"
        >
          <p className="text-xs leading-5 text-amber-900">
            Clear this conversation from this tab? The visible messages will be
            removed and matching cached answers will be cleared.
          </p>
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              disabled={clearing}
              onClick={() => void clearConversation()}
              className="min-h-9 rounded-full border border-amber-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-amber-900 transition-colors hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:opacity-50"
            >
              {clearing ? "Clearing…" : "Clear conversation"}
            </button>
            <button
              type="button"
              disabled={clearing}
              onClick={() => setClearConfirm(false)}
              className="min-h-9 rounded-full border border-transparent px-3 py-1.5 text-[11px] font-medium text-amber-900 transition-colors hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:opacity-50"
            >
              Keep conversation
            </button>
          </div>
        </div>
      )}

      <div className="relative flex min-h-0 flex-1 flex-col">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          tabIndex={0}
          aria-label="Conversation"
          className="flex-1 overflow-y-auto overscroll-contain bg-[#F7FAF9] px-3.5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B6E69]"
        >
          <p className="sr-only" role="status" aria-live="polite">
            {announcement}
          </p>

          {bootstrapWarning && (
            <div
              role="status"
              className="mb-3 flex gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2"
            >
              <AlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" />
              <p className="text-[11px] leading-5 text-sky-900">
                Live topic updates could not load. Built-in published topics
                still work, and the site pages remain available.
              </p>
            </div>
          )}

          {messages.length === 0 ? (
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0B6E69]">
                  Public guidance
                </p>
                <h3 className="mt-1 text-lg font-semibold leading-6 text-[#0B1520]">
                  How can I help?
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Ask about the platform, professionals, trust, contracts,
                  payments, pricing, or support routes.
                </p>
              </div>

              <div className="grid gap-2 min-[420px]:grid-cols-2">
                {welcomeTopics.map((topic) => (
                  <button
                    key={topic.key}
                    type="button"
                    disabled={pending || clearing}
                    onClick={() => handleTopic(topic)}
                    className="group flex min-h-[108px] flex-col items-start gap-2 rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-sm transition-colors hover:border-[#0B6E69]/40 hover:bg-[#10D096]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E69] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#10D096]/30 bg-[#10D096]/10 text-[#0B6E69]">
                      <TopicGlyph name={topic.icon} className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-semibold leading-5 text-[#0B1520]">
                      {topic.cardTitle}
                    </span>
                    <span className="text-[11px] leading-5 text-slate-500">
                      {topic.cardDescription}
                    </span>
                  </button>
                ))}
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Try asking
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {bootstrap.quickQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      disabled={pending || clearing}
                      onClick={() => handlePrompt(question)}
                      className="inline-flex min-h-9 items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-600 transition-colors hover:border-[#0B6E69]/40 hover:bg-[#10D096]/5 hover:text-[#0B6E69] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E69] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {question}
                      <ChevronRightIcon className="h-3 w-3" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#10D096]/20 bg-[#10D096]/5 p-3">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0B6E69]">
                  <SparklesIcon className="h-3.5 w-3.5" />
                  Public-source boundary
                </p>
                <p className="mt-1 text-[11px] leading-5 text-slate-600">
                  {bootstrap.assistant.disclosure}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((message) => {
                if (message.role === "user") {
                  return (
                    <div key={message.id} className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#0B6E69] px-3.5 py-2.5 text-sm leading-5 text-white shadow-sm">
                        {message.text}
                      </div>
                    </div>
                  );
                }

                if (message.role === "assistant") {
                  return (
                    <AnswerCard
                      key={message.id}
                      answer={message.answer}
                      disabled={pending || clearing}
                      onPrompt={handlePrompt}
                      onFeedback={handleFeedback}
                      onNavigate={handleLinkNavigate}
                    />
                  );
                }

                return (
                  <div
                    key={message.id}
                    role="alert"
                    className="rounded-2xl border border-red-200 bg-red-50 p-3"
                  >
                    <div className="flex gap-2">
                      <AlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                      <div>
                        <p className="text-xs font-semibold text-red-900">
                          I couldn&apos;t load an answer
                        </p>
                        <p className="mt-1 text-[11px] leading-5 text-red-800">
                          {message.text}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleRetry(message)}
                        disabled={pending || clearing}
                        className="min-h-9 rounded-full border border-red-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-red-800 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-50"
                      >
                        Retry
                      </button>
                      <Link
                        href="/how-it-works"
                        className="inline-flex min-h-9 items-center rounded-full px-3 py-1.5 text-[11px] font-medium text-red-800 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                      >
                        Browse published pages
                      </Link>
                    </div>
                  </div>
                );
              })}

              {pending && (
                <div className="flex justify-start">
                  <div className="rounded-2xl border border-slate-200 bg-white px-3.5 py-3 shadow-sm">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0B6E69]">
                      Zoikorum AI assistant
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-[11px] text-slate-500">
                      <span
                        className="zkr-assistant-typing inline-flex gap-1"
                        aria-hidden="true"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0B6E69]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0B6E69]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0B6E69]" />
                      </span>
                      Checking published information…
                    </p>
                    {pendingText && (
                      <p className="mt-1 max-w-[260px] truncate text-[10px] text-slate-400">
                        {pendingText}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {!isNearBottom && (
          <button
            type="button"
            onClick={() => scrollToLatest("smooth")}
            className="absolute bottom-3 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-600 shadow-md transition-colors hover:border-[#0B6E69]/40 hover:text-[#0B6E69] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E69]"
          >
            <ArrowDownIcon className="h-3.5 w-3.5" />
            Jump to latest
          </button>
        )}
      </div>

      <div className="shrink-0 border-t border-slate-200 bg-white px-3.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
        <p className="mb-2 text-[10px] leading-4 text-slate-500">
          AI-assisted guidance from published pages. Not a decision, quote,
          verification, or payment instruction.
        </p>

        {sensitiveWarning && (
          <div
            role="alert"
            className="mb-2 flex gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2"
          >
            <AlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
            <p className="text-[11px] leading-5 text-red-800">
              {sensitiveWarning}
            </p>
          </div>
        )}

        {clearError && (
          <div
            role="alert"
            className="mb-2 flex gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2"
          >
            <AlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p className="text-[11px] leading-5 text-amber-900">
              {clearError}{" "}
              <Link
                href="/privacy-center"
                className="font-semibold underline underline-offset-2 hover:text-amber-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
              >
                Visit the privacy center
              </Link>
              .
            </p>
          </div>
        )}

        <form onSubmit={handleComposerSubmit} className="flex items-end gap-2">
          <label htmlFor="assistant-message" className="sr-only">
            Ask the Zoikorum assistant
          </label>
          <textarea
            ref={textareaRef}
            id="assistant-message"
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
              if (sensitiveWarning) setSensitiveWarning(null);
            }}
            onKeyDown={handleComposerKeyDown}
            disabled={clearing}
            maxLength={MAX_MESSAGE_CHARS}
            rows={1}
            enterKeyHint="send"
            placeholder="Ask about Zoikorum…"
            className="max-h-28 min-h-11 flex-1 resize-none rounded-2xl border border-slate-300 bg-white px-3 py-2.5 text-base leading-6 text-slate-800 shadow-sm placeholder:text-slate-400 focus:border-[#0B6E69] focus:outline-none focus:ring-2 focus:ring-[#0B6E69]/20 sm:text-sm"
          />
          <button
            type="submit"
            disabled={pending || clearing || !draft.trim()}
            aria-label="Send message"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#10D096] bg-[#10D096] text-[#0B1520] shadow-[0_0_20px_rgba(16,208,150,0.2)] transition-colors hover:border-[#0B6E69] hover:bg-[#0B6E69] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E69] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:shadow-none"
          >
            <SendIcon className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] text-slate-400">
          <span>Public guidance only · no account access</span>
          <span>
            {draft.length > 0
              ? `${draft.length}/${MAX_MESSAGE_CHARS}`
              : languageLabel}
          </span>
        </div>
      </div>
    </div>
  );
}


