export const REGION_CODES = ["GLOBAL", "US", "UK", "EU", "APAC"] as const;

export type RegionCode = (typeof REGION_CODES)[number];

export type AssistantLocale = "en-US";

export type RegionOption = {
  code: RegionCode;
  label: string;
};

export type SourceRef = {
  id: string;
  title: string;
  publisher: "Zoikorum";
  type: "Guide" | "Process" | "Policy" | "Overview" | "Support";
  route: string;
  scope: string;
};

export type AssistantAction =
  | {
      kind: "link";
      label: string;
      href: string;
      emphasis?: "primary" | "secondary";
    }
  | {
      kind: "prompt";
      label: string;
      prompt: string;
      emphasis?: "primary" | "secondary";
    };

export type AnswerState =
  | "grounded"
  | "limited"
  | "clarify"
  | "refused"
  | "unknown"
  | "unavailable";

export type TopicIcon =
  | "spark"
  | "building"
  | "briefcase"
  | "shield"
  | "file"
  | "card"
  | "globe"
  | "help"
  | "lock"
  | "refresh"
  | "calendar";

export type Topic = {
  key: string;
  label: string;
  cardTitle: string;
  cardDescription: string;
  sampleQuestion: string;
  icon: TopicIcon;
  nav: boolean;
  welcome: boolean;
};

export type AssistantAnswer = {
  id: string;
  state: AnswerState;
  intentKey: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
  caveat?: string;
  sources: SourceRef[];
  actions: AssistantAction[];
  followUps: string[];
  disclosure: string;
};

export type BootstrapPayload = {
  assistant: {
    name: string;
    descriptor: string;
    disclosure: string;
    locale: AssistantLocale;
    supportedLocales: { code: AssistantLocale; label: string }[];
    regions: RegionOption[];
    policyVersion: string;
    contentVersion: string;
  };
  topics: Topic[];
  welcomeTopicKeys: string[];
  quickQuestions: string[];
  capabilities: {
    sourceCards: boolean;
    followUps: boolean;
    feedback: boolean;
    regionSelection: boolean;
    liveAgent: boolean;
    ticketCreation: boolean;
    booking: boolean;
    payments: boolean;
    accountAccess: boolean;
    fileUpload: boolean;
  };
  links: {
    privacy: string;
    dataProtection: string;
    trust: string;
    paymentSupport: string;
    reportConcern: string;
    status: string;
  };
};

export type MessageRequest = {
  sessionId: string;
  clientMessageId: string;
  text?: string;
  topicKey?: string;
  locale?: AssistantLocale;
  region?: RegionCode;
};

export type MessageResponse = {
  requestId: string;
  traceId: string;
  sessionId: string;
  locale: AssistantLocale;
  region: RegionCode;
  normalizedIntent: string;
  answerState: AnswerState;
  answer: AssistantAnswer;
  sourceRefs: SourceRef[];
  safeActions: AssistantAction[];
  policyVersion: string;
  contentVersion: string;
  timestamp: string;
};

export type FeedbackReason =
  | "incorrect"
  | "outdated"
  | "unclear"
  | "missing_source"
  | "other";

export type FeedbackVote = "helpful" | "not_helpful";
