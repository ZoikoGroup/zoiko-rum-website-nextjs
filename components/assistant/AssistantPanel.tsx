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
} from "@/lib/assistant/types";
import AnswerCard from "./AnswerCard";
import ConciergeSidebar from "./ConciergeSidebar";
import ConciergeWelcome from "./ConciergeWelcome";
import {
  AlertIcon,
  ArrowDownIcon,
  ClockIcon,
  CloseIcon,
  ExpandIcon,
  FileIcon,
  MenuIcon,
  MicIcon,
  MinusIcon,
  SendIcon,
  SettingsIcon,
  SparklesIcon,
  VolumeOffIcon,
  VolumeOnIcon,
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
  const timeout = window.setTimeout(() => controller.abort(), 28_000);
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
  if (
    (error instanceof DOMException || error instanceof Error) &&
    error.name === "AbortError"
  ) {
    return "The answer took too long. Please try again.";
  }

  if (error instanceof AssistantRequestError && error.message) {
    return error.message;
  }

  return "I couldn't reach the assistant. Check your connection and try again, or use a published page.";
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

type SpeechRecognitionEventLike = {
  results?: Array<Array<{ transcript?: string }>>;
  error?: string;
};

type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: SpeechRecognitionEventLike) => void) | null;
};

function getSpeechRecognitionCtor(): (new () => SpeechRecognitionLike) | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition || w.webkitSpeechRecognition) as
    | (new () => SpeechRecognitionLike)
    | undefined;
}

const MALE_VOICE_PATTERN =
  /\b(?:male|man|daniel|david|alex|george|oliver|james|ryan|liam|noah|ethan|ben|leo|jack|owen|isiah|aiden|lucas|mateo|theodore|charlie|alexander|john|william|benjamin|christopher|eric|roger|steffan|thomas|arthur|brian|mark|guy|peter|richard|tom)\b/i;
const FEMALE_VOICE_PATTERN =
  /\b(?:female|woman|serena|katie|sonia|libby|hazel|fiona|samantha|karen|moira|victoria|aria|jenny|emma|olivia|isabella|grace|chloe|ella|mila|mia|ava|nora|ruby|scarlett|zoe|alice|amelia|luna|june|julia|stella|aurora|vivi|hana|zira|susan|allison|joanna|salli|kimberly|nicole|amy|emily|shelley)\b/i;

function voiceName(voice: unknown): string {
  return String((voice as { name?: string } | null)?.name ?? "");
}

function voiceLang(voice: unknown): string {
  return String((voice as { lang?: string } | null)?.lang ?? "").toLowerCase();
}

function isUkVoice(voice: unknown): boolean {
  return (
    voiceLang(voice) === "en-gb" ||
    /uk|united kingdom|british/i.test(voiceName(voice))
  );
}

function isFemaleVoice(voice: unknown): boolean {
  const name = voiceName(voice);
  if (MALE_VOICE_PATTERN.test(name)) return false;
  return FEMALE_VOICE_PATTERN.test(name);
}

function isEnglishVoice(voice: unknown): boolean {
  return (
    /^en([-_]|$)/i.test(voiceLang(voice)) ||
    /english/i.test(voiceName(voice))
  );
}

function pickSpeechVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined") return null;
  const synth = window.speechSynthesis;
  if (!synth) return null;
  const voices = synth.getVoices() as SpeechSynthesisVoice[];
  if (voices.length === 0) return null;

  const nonMaleVoices = voices.filter(
    (voice) => !MALE_VOICE_PATTERN.test(voiceName(voice)),
  );

  const preferenceGroups = [
    voices.filter((voice) => isUkVoice(voice) && isFemaleVoice(voice)),
    nonMaleVoices.filter((voice) => isUkVoice(voice)),
    voices.filter((voice) => isUkVoice(voice)),
    voices.filter((voice) => isEnglishVoice(voice) && isFemaleVoice(voice)),
    nonMaleVoices.filter((voice) => isEnglishVoice(voice)),
    voices.filter((voice) => isEnglishVoice(voice)),
    nonMaleVoices,
    voices,
  ];

  for (const group of preferenceGroups) {
    if (group.length > 0) {
      // Prefer an on-device voice so replies also work offline or when remote
      // speech services are blocked.
      return group.find((voice) => voice.localService) ?? group[0];
    }
  }
  return null;
}

let selectedSpeechVoice: SpeechSynthesisVoice | null = null;

function loadSpeechVoices(): () => void {
  if (typeof window === "undefined") return () => {};
  const synth = window.speechSynthesis;
  if (!synth) return () => {};
  const select = () => {
    const picked = pickSpeechVoice();
    if (picked) selectedSpeechVoice = picked;
  };
  select();
  synth.addEventListener("voiceschanged", select);
  return () => synth.removeEventListener("voiceschanged", select);
}

function cleanSpeechText(text: string): string {
  return text
    .replace(/<[^>]*>/g, " ")
    .replace(/https?:\/\/\S+/gi, " ")
    .replace(/[^\p{L}\p{N} ,' .!?£-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function answerToSpeechText(answer: AssistantAnswer): string {
  const parts: string[] = [];
  if (answer.summary) parts.push(answer.summary);
  if (answer.paragraphs) parts.push(...answer.paragraphs);
  if (answer.bullets) parts.push(...answer.bullets);
  return parts.join(" ");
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
  const [isListening, setIsListening] = useState(false);
  const [speechStatus, setSpeechStatus] = useState<string | null>(null);
  const [voiceMuted, setVoiceMuted] = useState(false);
  const [voiceToast, setVoiceToast] = useState<string | null>(null);
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("new");
  const [allTopicsOpen, setAllTopicsOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const speechStatusTimerRef = useRef<number | null>(null);
  const voiceToastTimerRef = useRef<number | null>(null);
  const speechTimerRef = useRef<number | null>(null);
  const voiceMutedRef = useRef(false);
  const recognitionFailedRef = useRef(false);
  const manualStopRef = useRef(false);
  const recognitionGotResultRef = useRef(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sessionRef = useRef<string | null>(null);
  const sessionPromiseRef = useRef<Promise<string> | null>(null);
  const regionRef = useRef<RegionCode>("GLOBAL");
  const pendingRef = useRef(false);
  const openRef = useRef(open);
  openRef.current = open;
  const submitRef = useRef<(input: RetryPayload) => void>(() => {});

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
    const media = window.matchMedia("(max-width: 1023px)");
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
    setMobileNavOpen(false);
    setAllTopicsOpen(false);
    setSourcesOpen(false);
    setMinimized(false);
    setMaximized(false);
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
    const element = textareaRef.current;
    if (!element) return;
    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, 112)}px`;
  }, [draft, open]);

  useEffect(() => {
    regionRef.current = region;
  }, [region]);

  useEffect(() => {
    const removeVoiceListener = loadSpeechVoices();
    return () => {
      removeVoiceListener();
      if (speechTimerRef.current) {
        window.clearTimeout(speechTimerRef.current);
        speechTimerRef.current = null;
      }
      if (speechStatusTimerRef.current) {
        window.clearTimeout(speechStatusTimerRef.current);
        speechStatusTimerRef.current = null;
      }
      if (voiceToastTimerRef.current) {
        window.clearTimeout(voiceToastTimerRef.current);
        voiceToastTimerRef.current = null;
      }
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors when the recogniser is already stopped.
        }
        recognitionRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!open) {
      if (speechTimerRef.current) {
        window.clearTimeout(speechTimerRef.current);
        speechTimerRef.current = null;
      }
      if (speechStatusTimerRef.current) {
        window.clearTimeout(speechStatusTimerRef.current);
        speechStatusTimerRef.current = null;
      }
      if (voiceToastTimerRef.current) {
        window.clearTimeout(voiceToastTimerRef.current);
        voiceToastTimerRef.current = null;
      }
      setSpeechStatus(null);
      setVoiceToast(null);
      setIsListening(false);
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors when the recogniser is already stopped.
        }
        recognitionRef.current = null;
      }
    }
    return () => {
      if (speechTimerRef.current) {
        window.clearTimeout(speechTimerRef.current);
        speechTimerRef.current = null;
      }
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors when the recogniser is already stopped.
        }
        recognitionRef.current = null;
      }
    };
  }, [open]);

  const welcomeSpokenRef = useRef(false);
  useEffect(() => {
    if (open && !welcomeSpokenRef.current && messages.length === 0) {
      welcomeSpokenRef.current = true;
      speakText(
        "Hello! I'm the Zoikorum assistant. Ask me anything about Zoikorum.",
      );
    }
  }, [open, messages.length]);

  function handleScroll() {
    const element = scrollRef.current;
    if (!element) return;

    const next =
      element.scrollHeight - element.scrollTop - element.clientHeight < 96;
    setIsNearBottom((current) => (current === next ? current : next));
  }

  function showSpeechStatus(message: string, clearAfter: number) {
    setSpeechStatus(message);
    if (speechStatusTimerRef.current) {
      window.clearTimeout(speechStatusTimerRef.current);
    }
    speechStatusTimerRef.current = window.setTimeout(() => {
      setSpeechStatus(null);
    }, clearAfter);
  }

  function setupRecognition() {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return;
    const recognition = new Ctor();
    recognition.lang = "en-GB";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => {
      recognitionFailedRef.current = false;
      manualStopRef.current = false;
      recognitionGotResultRef.current = false;
      if (!openRef.current) {
        try {
          recognition.stop();
        } catch {
          // Ignore stop errors when the recogniser is already stopped.
        }
        return;
      }
      setIsListening(true);
      showSpeechStatus("🎙️ Listening… speak now", 30000);
    };
    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      if (!openRef.current) return;
      const result = event?.results?.[0]?.[0];
      const transcript = result?.transcript
        ? String(result.transcript).trim().slice(0, MAX_MESSAGE_CHARS)
        : "";
      if (transcript) {
        recognitionGotResultRef.current = true;
        showSpeechStatus(`✅ Heard: "${transcript}"`, 3000);
        void submitRef.current({ text: transcript });
      }
    };
    recognition.onend = () => {
      const wasManualStop = manualStopRef.current;
      manualStopRef.current = false;
      if (!openRef.current) return;
      setIsListening(false);
      if (recognitionFailedRef.current) {
        recognitionFailedRef.current = false;
        return;
      }
      if (speechStatusTimerRef.current) {
        window.clearTimeout(speechStatusTimerRef.current);
        speechStatusTimerRef.current = null;
      }
      if (wasManualStop && !recognitionGotResultRef.current) {
        setSpeechStatus(null);
        return;
      }
      speechStatusTimerRef.current = window.setTimeout(() => {
        setSpeechStatus(null);
      }, 3000);
    };
    recognition.onerror = (event: SpeechRecognitionEventLike) => {
      if (manualStopRef.current) {
        manualStopRef.current = false;
        return;
      }
      recognitionFailedRef.current = true;
      if (!openRef.current) return;
      setIsListening(false);
      showSpeechStatus(
        event?.error === "no-speech"
          ? "No speech detected."
          : `Mic error: ${event?.error ?? "unknown"}`,
        3500,
      );
    };
    recognitionRef.current = recognition;
  }

  function stopListening() {
    const recognition = recognitionRef.current;
    if (!recognition) return;
    try {
      manualStopRef.current = true;
      recognition.stop();
    } catch {
      manualStopRef.current = false;
      // Ignore stop errors when the recogniser is already stopped.
    }
  }

  function toggleMic() {
    if (pendingRef.current || clearing) return;
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      showSpeechStatus("Speech not supported in this browser.", 3000);
      return;
    }
    if (isListening) {
      stopListening();
      return;
    }
    try {
      if (!recognitionRef.current) setupRecognition();
      recognitionRef.current?.start();
    } catch {
      showSpeechStatus("Mic busy — try again.", 3500);
    }
  }

  function speakText(text: string) {
    if (voiceMutedRef.current || !openRef.current) return;
    if (typeof window === "undefined") return;
    if (typeof SpeechSynthesisUtterance === "undefined") return;
    const synth = window.speechSynthesis;
    if (!synth) return;
    const cleaned = cleanSpeechText(text);
    if (!cleaned) return;

    if (!selectedSpeechVoice) {
      selectedSpeechVoice = pickSpeechVoice();
    }

    const utterance = new SpeechSynthesisUtterance(cleaned);
    if (selectedSpeechVoice) utterance.voice = selectedSpeechVoice;
    utterance.lang = "en-GB";
    utterance.rate = 0.9;
    utterance.pitch = 1.06;

    // Chrome can swallow a new utterance if it is queued in the same tick as
    // cancel(), so cancel first and speak on the next task.
    synth.cancel();
    if (speechTimerRef.current) {
      window.clearTimeout(speechTimerRef.current);
    }
    speechTimerRef.current = window.setTimeout(() => {
      try {
        if (synth.paused) synth.resume();
        synth.speak(utterance);
      } catch {
        // Ignore speech failures; the transcript is still available.
      }
    }, 80);
  }

  function toggleMute() {
    const next = !voiceMutedRef.current;
    voiceMutedRef.current = next;
    setVoiceMuted(next);
    if (next) {
      if (speechTimerRef.current) {
        window.clearTimeout(speechTimerRef.current);
        speechTimerRef.current = null;
      }
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    }
    setVoiceToast(next ? "🔇 Voice muted" : "🔊 Voice on");
    if (voiceToastTimerRef.current) {
      window.clearTimeout(voiceToastTimerRef.current);
    }
    voiceToastTimerRef.current = window.setTimeout(() => {
      setVoiceToast(null);
    }, 2200);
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
    setSourcesOpen(false);

    stopListening();
    setIsListening(false);
    if (speechTimerRef.current) {
      window.clearTimeout(speechTimerRef.current);
      speechTimerRef.current = null;
    }
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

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
      speakText(answerToSpeechText(response.answer));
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

  submitRef.current = (input) => {
    void submit(input);
  };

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
    setActiveNav("new");
    setSourcesOpen(false);
    setMobileNavOpen(false);
    void submit({ text: value });
  }

  function handleComposerKeyDown(
    event: ReactKeyboardEvent<HTMLTextAreaElement>,
  ) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  function handleTopicKey(topicKey: string) {
    setActiveNav(topicKey);
    setSettingsOpen(false);
    setClearConfirm(false);
    setMobileNavOpen(false);
    setAllTopicsOpen(false);
    setSourcesOpen(false);
    void submit({ topicKey });
  }

  function handlePrompt(prompt: string) {
    setActiveNav("new");
    setSettingsOpen(false);
    setClearConfirm(false);
    setMobileNavOpen(false);
    setAllTopicsOpen(false);
    setSourcesOpen(false);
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
    setMobileNavOpen(false);

    if (messages.length === 0) {
      setActiveNav("new");
      setClearConfirm(false);
      textareaRef.current?.focus();
      return;
    }

    setClearConfirm(true);
  }

  async function clearConversation() {
    if (clearing) return;

    const sessionId = sessionRef.current;
    stopListening();
    setIsListening(false);
    if (speechTimerRef.current) {
      window.clearTimeout(speechTimerRef.current);
      speechTimerRef.current = null;
    }
    if (speechStatusTimerRef.current) {
      window.clearTimeout(speechStatusTimerRef.current);
      speechStatusTimerRef.current = null;
    }
    if (voiceToastTimerRef.current) {
      window.clearTimeout(voiceToastTimerRef.current);
      voiceToastTimerRef.current = null;
    }
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setSpeechStatus(null);
    setVoiceToast(null);
    setClearing(true);
    setMessages([]);
    setDraft("");
    setSensitiveWarning(null);
    setClearError(null);
    setClearConfirm(false);
    setSettingsOpen(false);
    setActiveNav("new");
    setMobileNavOpen(false);
    setAllTopicsOpen(false);
    setSourcesOpen(false);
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
    setMinimized(false);
    setSettingsOpen((current) => !current);
    setClearConfirm(false);
  }

  function handleNavSelect(id: string) {
    setMobileNavOpen(false);
    if (id === "new") {
      requestNewChat();
      return;
    }
    handleTopicKey(id);
  }

  function toggleMinimize() {
    setMinimized((current) => !current);
    setMobileNavOpen(false);
    setAllTopicsOpen(false);
    setSourcesOpen(false);
  }

  function toggleMaximize() {
    if (minimized) {
      setMinimized(false);
      return;
    }
    setMaximized((current) => !current);
    setMobileNavOpen(false);
  }

  function handleLinkNavigate() {
    setMobileNavOpen(false);
    onClose();
  }

  if (!open) return null;

  const shellSizeClass = minimized
    ? "max-lg:inset-x-0 max-lg:bottom-0 max-lg:top-auto max-lg:h-auto max-lg:w-screen max-lg:max-w-[100vw] max-lg:rounded-b-none max-lg:rounded-t-[24px] lg:bottom-6 lg:right-6 lg:h-auto lg:w-[460px] lg:rounded-[24px]"
    : maximized
      ? "inset-0 h-[100dvh] w-screen max-w-[100vw] rounded-none lg:inset-3 lg:h-auto lg:w-auto lg:max-w-none lg:rounded-[24px]"
      : "inset-0 h-[100dvh] w-screen max-w-[90vw] rounded-none lg:inset-auto lg:bottom-6 lg:right-6 lg:h-[min(600px,calc(100dvh-3rem))] lg:w-[min(800px,calc(100vw-3rem))] lg:max-w-none lg:rounded-[24px]";

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal={isMobile ? true : undefined}
      aria-labelledby="assistant-title"
      tabIndex={-1}
      className={`zkr-assistant-enter fixed z-[80] flex flex-col overflow-hidden border-0 bg-white shadow-[0_28px_80px_rgba(7,43,80,0.34)] transition-[height,width,border-radius] duration-200 focus-visible:outline-none lg:border lg:border-[#CFE2E8] ${shellSizeClass}`}
    >
      {voiceToast && (
        <div
          role="status"
          className="absolute left-1/2 top-2 z-50 -translate-x-1/2 rounded-full border border-[#DCE9EE] bg-white px-3 py-1.5 text-[11px] font-medium text-[#102B50] shadow-md"
        >
          {voiceToast}
        </div>
      )}

      <header className="relative z-30 flex shrink-0 items-center justify-between gap-2.5 overflow-hidden bg-[linear-gradient(115deg,#075B59_0%,#0A7372_45%,#102B50_100%)] px-3 py-2.5 text-white sm:px-4 lg:py-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-1/3 h-32 w-32 rounded-full bg-cyan-300/10 blur-2xl"
        />

        <div className="relative flex min-w-0 flex-1 items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMinimized(false);
              setMobileNavOpen((current) => !current);
            }}
            aria-label={
              mobileNavOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={mobileNavOpen}
            aria-controls="assistant-mobile-sidebar"
            title="Menu"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/90 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 lg:hidden shadow-sm"
          >
            <MenuIcon className="h-4 w-4" />
          </button>

          <span className="flex shrink-0 items-center rounded-xl bg-white/95 px-2 py-1.5 shadow-sm">
            <Logo
              size="sm"
              withTrademark={false}
              onClick={handleLinkNavigate}
              className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#075B59]"
            />
          </span>

          <div className="min-w-0">
            <h2
              id="assistant-title"
              className="truncate text-[13px] font-semibold tracking-tight text-white sm:text-sm"
            >
              Zoikorum AI Concierge
            </h2>
            <p className="mt-0.5 hidden truncate text-[10px] leading-4 text-white/70 lg:block">
              Professional Engagement Infrastructure
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[10px] leading-4 text-emerald-100 lg:hidden">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
              </span>
              <span className="truncate">AI Assistant Online</span>
            </p>
          </div>

          <div className="ml-3 hidden min-w-0 items-center gap-2.5 lg:flex">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium text-emerald-100">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
              </span>
              AI Assistant Online
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap text-[10px] text-white/70">
              <ClockIcon className="h-3.5 w-3.5 shrink-0" />
              Typical response time: under 30s
            </span>
          </div>
        </div>

        <div className="relative flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={toggleMute}
            aria-label="Mute voice / Unmute voice"
            aria-pressed={voiceMuted}
            title={voiceMuted ? "Unmute voice" : "Mute voice"}
            className="flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2 text-[10px] font-semibold text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            {voiceMuted ? (
              <VolumeOffIcon className="h-4 w-4" />
            ) : (
              <VolumeOnIcon className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">
              {voiceMuted ? "Voice off" : "Voice on"}
            </span>
          </button>
          <button
            type="button"
            onClick={toggleSettings}
            aria-label="Assistant settings"
            aria-expanded={settingsOpen}
            aria-controls="assistant-settings"
            title="Settings"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            <SettingsIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={toggleMinimize}
            aria-label={
              minimized
                ? "Restore Zoikorum assistant"
                : "Minimize Zoikorum assistant"
            }
            aria-pressed={minimized}
            title={minimized ? "Restore" : "Minimize"}
            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 lg:flex"
          >
            {minimized ? (
              <ExpandIcon className="h-4 w-4" />
            ) : (
              <MinusIcon className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleMaximize}
            aria-label={
              maximized
                ? "Restore assistant size"
                : "Expand Zoikorum assistant"
            }
            aria-pressed={maximized}
            title={maximized ? "Restore size" : "Expand"}
            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 lg:flex"
          >
            <ExpandIcon className="h-4 w-4" />
          </button>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close Zoikorum assistant"
            title="Close"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
      </header>

      {!minimized && (
        <div className="flex min-h-0 flex-1">
          <aside
            aria-label="Assistant sidebar"
            className="hidden w-[248px] shrink-0 flex-col border-r border-[#DCE9EE] bg-white lg:flex xl:w-[264px]"
          >
            <ConciergeSidebar
              activeId={activeNav}
              disabled={pending || clearing}
              onSelect={handleNavSelect}
              onLinkNavigate={handleLinkNavigate}
            />
          </aside>

          {mobileNavOpen && (
            <div className="absolute inset-0 z-40 flex lg:hidden">
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileNavOpen(false)}
                className="absolute inset-0 bg-[#102B50]/45 backdrop-blur-[2px]"
              />
              <aside
                id="assistant-mobile-sidebar"
                aria-label="Assistant navigation"
                className="relative z-10 flex h-full w-[84%] max-w-[310px] flex-col bg-white shadow-[16px_0_40px_rgba(7,43,80,0.22)]"
              >
                <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#DCE9EE] bg-[linear-gradient(120deg,#075B59,#102B50)] px-3 py-3 text-white">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="flex shrink-0 items-center rounded-lg bg-white/95 px-2 py-1">
                      <Logo
                        size="sm"
                        withTrademark={false}
                        onClick={handleLinkNavigate}
                      />
                    </span>
                    <span className="truncate text-xs font-semibold">
                      Zoikorum AI Concierge
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileNavOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                </div>
                <ConciergeSidebar
                  activeId={activeNav}
                  disabled={pending || clearing}
                  onSelect={handleNavSelect}
                  onLinkNavigate={handleLinkNavigate}
                />
              </aside>
            </div>
          )}

          <main className="relative flex min-h-0 min-w-0 flex-1 flex-col bg-[#F5F8FA]">
            {settingsOpen && (
              <div
                id="assistant-settings"
                className="shrink-0 border-b border-[#DCE9EE] bg-[#EAF6FA] px-4 py-3 sm:px-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#102B50]">
                      Guidance settings
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-slate-600">
                      Region selection tailors public guidance. It does not
                      confirm availability, eligibility, fees, or local
                      requirements.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(false)}
                    aria-label="Close settings"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#DCE9EE] bg-white text-slate-500 transition-colors hover:text-[#075B59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]"
                  >
                    <CloseIcon className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-3 grid gap-2 sm:grid-cols-[minmax(0,240px)_1fr] sm:items-end">
                  <div>
                    <label
                      htmlFor="assistant-region"
                      className="block text-[11px] font-medium text-slate-600"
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
                      className="mt-1 min-h-11 w-full rounded-xl border border-[#C9DCE3] bg-white px-3 text-sm text-[#102B50] focus:border-[#008F91] focus:outline-none focus:ring-2 focus:ring-[#008F91]/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
                    >
                      {bootstrap.assistant.regions.map((item) => (
                        <option key={item.code} value={item.code}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <p className="text-[11px] leading-5 text-slate-500 sm:pb-1">
                    Language: {languageLabel} · Read-only public guidance
                  </p>
                </div>

                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
                  <Link
                    href={bootstrap.links.privacy}
                    onClick={handleLinkNavigate}
                    className="font-medium text-[#075B59] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]"
                  >
                    Privacy center
                  </Link>
                  <Link
                    href={bootstrap.links.dataProtection}
                    onClick={handleLinkNavigate}
                    className="font-medium text-[#075B59] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]"
                  >
                    Data protection
                  </Link>
                  <Link
                    href={bootstrap.links.status}
                    onClick={handleLinkNavigate}
                    className="font-medium text-[#075B59] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]"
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
                className="shrink-0 border-b border-amber-200 bg-amber-50 px-4 py-3 sm:px-5"
              >
                <p className="text-xs leading-5 text-amber-900">
                  Clear this conversation from this tab? The visible messages
                  will be removed and matching cached answers will be cleared.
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
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#F5F8FA] px-3.5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#008F91] sm:px-5 sm:py-5"
              >
                <p className="sr-only" role="status" aria-live="polite">
                  {announcement}
                </p>

                {bootstrapWarning && (
                  <div
                    role="status"
                    className="mx-auto mb-3 flex max-w-[900px] gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2"
                  >
                    <AlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" />
                    <p className="text-[11px] leading-5 text-sky-900">
                      Live topic updates could not load. Built-in published
                      topics still work, and the site pages remain available.
                    </p>
                  </div>
                )}

                {messages.length === 0 ? (
                  <ConciergeWelcome
                    disclosure={bootstrap.assistant.disclosure}
                    topics={bootstrap.topics}
                    allTopicsOpen={allTopicsOpen}
                    disabled={pending || clearing}
                    onTopic={handleTopicKey}
                    onPrompt={handlePrompt}
                    onToggleAllTopics={() =>
                      setAllTopicsOpen((current) => !current)
                    }
                  />
                ) : (
                  <div className="mx-auto w-full max-w-[860px] space-y-3.5">
                    {messages.map((message) => {
                      if (message.role === "user") {
                        return (
                          <div key={message.id} className="flex justify-end">
                            <div className="max-w-[86%] min-w-0 rounded-2xl rounded-br-md bg-[linear-gradient(135deg,#075B59,#008F91)] px-3.5 py-2.5 text-sm leading-5 break-words whitespace-pre-wrap text-white shadow-[0_8px_20px_rgba(7,91,89,0.18)]">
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
                              <p className="mt-1 text-[11px] leading-5 break-words text-red-800">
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
                              onClick={handleLinkNavigate}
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
                        <div className="max-w-[85%] rounded-2xl border border-[#DCE9EE] bg-white px-3.5 py-3 shadow-[0_8px_24px_rgba(7,43,80,0.06)]">
                          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#008F91]">
                            <span className="flex h-5 w-5 items-center justify-center rounded-lg bg-[#EAF6FA]">
                              <SparklesIcon className="h-3 w-3" />
                            </span>
                            Zoikorum AI Concierge
                          </p>
                          <p className="mt-1.5 flex items-center gap-2 text-[11px] text-slate-500">
                            <span
                              className="zkr-assistant-typing inline-flex gap-1"
                              aria-hidden="true"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-[#008F91]" />
                              <span className="h-1.5 w-1.5 rounded-full bg-[#008F91]" />
                              <span className="h-1.5 w-1.5 rounded-full bg-[#008F91]" />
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
                  className="absolute bottom-3 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#DCE9EE] bg-white px-3 py-1.5 text-[11px] font-medium text-slate-600 shadow-md transition-colors hover:border-[#008F91]/45 hover:text-[#075B59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]"
                >
                  <ArrowDownIcon className="h-3.5 w-3.5" />
                  Jump to latest
                </button>
              )}
            </div>

            <footer className="relative shrink-0 border-t border-[#DCE9EE] bg-white px-3.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:px-5">
              {sensitiveWarning && (
                <div
                  role="alert"
                  className="mb-2 flex gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2"
                >
                  <AlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                  <p className="text-[11px] leading-5 break-words text-red-800">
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
                      onClick={handleLinkNavigate}
                      className="font-semibold underline underline-offset-2 hover:text-amber-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                    >
                      Visit the privacy center
                    </Link>
                    .
                  </p>
                </div>
              )}

              {sourcesOpen && (
                <div className="mb-2 rounded-xl border border-[#DCE9EE] bg-[#F5F8FA] p-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Published sources
                    </p>
                    <button
                      type="button"
                      onClick={() => setSourcesOpen(false)}
                      aria-label="Close sources"
                      className="flex h-6 w-6 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-white hover:text-[#075B59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]"
                    >
                      <CloseIcon className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <Link
                      href="/how-it-works"
                      onClick={handleLinkNavigate}
                      className="inline-flex min-h-7 items-center gap-1 rounded-full border border-[#DCE9EE] bg-white px-2.5 py-1 text-[10px] font-medium text-[#075B59] transition-colors hover:border-[#008F91]/40 hover:bg-[#EAF6FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]"
                    >
                      <FileIcon className="h-3 w-3" />
                      How Zoikorum works
                    </Link>
                    <Link
                      href={bootstrap.links.trust}
                      onClick={handleLinkNavigate}
                      className="inline-flex min-h-7 items-center gap-1 rounded-full border border-[#DCE9EE] bg-white px-2.5 py-1 text-[10px] font-medium text-[#075B59] transition-colors hover:border-[#008F91]/40 hover:bg-[#EAF6FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]"
                    >
                      <FileIcon className="h-3 w-3" />
                      Trust framework
                    </Link>
                    <Link
                      href={bootstrap.links.privacy}
                      onClick={handleLinkNavigate}
                      className="inline-flex min-h-7 items-center gap-1 rounded-full border border-[#DCE9EE] bg-white px-2.5 py-1 text-[10px] font-medium text-[#075B59] transition-colors hover:border-[#008F91]/40 hover:bg-[#EAF6FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]"
                    >
                      <FileIcon className="h-3 w-3" />
                      Privacy center
                    </Link>
                    <Link
                      href={bootstrap.links.dataProtection}
                      onClick={handleLinkNavigate}
                      className="inline-flex min-h-7 items-center gap-1 rounded-full border border-[#DCE9EE] bg-white px-2.5 py-1 text-[10px] font-medium text-[#075B59] transition-colors hover:border-[#008F91]/40 hover:bg-[#EAF6FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]"
                    >
                      <FileIcon className="h-3 w-3" />
                      Data protection
                    </Link>
                    <Link
                      href={bootstrap.links.status}
                      onClick={handleLinkNavigate}
                      className="inline-flex min-h-7 items-center gap-1 rounded-full border border-[#DCE9EE] bg-white px-2.5 py-1 text-[10px] font-medium text-[#075B59] transition-colors hover:border-[#008F91]/40 hover:bg-[#EAF6FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]"
                    >
                      <FileIcon className="h-3 w-3" />
                      Service status
                    </Link>
                  </div>
                </div>
              )}

              <form
                onSubmit={handleComposerSubmit}
                className="flex items-end gap-1.5 rounded-2xl border border-[#C9DCE3] bg-[#F5F8FA] p-1.5 pl-3 transition-colors focus-within:border-[#008F91] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#008F91]/15"
              >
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
                  placeholder="Type your question about Zoikorum..."
                  className="max-h-28 min-h-10 flex-1 resize-none bg-transparent py-2 text-base leading-6 text-[#102B50] placeholder:text-slate-400 focus:outline-none sm:text-sm"
                />
                <button
                  type="button"
                  onClick={toggleMic}
                  disabled={pending || clearing}
                  aria-label="Voice input"
                  aria-pressed={isListening}
                  title={
                    isListening ? "Stop voice input" : "Start voice input"
                  }
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 ${
                    isListening
                      ? "listening border-[#008F91] bg-[#EAF6FA] text-[#075B59]"
                      : "border-[#DCE9EE] bg-white text-[#075B59] hover:border-[#008F91]/45 hover:bg-[#EAF6FA]"
                  }`}
                >
                  <MicIcon className="h-4 w-4" />
                </button>
                <button
                  type="submit"
                  disabled={pending || clearing || !draft.trim()}
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#075B59,#008F91)] text-white shadow-[0_6px_16px_rgba(7,91,89,0.24)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-none disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
                >
                  <SendIcon className="h-4 w-4" />
                </button>
              </form>

              {speechStatus && (
                <p
                  role="status"
                  className="mt-1.5 text-[11px] leading-4 text-slate-500"
                >
                  {speechStatus}
                </p>
              )}

              <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[10px] leading-4 text-slate-400">
                <span>
                  AI Assistant may make mistakes.{" "}
                  <button
                    type="button"
                    onClick={() => setSourcesOpen((current) => !current)}
                    aria-expanded={sourcesOpen}
                    className="rounded-sm font-semibold text-[#075B59] underline-offset-2 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]"
                  >
                    View sources.
                  </button>
                </span>
                <span className="whitespace-nowrap">
                  {draft.length > 0
                    ? `${draft.length}/${MAX_MESSAGE_CHARS}`
                    : "Public guidance only · no account access"}
                </span>
              </div>
            </footer>
          </main>
        </div>
      )}
    </div>
  );
}
