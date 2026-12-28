"use client";

import type { Topic, TopicIcon } from "@/lib/assistant/types";
import {
  CheckIcon,
  ChevronRightIcon,
  HeadsetIcon,
  LockIcon,
  SparklesIcon,
  TopicGlyph,
} from "./icons";

type ConciergeWelcomeProps = {
  disclosure: string;
  topics: Topic[];
  allTopicsOpen: boolean;
  disabled?: boolean;
  onTopic: (topicKey: string) => void;
  onPrompt: (question: string) => void;
  onToggleAllTopics: () => void;
};

const TOPIC_CARDS: {
  topicKey: string;
  title: string;
  description: string;
  icon: TopicIcon;
}[] = [
  {
    topicKey: "platform_overview",
    title: "Platform Overview",
    description: "Discover what Zoikorum does and how it works.",
    icon: "spark",
  },
  {
    topicKey: "enterprise_discovery",
    title: "For Enterprises",
    description: "Hire and engage professionals with confidence.",
    icon: "building",
  },
  {
    topicKey: "professional_onboarding",
    title: "For Professionals",
    description: "Get verified and work with global clients.",
    icon: "briefcase",
  },
  {
    topicKey: "pricing_public",
    title: "Pricing & Plans",
    description: "Find the right plan for your needs.",
    icon: "card",
  },
  {
    topicKey: "security_privacy",
    title: "Security & Compliance",
    description: "Explore data protection, security and governance.",
    icon: "shield",
  },
  {
    topicKey: "demo",
    title: "Book a Demo",
    description: "See how Zoikorum works in action.",
    icon: "calendar",
  },
];

const POPULAR_QUESTIONS = [
  "How does Zoikorum work?",
  "How are professionals verified?",
  "Is my data secure?",
  "Compare pricing plans.",
  "What makes Zoikorum different?",
  "Can I speak to a human?",
];

const FEATURE_INDICATORS = [
  { label: "Accurate information", icon: CheckIcon },
  { label: "Private & secure", icon: LockIcon },
  { label: "Can hand over to a human specialist", icon: HeadsetIcon },
];

export default function ConciergeWelcome({
  disclosure,
  topics,
  allTopicsOpen,
  disabled = false,
  onTopic,
  onPrompt,
  onToggleAllTopics,
}: ConciergeWelcomeProps) {
  return (
    <div className="mx-auto w-full max-w-[900px] space-y-5">
      <section
        aria-labelledby="assistant-welcome-heading"
        className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(120deg,#075B59_0%,#008F91_52%,#102B50_100%)] p-5 text-white shadow-[0_16px_40px_rgba(7,91,89,0.22)] sm:p-6"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-16 h-44 w-44 rounded-full bg-cyan-300/15 blur-2xl"
        />
        <div className="relative">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85">
            <SparklesIcon className="h-3 w-3" />
            AI Concierge
          </p>
          <h3
            id="assistant-welcome-heading"
            className="mt-2.5 text-xl font-bold tracking-tight sm:text-2xl"
          >
            Zoikorum AI Concierge
          </h3>
          <p className="mt-1 text-sm font-medium text-white/90">
            Your intelligent guide to professional engagement.
          </p>
          <p className="mt-2 max-w-[540px] text-xs leading-5 text-white/75">
            Get instant answers about Zoikorum, including verification,
            contracts, payments, security, compliance and more.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {FEATURE_INDICATORS.map((feature) => {
              const Icon = feature.icon;
              return (
                <li
                  key={feature.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white/90 sm:text-[11px]"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-emerald-200" />
                  {feature.label}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="assistant-topics-heading">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3
              id="assistant-topics-heading"
              className="text-base font-semibold tracking-tight text-[#102B50] sm:text-lg"
            >
              How can I help you today?
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Choose a topic or ask a question.
            </p>
          </div>
          <button
            type="button"
            aria-expanded={allTopicsOpen}
            aria-controls="assistant-all-topics"
            onClick={onToggleAllTopics}
            className="inline-flex min-h-8 items-center gap-1 rounded-full border border-[#DCE9EE] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#075B59] shadow-sm transition-colors hover:border-[#008F91]/45 hover:bg-[#EAF6FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2"
          >
            View All Topics
            <ChevronRightIcon
              className={`h-3.5 w-3.5 transition-transform ${
                allTopicsOpen ? "rotate-90" : ""
              }`}
            />
          </button>
        </div>

        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
          {TOPIC_CARDS.map((card) => (
            <button
              key={card.topicKey}
              type="button"
              disabled={disabled}
              onClick={() => onTopic(card.topicKey)}
              className="group flex min-h-[112px] flex-col rounded-2xl border border-[#DCE9EE] bg-white p-3.5 text-left shadow-[0_4px_14px_rgba(16,43,80,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#008F91]/40 hover:shadow-[0_12px_26px_rgba(7,91,89,0.10)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="flex w-full items-start justify-between gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF6FA] text-[#008F91] transition-colors group-hover:bg-[#008F91] group-hover:text-white">
                  <TopicGlyph name={card.icon} className="h-4 w-4" />
                </span>
                <ChevronRightIcon className="h-3.5 w-3.5 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-[#008F91]" />
              </span>
              <span className="mt-2.5 block text-xs font-semibold text-[#102B50]">
                {card.title}
              </span>
              <span className="mt-1 block text-[11px] leading-5 text-slate-500">
                {card.description}
              </span>
            </button>
          ))}
        </div>

        {allTopicsOpen && (
          <div
            id="assistant-all-topics"
            className="mt-3 rounded-2xl border border-[#DCE9EE] bg-white p-3 shadow-sm"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              All topics
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {topics.map((topic) => (
                <button
                  key={topic.key}
                  type="button"
                  disabled={disabled}
                  onClick={() => onTopic(topic.key)}
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-[#DCE9EE] bg-[#F5F8FA] px-2.5 py-1 text-[11px] font-medium text-[#102B50] transition-colors hover:border-[#008F91]/40 hover:bg-[#EAF6FA] hover:text-[#075B59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <TopicGlyph name={topic.icon} className="h-3 w-3" />
                  {topic.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      <section aria-label="Popular questions">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#EAF6FA] text-[#008F91]">
            <SparklesIcon className="h-3 w-3" />
          </span>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Popular Questions
          </p>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {POPULAR_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              disabled={disabled}
              onClick={() => onPrompt(question)}
              className="group inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#DCE9EE] bg-white px-3 py-1.5 text-[11px] font-medium text-[#102B50] shadow-sm transition-all hover:border-[#008F91]/45 hover:bg-[#EAF6FA] hover:text-[#075B59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {question}
              <ChevronRightIcon className="h-3 w-3 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#008F91]" />
            </button>
          ))}
        </div>
      </section>

      <div className="flex gap-2.5 rounded-2xl border border-[#CDE6EC] bg-[#EAF6FA]/70 p-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#DCE9EE] bg-white text-[#008F91]">
          <SparklesIcon className="h-3.5 w-3.5" />
        </span>
        <div>
          <p className="text-[11px] font-semibold text-[#075B59]">
            Public-source boundary
          </p>
          <p className="mt-0.5 text-[11px] leading-5 text-slate-600">
            {disclosure}
          </p>
        </div>
      </div>
    </div>
  );
}
