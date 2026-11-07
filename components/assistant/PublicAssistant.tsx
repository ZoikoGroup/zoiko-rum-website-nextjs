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
import { AlertIcon, CloseIcon } from "./icons";

const AssistantPanel = lazy(() => import("./AssistantPanel"));

function AssistantLoadingPanel({ onClose }: { onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-label="Zoikorum AI assistant"
      className="zkr-assistant-enter fixed bottom-6 right-6 z-[80] flex h-[min(720px,calc(100dvh-3rem))] w-[420px] flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_28px_80px_rgba(7,19,27,0.35)] max-[599px]:inset-0 max-[599px]:h-[100dvh] max-[599px]:w-full max-[599px]:rounded-none max-[599px]:border-0"
    >
      <header className="flex items-center justify-between gap-3 bg-[#0B1520] px-3.5 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <Image
            src="/icon-192.png"
            alt=""
            width={36}
            height={36}
            unoptimized
            className="h-9 w-9 shrink-0 rounded-[9px] bg-white object-contain p-0.5"
          />
          <p className="text-[15px] font-semibold leading-tight">
            Zoikorum AI Concierge
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close Zoikorum assistant"
          className="flex h-10 w-10 items-center justify-center rounded-[9px] text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10D096]"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </header>
      <div
        role="status"
        aria-live="polite"
        className="flex flex-1 flex-col items-center justify-center gap-3 bg-[#F7FAF9] px-6 text-center"
      >
        <span className="zkr-assistant-typing inline-flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#0B6E69]" />
          <span className="h-2 w-2 rounded-full bg-[#0B6E69]" />
          <span className="h-2 w-2 rounded-full bg-[#0B6E69]" />
        </span>
        <p className="text-sm text-slate-600">Preparing published guidance…</p>
      </div>
    </div>
  );
}

function AssistantLoadErrorPanel({ onClose }: { onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-label="Zoikorum AI assistant unavailable"
      className="zkr-assistant-enter fixed bottom-6 right-6 z-[80] flex h-[min(720px,calc(100dvh-3rem))] w-[420px] flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_28px_80px_rgba(7,19,27,0.35)] max-[599px]:inset-0 max-[599px]:h-[100dvh] max-[599px]:w-full max-[599px]:rounded-none max-[599px]:border-0"
    >
      <header className="flex items-center justify-between gap-3 bg-[#0B1520] px-3.5 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <Image
            src="/icon-192.png"
            alt=""
            width={36}
            height={36}
            unoptimized
            className="h-9 w-9 shrink-0 rounded-[9px] bg-white object-contain p-0.5"
          />
          <p className="text-[15px] font-semibold leading-tight">
            Zoikorum AI Concierge
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close Zoikorum assistant"
          className="flex h-10 w-10 items-center justify-center rounded-[9px] text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10D096]"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </header>
      <div className="flex flex-1 flex-col items-center justify-center gap-3 bg-[#F7FAF9] px-6 text-center">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-200 bg-amber-50 text-amber-700">
          <AlertIcon className="h-5 w-5" />
        </span>
        <p className="text-sm font-semibold text-[#0B1520]">
          The assistant couldn&apos;t load
        </p>
        <p className="max-w-[280px] text-xs leading-5 text-slate-600">
          Published Zoikorum pages are still available. Try reopening the
          assistant or use the public pages directly.
        </p>
        <Link
          href="/how-it-works"
          onClick={onClose}
          className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#10D096] bg-[#10D096] px-4 py-2 text-xs font-semibold text-[#0B1520] transition-colors hover:border-[#0B6E69] hover:bg-[#0B6E69] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E69] focus-visible:ring-offset-2"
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
          className="group fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-[70] flex min-h-14 items-center gap-2.5 rounded-full bg-[#1e293b] px-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(16,24,40,0.28)] transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-[#0f172a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10D096] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1922] min-[600px]:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] min-[600px]:right-6 min-[600px]:pl-2.5 min-[600px]:pr-5"
        >
          <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
            <Image
              src="/icon-192.png"
              alt=""
              width={26}
              height={26}
              unoptimized
              className="block h-[26px] w-[26px] object-contain"
            />
          </span>
          <span className="hidden min-[600px]:inline">Chat with Zoikorum</span>
        </button>
      )}

      {hasOpened && (
        <AssistantErrorBoundary open={open} onClose={close}>
          <Suspense
            fallback={
              open ? <AssistantLoadingPanel onClose={close} /> : null
            }
          >
            <AssistantPanel open={open} onClose={close} />
          </Suspense>
        </AssistantErrorBoundary>
      )}
    </>
  );
}
