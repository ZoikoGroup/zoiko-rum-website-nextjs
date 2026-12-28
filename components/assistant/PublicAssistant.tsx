"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Logo } from "@/components/shared";
import { AlertIcon, ChevronUpIcon, CloseIcon } from "./icons";

const AssistantPanel = lazy(() => import("./AssistantPanel"));

function AssistantLoadingPanel({ onClose }: { onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-label="Zoikorum AI assistant"
      className="zkr-assistant-enter fixed inset-0 z-[80] flex h-[100dvh] w-screen max-w-[100vw] flex-col overflow-hidden bg-white shadow-[0_28px_80px_rgba(7,43,80,0.34)] lg:inset-auto lg:bottom-6 lg:right-6 lg:h-[min(780px,calc(100dvh-3rem))] lg:w-[min(1120px,calc(100vw-3rem))] lg:max-w-none lg:rounded-[28px] lg:border lg:border-[#CFE2E8]"
    >
      <header className="relative flex shrink-0 items-center justify-between gap-3 overflow-hidden bg-[linear-gradient(115deg,#075B59_0%,#0A7372_45%,#102B50_100%)] px-4 py-3 text-white">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex shrink-0 items-center rounded-xl bg-white/95 px-2 py-1.5 shadow-sm">
            <Logo size="sm" withTrademark={false} onClick={onClose} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              Zoikorum AI Concierge
            </p>
            <p className="hidden truncate text-[10px] text-white/70 lg:block">
              Professional Engagement Infrastructure
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close Zoikorum assistant"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </header>
      <div
        role="status"
        aria-live="polite"
        className="flex flex-1 flex-col items-center justify-center gap-3 bg-[#F5F8FA] px-6 text-center"
      >
        <span className="zkr-assistant-typing inline-flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#008F91]" />
          <span className="h-2 w-2 rounded-full bg-[#008F91]" />
          <span className="h-2 w-2 rounded-full bg-[#008F91]" />
        </span>
        <p className="text-sm text-slate-600">
          Preparing published guidance…
        </p>
      </div>
    </div>
  );
}

function AssistantLoadErrorPanel({ onClose }: { onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-label="Zoikorum AI assistant unavailable"
      className="zkr-assistant-enter fixed inset-0 z-[80] flex h-[100dvh] w-screen max-w-[100vw] flex-col overflow-hidden bg-white shadow-[0_28px_80px_rgba(7,43,80,0.34)] lg:inset-auto lg:bottom-6 lg:right-6 lg:h-[min(780px,calc(100dvh-3rem))] lg:w-[min(1120px,calc(100vw-3rem))] lg:max-w-none lg:rounded-[28px] lg:border lg:border-[#CFE2E8]"
    >
      <header className="relative flex shrink-0 items-center justify-between gap-3 overflow-hidden bg-[linear-gradient(115deg,#075B59_0%,#0A7372_45%,#102B50_100%)] px-4 py-3 text-white">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex shrink-0 items-center rounded-xl bg-white/95 px-2 py-1.5 shadow-sm">
            <Logo size="sm" withTrademark={false} onClick={onClose} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              Zoikorum AI Concierge
            </p>
            <p className="hidden truncate text-[10px] text-white/70 lg:block">
              Professional Engagement Infrastructure
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close Zoikorum assistant"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </header>
      <div className="flex flex-1 flex-col items-center justify-center gap-3 bg-[#F5F8FA] px-6 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-200 bg-amber-50 text-amber-700">
          <AlertIcon className="h-5 w-5" />
        </span>
        <p className="text-sm font-semibold text-[#102B50]">
          The assistant couldn&apos;t load
        </p>
        <p className="max-w-[300px] text-xs leading-5 text-slate-600">
          Published Zoikorum pages are still available. Try reopening the
          assistant or use the public pages directly.
        </p>
        <Link
          href="/how-it-works"
          onClick={onClose}
          className="inline-flex min-h-10 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#075B59,#008F91)] px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(7,91,89,0.18)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2"
        >
          Browse published pages
        </Link>
      </div>
    </div>
  );
}

type AssistantErrorBoundaryProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

class AssistantErrorBoundary extends Component<
  AssistantErrorBoundaryProps,
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error(
      "assistant_panel_load_failed",
      error instanceof Error ? error.name : "unknown",
    );
  }

  componentDidUpdate(previous: AssistantErrorBoundaryProps) {
    if (!previous.open && this.props.open && this.state.failed) {
      this.setState({ failed: false });
    }
  }

  render() {
    if (this.state.failed) {
      return this.props.open ? (
        <AssistantLoadErrorPanel onClose={this.props.onClose} />
      ) : null;
    }
    return this.props.children;
  }
}

export default function PublicAssistant() {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    window.requestAnimationFrame(() => {
      launcherRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, close]);

  function openAssistant() {
    setHasOpened(true);
    setOpen(true);
  }

  function preloadAssistantPanel() {
    void import("./AssistantPanel").catch(() => {});
  }

  return (
    <>
      {!open && (
        <button
          ref={launcherRef}
          type="button"
          onClick={openAssistant}
          onPointerEnter={preloadAssistantPanel}
          onFocus={preloadAssistantPanel}
          aria-label="Open Zoikorum AI assistant"
          aria-haspopup="dialog"
          title="Chat with the Zoikorum AI assistant"
          className="group fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-[70] flex items-center gap-2.5 rounded-2xl border border-[#D3E6EC] bg-white py-2 pl-2 pr-2.5 text-left shadow-[0_18px_44px_rgba(7,43,80,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#008F91]/40 hover:shadow-[0_22px_50px_rgba(7,91,89,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2 sm:gap-3 sm:pr-3 min-[768px]:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] min-[768px]:right-6"
        >
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center">
            <Image
              src="/icon-192.png"
              alt=""
              width={44}
              height={44}
              unoptimized
              className="h-11 w-11 rounded-2xl object-cover shadow-sm"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500"
            />
          </span>
          <span className="flex min-w-0 flex-col pr-0.5">
            <span className="truncate text-[13px] font-semibold leading-4 text-[#102B50]">
              Chat with Zoikorum
            </span>
            <span className="truncate text-[10px] leading-4 text-slate-500 sm:text-[11px]">
              Get instant answers
            </span>
          </span>
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAF6FA] text-[#075B59] transition-transform duration-200 group-hover:-translate-y-0.5"
          >
            <ChevronUpIcon className="h-3.5 w-3.5" />
          </span>
        </button>
      )}

      {hasOpened && (
        <AssistantErrorBoundary open={open} onClose={close}>
          <Suspense
            fallback={open ? <AssistantLoadingPanel onClose={close} /> : null}
          >
            <AssistantPanel open={open} onClose={close} />
          </Suspense>
        </AssistantErrorBoundary>
      )}
    </>
  );
}
