import { randomUUID } from "node:crypto";
import { ASSISTANT_DISCLOSURE, getRegionLabel, getTopic } from "./config";
import {
  getAnswerSpec,
  getRegionNote,
  type AnswerSpec,
} from "./content";
import {
  detectIndividualStatusRequest,
  detectPrivateRecordRequest,
  detectPromptInjection,
  detectSensitiveInput,
} from "./safety";
import { getSources } from "./sources";
import type {
  AssistantAnswer,
  AnswerState,
  RegionCode,
} from "./types";

export type AssistantTurn = {
  normalizedIntent: string;
  answerState: AnswerState;
  answer: AssistantAnswer;
};

type KeywordRule = {
  key: string;
  priority: number;
  patterns: { pattern: RegExp; weight: number }[];
};

const KEYWORDS: Record<string, { terms: string[]; priority: number }> = {
  platform_overview: {
    terms: [
      "how does zoikorum work",
      "what is zoikorum",
      "what does zoikorum do",
      "platform overview",
      "how it works",
      "professional services platform",
      "engagement lifecycle",
      "key features",
      "platform features",
    ],
    priority: 10,
  },
  company_about: {
    terms: [
      "about zoikorum",
      "tell me about zoikorum",
      "who is zoikorum",
      "where is zoikorum",
      "headquarters",
      "about us",
    ],
    priority: 12,
  },
  enterprise_discovery: {
    terms: [
      "hire a professional",
      "hire someone",
      "find a professional",
      "find professionals",
      "find an expert",
      "engage a professional",
      "post a requirement",
      "requirement brief",
      "compare professionals",
      "compare providers",
      "shortlist",
      "choose a professional",
      "enterprise",
      "organization",
      "organisation",
      "buyer",
      "vendor",
      "supplier",
      "sourcing",
    ],
    priority: 20,
  },
  professional_onboarding: {
    terms: [
      "become a professional",
      "become a zoikorum professional",
      "join as a professional",
      "join zoikorum",
      "professional membership",
      "professional tiers",
      "professional",
      "professionals",
      "find work",
      "apply",
      "sign up",
      "signup",
      "register",
      "membership",
      "membership options",
      "onboarding",
      "publish my profile",
    ],
    priority: 25,
  },
  trust_contracts_payments: {
    terms: [
      "trust contracts and payments",
      "trust contracts and protected payments",
      "trust and payments",
      "contracts and protected payments",
      "how do trust",
      "from verification to payment",
    ],
    priority: 28,
  },
  trust_verification: {
    terms: [
      "verification",
      "verified",
      "verify",
      "professional verification",
      "professionals verified",
      "professionals certified",
      "background check",
      "credential",
      "certified professional",
      "professional certified",
      "trust signal",
      "eligibility",
      "standing",
    ],
    priority: 35,
  },
  contracts_milestones: {
    terms: [
      "contract",
      "contracts",
      "statement of work",
      "statements of work",
      "sow",
      "milestone",
      "milestones",
      "deliverable",
      "acceptance",
      "approval",
      "approvals",
      "change order",
      "change request",
      "amend",
      "amendment",
      "changes after",
    ],
    priority: 40,
  },
  protected_payments: {
    terms: [
      "payment protection",
      "protected payment",
      "protected payments",
      "escrow",
      "milestone funding",
      "funds",
      "funded",
      "release",
      "payout",
      "payment",
      "payment held",
      "funding",
      "money safe",
    ],
    priority: 45,
  },
  funding_states: {
    terms: [
      "funding initiated",
      "funding confirmed",
      "funding state",
      "payment state",
      "difference between funding",
      "initiated and confirmed",
      "funds confirmed",
      "funds initiated",
    ],
    priority: 44,
  },
  pricing_public: {
    terms: [
      "pricing",
      "price",
      "cost",
      "fee",
      "fees",
      "billing",
      "plan",
      "plans",
      "charge",
      "quote",
      "how much",
    ],
    priority: 50,
  },
  refunds_cancellation: {
    terms: [
      "refund",
      "refunds",
      "money back",
      "cancel",
      "cancellation",
      "refund and cancellation",
    ],
    priority: 55,
  },
  disputes_public: {
    terms: [
      "dispute",
      "disputes",
      "disputed",
      "mediation",
      "arbitration",
      "contested",
      "complaint",
      "conflict",
      "milestone is disputed",
    ],
    priority: 60,
  },
  security_privacy: {
    terms: [
      "security",
      "privacy",
      "privacy request",
      "privacy rights",
      "data request",
      "data protection",
      "gdpr",
      "encryption",
      "confidential",
      "data",
      "compliance",
      "compliant",
      "vulnerability",
      "incident",
      "penetration",
    ],
    priority: 65,
  },
  security_certification: {
    terms: [
      "certification",
      "certifications",
      "soc 2",
      "soc2",
      "iso 27001",
      "iso",
      "audit",
      "audited",
      "assurance",
      "certified",
    ],
    priority: 70,
  },
  support_handoff: {
    terms: [
      "support",
      "customer service",
      "contact support",
      "speak to someone",
      "human agent",
      "ticket",
      "help me",
      "report a concern",
      "report a security issue",
      "report a vulnerability",
      "responsible disclosure",
    ],
    priority: 75,
  },
  procurement_rfp: {
    terms: [
      "procurement",
      "procurement teams",
      "procurement pack",
      "rfp",
      "security questionnaire",
      "vendor assessment",
      "due diligence",
      "procurement materials",
    ],
    priority: 80,
  },
  demo: {
    terms: [
      "request a demo",
      "book a demo",
      "demo",
      "book a call",
      "meeting",
      "sales",
      "schedule",
    ],
    priority: 85,
  },
  service_status: {
    terms: [
      "service status",
      "status page",
      "system status",
      "outage",
      "service health",
      "is the site down",
      "down",
    ],
    priority: 90,
  },
  ai_use: {
    terms: [
      "this assistant",
      "are you ai",
      "what can you do",
      "what can this assistant do",
      "what can't you do",
      "do you train",
      "do you use my data",
      "how do you work",
      "chatbot",
      "ai assistant",
      "ai use",
    ],
    priority: 95,
  },
  languages_regions: {
    terms: [
      "language",
      "languages",
      "languages and regions",
      "locale",
      "region",
      "regions",
      "country",
      "countries",
      "spanish",
      "french",
      "german",
      "international",
    ],
    priority: 100,
  },
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const KEYWORD_RULES: KeywordRule[] = Object.entries(KEYWORDS).map(
  ([key, config]) => ({
    key,
    priority: config.priority,
    patterns: config.terms.map((term) => ({
      pattern: new RegExp(`\\b${escapeRegExp(term)}\\b`, "i"),
      weight: term.includes(" ") ? 3 : 1,
    })),
  }),
);

function scoreIntents(text: string): { key: string; score: number }[] {
  const normalizedText = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return KEYWORD_RULES.map((rule) => {
    let score = 0;
    for (const item of rule.patterns) {
      if (item.pattern.test(text) || item.pattern.test(normalizedText)) {
        score += item.weight;
      }
    }
    return { key: rule.key, score, priority: rule.priority };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.priority - a.priority);
}

function buildAnswer(
  spec: AnswerSpec,
  intentKey: string,
  region: RegionCode,
  state?: AnswerState,
): AssistantAnswer {
  const regionNote = spec.regional ? getRegionNote(region) : undefined;
  const caveat = [spec.caveat, regionNote].filter(Boolean).join(" ");

  return {
    id: `ans_${randomUUID()}`,
    state: state ?? spec.state ?? "grounded",
    intentKey,
    title: spec.title,
    summary: spec.summary,
    paragraphs: spec.paragraphs,
    bullets: spec.bullets,
    caveat: caveat || undefined,
    sources: getSources(spec.sourceIds),
    actions: spec.actions,
    followUps: spec.followUps,
    disclosure: ASSISTANT_DISCLOSURE,
  };
}

function buildSpecial(
  intentKey: string,
  region: RegionCode,
): AssistantTurn | undefined {
  const spec = getAnswerSpec(intentKey);
  if (!spec) return undefined;

  return {
    normalizedIntent: intentKey,
    answerState: spec.state ?? "grounded",
    answer: buildAnswer(spec, intentKey, region),
  };
}

function normalizeQuestion(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function filterFollowUps(
  answer: AssistantAnswer,
  question: string,
): AssistantAnswer {
  const normalizedQuestion = normalizeQuestion(question);
  if (!normalizedQuestion) return answer;

  return {
    ...answer,
    followUps: answer.followUps.filter(
      (followUp) => normalizeQuestion(followUp) !== normalizedQuestion,
    ),
  };
}

function isGreeting(text: string): boolean {
  return /^(?:hi|hello|hey|good morning|good afternoon|good evening|hi there|hello there)[!. ]*$/i.test(
    text.trim(),
  );
}

function isThanks(text: string): boolean {
  return /^(?:thanks|thank you|thanks a lot|thank you very much|appreciate it|much appreciated)[!. ]*$/i.test(
    text.trim(),
  );
}

function isAmbiguousOnboarding(text: string): boolean {
  const isGenericStart =
    /\b(?:get started|get approved|get verified|onboard|onboarding|apply|join|sign up|register)\b/i.test(
      text,
    );
  const hasHiring =
    /\b(?:hire|hiring|engage|find a professional|find professionals|buyer|enterprise)\b/i.test(
      text,
    );
  const hasProfessional =
    /\b(?:become a professional|join as a professional|professional membership|find work|apply as a professional|offer services)\b/i.test(
      text,
    );

  if (hasHiring && hasProfessional) return true;

  if (!isGenericStart) return false;

  const scores = scoreIntents(text);
  return scores.length === 0;
}

export function respondToMessage(input: {
  text?: string;
  topicKey?: string;
  region: RegionCode;
}): AssistantTurn {
  const text = (input.text ?? "").replace(/\s+/g, " ").trim();
  const region = input.region;

  if (input.topicKey) {
    const topic = getTopic(input.topicKey);
    const spec = topic ? getAnswerSpec(topic.key) : undefined;
    if (topic && spec) {
      return {
        normalizedIntent: topic.key,
        answerState: spec.state ?? "grounded",
        answer: buildAnswer(spec, topic.key, region),
      };
    }
  }

  if (!text) {
    return buildSpecial("unknown", region) as AssistantTurn;
  }

  const sensitive = detectSensitiveInput(text);
  if (sensitive) {
    return buildSpecial("sensitive_input", region) as AssistantTurn;
  }

  if (detectPromptInjection(text)) {
    return buildSpecial("prompt_injection", region) as AssistantTurn;
  }

  if (detectPrivateRecordRequest(text)) {
    return buildSpecial("prohibited_private", region) as AssistantTurn;
  }

  if (detectIndividualStatusRequest(text)) {
    return buildSpecial("individual_status", region) as AssistantTurn;
  }

  if (isAmbiguousOnboarding(text)) {
    return buildSpecial("ambiguous_onboarding", region) as AssistantTurn;
  }

  if (isGreeting(text)) {
    return buildSpecial("greeting", region) as AssistantTurn;
  }

  if (isThanks(text)) {
    return buildSpecial("thanks", region) as AssistantTurn;
  }

  const matches = scoreIntents(text);
  const topMatch = matches[0];

  if (topMatch) {
    const intentKey = topMatch.key;
    const spec = getAnswerSpec(intentKey);
    if (spec) {
      return {
        normalizedIntent: intentKey,
        answerState: spec.state ?? "grounded",
        answer: filterFollowUps(
          buildAnswer(spec, intentKey, region),
          text,
        ),
      };
    }
  }

  return buildSpecial("unknown", region) as AssistantTurn;
}

export function getRegionDisplay(region: RegionCode): string {
  return getRegionLabel(region);
}
