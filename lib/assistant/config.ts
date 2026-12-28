import type {
  AssistantLocale,
  BootstrapPayload,
  RegionCode,
  RegionOption,
  Topic,
} from "./types";

export const POLICY_VERSION = "ZKR-PUB-AI-1.0";
export const CONTENT_VERSION = "public-web-2026-12-24";
export const ASSISTANT_NAME = "Zoikorum AI assistant";
export const ASSISTANT_DESCRIPTOR = "Public information";
export const ASSISTANT_DISCLOSURE =
  "I provide AI-assisted guidance from published Zoikorum pages and general knowledge. I cannot access accounts, contracts, payments, verification records, or support cases.";
export const MAX_MESSAGE_CHARS = 1000;
export const MAX_BODY_BYTES = 8_192;

export const SUPPORTED_LOCALES: { code: AssistantLocale; label: string }[] = [
  { code: "en-US", label: "English (US)" },
];

export const REGIONS: RegionOption[] = [
  { code: "GLOBAL", label: "Global / not specified" },
  { code: "US", label: "United States" },
  { code: "UK", label: "United Kingdom" },
  { code: "EU", label: "European Union" },
  { code: "APAC", label: "Asia-Pacific" },
];

export const REGION_CODES = REGIONS.map((region) => region.code);

export const ASSISTANT_LINKS = {
  privacy: "/privacy-center",
  dataProtection: "/data-protection",
  trust: "/trust-framework",
  paymentSupport: "/payment-support",
  reportConcern: "/report-a-concern",
  status: "/service-status",
} as const;

export const TOPICS: Topic[] = [
  {
    key: "platform_overview",
    label: "How Zoikorum works",
    cardTitle: "How Zoikorum works",
    cardDescription:
      "Get a plain-language overview of the public platform, from discovery through governed delivery.",
    sampleQuestion: "What is Zoikorum and how does it work?",
    icon: "spark",
    nav: true,
    welcome: false,
  },
  {
    key: "enterprise_discovery",
    label: "For enterprises",
    cardTitle: "Find the right professional",
    cardDescription:
      "See how organizations describe a need, discover professionals, and compare fit.",
    sampleQuestion: "How can my organization find and engage a professional?",
    icon: "building",
    nav: true,
    welcome: true,
  },
  {
    key: "professional_onboarding",
    label: "For professionals",
    cardTitle: "Join as a professional",
    cardDescription:
      "Understand membership, verification, and what to prepare before applying.",
    sampleQuestion: "How do I become a Zoikorum professional?",
    icon: "briefcase",
    nav: true,
    welcome: true,
  },
  {
    key: "trust_contracts_payments",
    label: "Trust & payments",
    cardTitle: "Trust, contracts & protected payments",
    cardDescription:
      "Follow the public path from verification to funded milestones and controlled release.",
    sampleQuestion: "How do trust, contracts, and protected payments fit together?",
    icon: "shield",
    nav: false,
    welcome: true,
  },
  {
    key: "trust_verification",
    label: "Verification",
    cardTitle: "Verification and trust signals",
    cardDescription:
      "Understand what verification checks, what signals mean, and what they do not guarantee.",
    sampleQuestion: "What does professional verification cover?",
    icon: "shield",
    nav: true,
    welcome: false,
  },
  {
    key: "contracts_milestones",
    label: "Contracts & milestones",
    cardTitle: "Contracts and milestones",
    cardDescription:
      "Learn how scoped statements of work, milestones, and approvals structure delivery.",
    sampleQuestion: "How do contracts, statements of work, and milestones work?",
    icon: "file",
    nav: true,
    welcome: false,
  },
  {
    key: "protected_payments",
    label: "Payment protection",
    cardTitle: "Protected payments",
    cardDescription:
      "See how milestone funding, release conditions, and payment support are described publicly.",
    sampleQuestion: "How does payment protection work?",
    icon: "card",
    nav: true,
    welcome: false,
  },
  {
    key: "funding_states",
    label: "Funding states",
    cardTitle: "Funding initiated vs. confirmed",
    cardDescription:
      "Understand the difference between starting a funding step and having funds confirmed.",
    sampleQuestion:
      "What is the difference between funding initiated and funding confirmed?",
    icon: "card",
    nav: false,
    welcome: false,
  },
  {
    key: "pricing_public",
    label: "Pricing",
    cardTitle: "Understand public pricing",
    cardDescription:
      "See which plan and fee pages to review before requesting a quote.",
    sampleQuestion: "How much does Zoikorum cost?",
    icon: "card",
    nav: true,
    welcome: true,
  },
  {
    key: "security_privacy",
    label: "Security & privacy",
    cardTitle: "Security and privacy",
    cardDescription:
      "Review public security, data protection, and responsible disclosure information.",
    sampleQuestion: "How does Zoikorum approach security and data protection?",
    icon: "lock",
    nav: true,
    welcome: false,
  },
  {
    key: "support_handoff",
    label: "Support routes",
    cardTitle: "Find the right support route",
    cardDescription:
      "Use published routes for payment support, service status, privacy, or reporting a concern.",
    sampleQuestion: "How do I get support?",
    icon: "help",
    nav: true,
    welcome: false,
  },
  {
    key: "procurement_rfp",
    label: "Procurement",
    cardTitle: "Procurement and due diligence",
    cardDescription:
      "Find public materials for procurement teams, vendor assessment, and security review.",
    sampleQuestion: "What can procurement teams review?",
    icon: "globe",
    nav: true,
    welcome: false,
  },
  {
    key: "disputes_public",
    label: "Disputes",
    cardTitle: "Disputes and resolution",
    cardDescription:
      "Understand the public dispute paths and why outcomes depend on the applicable terms.",
    sampleQuestion: "How are disputes handled?",
    icon: "shield",
    nav: false,
    welcome: false,
  },
  {
    key: "refunds_cancellation",
    label: "Refunds",
    cardTitle: "Refunds and cancellation",
    cardDescription:
      "Review published refund and cancellation guidance without requesting a case action.",
    sampleQuestion: "How do refunds and cancellations work?",
    icon: "refresh",
    nav: false,
    welcome: false,
  },
  {
    key: "service_status",
    label: "Service status",
    cardTitle: "Service status",
    cardDescription:
      "Use the public status page for system-wide availability information.",
    sampleQuestion: "Where can I check service status?",
    icon: "refresh",
    nav: false,
    welcome: false,
  },
  {
    key: "company_about",
    label: "About Zoikorum",
    cardTitle: "About Zoikorum",
    cardDescription:
      "Read the public company overview and platform positioning.",
    sampleQuestion: "What should I know about Zoikorum?",
    icon: "building",
    nav: false,
    welcome: false,
  },
  {
    key: "demo",
    label: "Request a demo",
    cardTitle: "Request a demo",
    cardDescription:
      "Use the published demo route to discuss an enterprise or procurement need.",
    sampleQuestion: "How do I request a demo?",
    icon: "spark",
    nav: false,
    welcome: false,
  },
  {
    key: "ai_use",
    label: "AI use",
    cardTitle: "How this assistant works",
    cardDescription:
      "Understand the assistant's public-source boundary and its limits.",
    sampleQuestion: "What can this assistant do?",
    icon: "help",
    nav: false,
    welcome: false,
  },
  {
    key: "languages_regions",
    label: "Languages & regions",
    cardTitle: "Languages and regions",
    cardDescription:
      "See the current language scope and why region selection does not confirm availability.",
    sampleQuestion: "Which languages and regions are supported?",
    icon: "globe",
    nav: false,
    welcome: false,
  },
];

export const QUICK_QUESTIONS = [
  "How does payment protection work?",
  "Are all professionals verified?",
  "How do I request a demo?",
  "How do I become a professional?",
];

export const FALLBACK_BOOTSTRAP: BootstrapPayload = {
  assistant: {
    name: ASSISTANT_NAME,
    descriptor: ASSISTANT_DESCRIPTOR,
    disclosure: ASSISTANT_DISCLOSURE,
    locale: "en-US",
    supportedLocales: SUPPORTED_LOCALES,
    regions: REGIONS,
    policyVersion: POLICY_VERSION,
    contentVersion: CONTENT_VERSION,
  },
  topics: TOPICS,
  welcomeTopicKeys: TOPICS.filter((topic) => topic.welcome).map(
    (topic) => topic.key,
  ),
  quickQuestions: QUICK_QUESTIONS,
  capabilities: {
    sourceCards: true,
    followUps: true,
    feedback: true,
    regionSelection: true,
    liveAgent: false,
    ticketCreation: false,
    booking: false,
    payments: false,
    accountAccess: false,
    fileUpload: false,
  },
  links: {
    privacy: ASSISTANT_LINKS.privacy,
    dataProtection: ASSISTANT_LINKS.dataProtection,
    trust: ASSISTANT_LINKS.trust,
    paymentSupport: ASSISTANT_LINKS.paymentSupport,
    reportConcern: ASSISTANT_LINKS.reportConcern,
    status: ASSISTANT_LINKS.status,
  },
};

export function getBootstrapPayload(): BootstrapPayload {
  return FALLBACK_BOOTSTRAP;
}

export function isRegionCode(value: unknown): value is RegionCode {
  return typeof value === "string" && REGION_CODES.includes(value as RegionCode);
}

export function isAssistantLocale(value: unknown): value is AssistantLocale {
  return value === "en-US";
}

export function getRegionLabel(region: RegionCode): string {
  return REGIONS.find((item) => item.code === region)?.label ?? "Global";
}

export function getTopic(topicKey: string): Topic | undefined {
  return TOPICS.find((topic) => topic.key === topicKey);
}
