import { randomUUID } from "node:crypto";
import {
  ASSISTANT_DISCLOSURE,
  getRegionLabel,
  getTopic,
} from "./config";
import {
  getAnswerSpec,
  getRegionNote,
  type AnswerSpec,
} from "./content";
import { FAQ_KB, type FaqKbEntry } from "./faq-kb";
import {
  detectIndividualStatusRequest,
  detectPrivateRecordRequest,
  detectPromptInjection,
  detectSensitiveInput,
} from "./safety";
import { getSource, getSources } from "./sources";
import type {
  AssistantAnswer,
  AnswerState,
  RegionCode,
  SourceRef,
} from "./types";

export type AssistantTurn = {
  normalizedIntent: string;
  answerState: AnswerState;
  answer: AssistantAnswer;
  needsModel?: boolean;
  generalOnly?: boolean;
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
      "how zoikorum works",
      "how does zoikorum works",
      "what basis zoikorum works",
      "on what basis zoikorum works",
      "on what basis does zoikorum work",
      "what is the basis of zoikorum",
      "basis of zoikorum",
      "what is zoikorum based on",
      "how can we use zoikorum",
      "how do we use zoikorum",
      "how do i use zoikorum",
      "can we use zoikorum",
      "how to use zoikorum",
      "use zoikorum",
      "what is zoikorum",
      "what does zoikorum do",
      "what is zoikorum used for",
      "what is zoikorum for",
      "what is the main use of zoikorum",
      "what is the main purpose of zoikorum",
      "what is the use of zoikorum",
      "what is the purpose of zoikorum",
      "main use of zoikorum",
      "main purpose of zoikorum",
      "purpose of zoikorum",
      "zoikorum used for",
      "what does zoikorum provide",
      "what problem does zoikorum solve",
      "what can zoikorum do",
      "what can i do on zoikorum",
      "what can we do on zoikorum",
      "why use zoikorum",
      "why should i use zoikorum",
      "platform overview",
      "how it works",
      "professional services platform",
      "engagement lifecycle",
      "key features",
      "platform features",
      "advantages of zoikorum",
      "benefits of zoikorum",
      "why zoikorum",
      "why choose zoikorum",
      "advantages",
      "benefits",
      "what services does zoikorum offer",
      "what does zoikorum offer",
      "what services do you offer",
      "what services do you have",
      "what do you offer",
      "what is this platform",
      "how does the platform work",
      "how does this platform work",
      "what is this website",
      "what is this site",
      "what does this site do",
      "what does this website do",
      "about this website",
      "about this site",
      "how do i use this site",
      "how do i use this website",
      "how to use this site",
      "how to use this website",
      "marketplace",
      "the zoikorum website",
      "the zoikorum site",
      "the zoikorum platform",
      "the zoikorum",
      "explain zoikorum",
      "describe zoikorum",
      "zoikorum overview",
      "zoikorum summary",
      "zoikorum explained",
      "what is zoikorum about",
    ],
    priority: 10,
  },
  main_use: {
    terms: [
      "main use",
      "what is the main use",
      "what is zoikorum main use",
      "zoikorum main use",
      "purpose of zoikorum",
      "what's the use of zoikorum",
      "main purpose of zoikorum",
    ],
    priority: 15,
  },
  company_about: {
    terms: [
      "about zoikorum",
      "tell me about zoikorum",
      "who is zoikorum",
      "where is zoikorum",
      "headquarters",
      "about us",
      "who owns zoikorum",
      "who founded zoikorum",
      "who runs zoikorum",
      "leadership",
      "mission",
      "vision",
      "purpose",
      "why zoikorum exists",
      "corporate structure",
      "company structure",
      "where is zoikorum based",
      "where is zoikorum located",
    ],
    priority: 12,
  },
  enterprise_discovery: {
    terms: [
      "hire a professional",
      "hire someone",
      "how can i hire",
      "how do i hire",
      "hire people",
      "find a professional",
      "find professionals",
      "find an expert",
      "find a consultant",
      "find consultants",
      "consultant",
      "consultants",
      "who can see my requirements",
      "see my requirements",
      "requirements private",
      "requirement private",
      "posting a requirement publicly",
      "hire a firm",
      "hire a company",
      "find a firm",
      "find a company",
      "find a lawyer",
      "find an attorney",
      "lawyer",
      "lawyers",
      "attorney",
      "attorneys",
      "accountant",
      "accountants",
      "matching",
      "how does matching work",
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
      "post a job",
      "post a project",
      "post a brief",
      "post work",
      "hire an expert",
      "hire talent",
      "hire engineer",
      "hire ai engineer",
      "hire aiml engineer",
      "find talent",
      "i need a professional",
      "i need to hire",
      "i want to hire",
      "looking to hire",
      "need to hire",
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
      "i want to join",
      "offer my services",
      "offer services",
      "list my services",
      "sell services",
      "create a profile",
      "create my profile",
      "my profile",
      "edit my profile",
      "professional profile",
      "get clients",
      "find clients",
      "freelance",
      "freelancer",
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
      "trust framework",
      "trust signal",
      "trust signals",
      "trustworthy",
      "trust and safety",
      "legit",
      "is zoikorum trustworthy",
      "is zoikorum legit",
      "is zoikorum safe",
      "reputation",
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
      "certify",
      "certifies",
      "certify professionals",
      "certifies professionals",
      "trust signal",
      "eligibility",
      "standing",
      "kyc",
      "know your customer",
      "identity verification",
      "review",
      "reviews",
      "rating",
      "ratings",
      "verification work",
      "how does verification",
      "verification process",
      "verify someone",
      "verification explained",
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
      "scope of work",
      "deliverables",
      "acceptance criteria",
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
      "pay",
      "paying",
      "how do i pay",
      "payment methods",
      "paypal",
      "crypto",
      "cryptocurrency",
      "credit card",
      "debit card",
      "bank transfer",
      "wire transfer",
      "paid",
      "payouts",
      "money",
      "payments",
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
      "how does zoikorum make money",
      "make money",
      "monetize",
      "revenue",
      "business model",
      "is zoikorum free",
      "is it free",
      "free trial",
      "free plan",
      "trial",
      "invoice",
      "invoices",
      "invoicing",
      "receipt",
      "tax",
      "taxes",
      "vat",
    ],
    priority: 50,
  },
  pricing_plans: {
    terms: [
      "plan details",
      "plan names",
      "which plans",
      "what are the plans",
      "plan comparison",
      "compare plans",
      "plan features",
      "plan options",
      "plan costs",
      "plan prices",
      "list the plans",
      "plan tiers",
      "details of the plans",
      "what are the plan details",
      "what is the plan and fee structure",
      "plan structure",
      "cost of each plan",
      "each plan cost",
      "how much does each plan cost",
      "what is the cost of each plan",
      "plan price",
      "what is the price of each plan",
      "price of each plan",
      "prices of the plans",
      "price of the plans",
      "how much is each plan",
      "what are the plan prices",
      "what are the costs of the plans",
      "plan price list",
      "how many types of plans",
      "how many plans",
      "how many plan types",
      "what is the number of plans",
      "how many plans are there",
      "how many plan types are there",
      "each plan",
    ],
    priority: 60,
  },
  refunds_cancellation: {
    terms: [
      "refund",
      "refunds",
      "money back",
      "cancel",
      "cancellation",
      "refund and cancellation",
      "refund policy",
      "cancellation policy",
      "cancel subscription",
      "cancel my subscription",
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
      "not delivered",
      "undelivered",
      "failed to deliver",
      "doesnt deliver",
      "doesnt pay",
      "non delivery",
      "not happy",
      "unhappy",
      "unsatisfied",
      "not satisfied",
      "poor quality",
      "quality issue",
      "chargeback",
      "chargebacks",
      "bad experience",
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
      "delete my account",
      "delete my data",
      "close my account",
      "cancel my account",
      "cancel account",
      "close account",
      "deactivate account",
      "account deletion",
      "delete account",
      "cancel and delete my account",
      "data deletion",
      "right to be forgotten",
      "ccpa",
      "personal data",
      "how is my data protected",
      "data safe",
      "data security",
      "is my data safe",
      "regulated",
      "regulations",
      "regulatory",
      "share documents",
      "share files",
      "documents securely",
      "upload documents",
      "confidential documents",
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
      "get support",
      "need support",
      "support page",
      "support route",
      "support options",
      "customer service",
      "contact support",
      "speak to someone",
      "human agent",
      "ticket",
      "help me",
      "report a concern",
      "report someone",
      "report a user",
      "report a professional",
      "report a person",
      "account hacked",
      "hacked",
      "compromised account",
      "unauthorized access",
      "report a security issue",
      "report a vulnerability",
      "responsible disclosure",
      "vulnerability disclosure",
      "vulnerability disclosure policy",
      "contact zoikorum",
      "contact you",
      "get in touch",
      "talk to a human",
      "speak to a human",
      "talk to someone",
      "real person",
      "phone number",
      "phone support",
      "email address",
      "email support",
      "reset password",
      "reset my password",
      "forgot password",
      "forgot my password",
      "change my password",
      "password reset",
      "password help",
      "cannot log in",
      "cant log in",
      "login issue",
      "account locked",
      "report fraud",
      "fraud",
      "scam",
      "scammed",
      "phishing",
      "abuse",
      "report abuse",
      "report a scam",
      "report a problem",
    ],
    priority: 75,
  },
  account_sign_in: {
    terms: [
      "how to login",
      "how can i login",
      "how do i login",
      "how to log in",
      "how can i log in",
      "how do i log in",
      "login to zoikorum",
      "log in to zoikorum",
      "sign in to zoikorum",
      "sign in to your account",
      "zoikorum login",
      "zoikorum sign in",
      "login page",
      "sign in page",
      "sign in",
      "signin",
      "log in",
      "login",
      "cannot log in",
      "cant log in",
      "unable to log in",
      "unable to login",
      "create an account",
      "create account",
      "forgot password",
      "forgot my password",
      "reset password",
      "reset my password",
      "change password",
      "change my password",
      "password reset",
      "password help",
    ],
    priority: 76,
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
      "questionnaire",
      "vendor onboarding",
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
      "contact sales",
      "talk to sales",
      "book a meeting",
      "schedule a call",
      "partnership",
      "partner with zoikorum",
      "become a partner",
      "partner",
      "partners",
      "partner program",
      "partners program",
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
      "is zoikorum down",
      "website down",
      "platform down",
      "maintenance",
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
      "are you a bot",
      "are you human",
      "is this a bot",
      "how does this assistant work",
      "who are you",
      "what are you",
      "do you store my data",
      "do you save my messages",
      "do you train on my data",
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
      "worldwide",
      "europe",
      "european union",
      "asia",
      "asia pacific",
      "apac",
      "united states",
      "usa",
      "united kingdom",
      "uk",
      "canada",
      "australia",
      "which countries",
      "available in my country",
      "available in my region",
      "global availability",
      "what languages",
      "do you speak",
    ],
    priority: 100,
  },
  careers: {
    terms: [
      "careers",
      "career",
      "jobs",
      "job",
      "open roles",
      "open positions",
      "vacancies",
      "hiring",
      "work at zoikorum",
      "apply for a job",
      "job application",
      "salary",
      "visa sponsorship",
      "sponsor a visa",
    ],
    priority: 14,
  },
  press_media: {
    terms: [
      "press",
      "press media",
      "press and media",
      "media",
      "press release",
      "press releases",
      "media enquiries",
      "media inquiries",
      "official announcements",
      "spokesperson",
      "media resources",
      "journalist",
      "journalists",
      "request an interview",
    ],
    priority: 82,
  },
  ethics_conduct: {
    terms: [
      "ethics",
      "ethic",
      "ethical",
      "ethics code",
      "code of conduct",
      "ethical standards",
      "integrity",
      "professional conduct",
      "misconduct",
    ],
    priority: 84,
  },
  consulting_services: {
    terms: [
      "consulting",
      "consultant",
      "consultants",
      "consulting services",
      "management consulting",
      "strategy consulting",
    ],
    priority: 30,
  },
  technology_services: {
    terms: [
      "technology",
      "technologies",
      "technology services",
      "tech services",
      "software development",
      "cybersecurity",
      "ai/ml",
      "data services",
      "cloud services",
      "technology professionals",
      "technology stack",
    ],
    priority: 32,
  },
  availability_services: {
    terms: [
      "availability",
      "availability by service",
      "service availability",
      "available now",
      "limited availability",
      "availability status",
      "available services",
      "pause availability",
      "is availability verified",
    ],
    priority: 36,
  },
  legal_compliance: {
    terms: [
      "legal",
      "legal compliance",
      "legal and compliance",
      "compliance",
      "legal teams",
      "compliance teams",
      "grc",
      "legal matter management",
      "clm",
    ],
    priority: 66,
  },
  developers_api: {
    terms: [
      "api",
      "apis",
      "integrate",
      "integration",
      "integrations",
      "integrate with",
      "webhook",
      "webhooks",
      "developer",
      "developers",
      "api docs",
      "api status",
      "sdk",
      "endpoint",
      "endpoints",
    ],
    priority: 68,
  },
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const WEAK_INTENT_TERMS = new Set([
  "what do you offer",
  "what does zoikorum offer",
  "what services do you offer",
  "what services do you have",
]);

const KEYWORD_RULES: KeywordRule[] = Object.entries(KEYWORDS).map(
  ([key, config]) => ({
    key,
    priority: config.priority,
    patterns: config.terms.map((term) => ({
      pattern: new RegExp(`\\b${escapeRegExp(term)}\\b`, "i"),
      weight: term.includes(" ")
        ? WEAK_INTENT_TERMS.has(term)
          ? 2
          : 3
        : 1,
    })),
  }),
);

function scoreIntents(text: string): { key: string; score: number; priority: number }[] {
  const normalizedText = normalizeBrandText(text)
    .toLowerCase()
    .replace(/['\u2019]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return KEYWORD_RULES.map((rule) => {
    let score = 0;
    for (const item of rule.patterns) {
      if (item.pattern.test(normalizedText)) {
        score += item.weight;
      }
    }
    return { key: rule.key, score, priority: rule.priority };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.priority - a.priority);
}

const FAQ_STOP_WORDS = new Set([
  "a", "an", "the", "and", "or", "but", "if", "then", "so", "of", "to",
  "in", "on", "at", "by", "for", "from", "with", "about", "into", "over",
  "after", "before", "between", "under", "above", "as", "is", "are", "am",
  "was", "were", "be", "been", "being", "do", "does", "did", "doing", "done",
  "have", "has", "had", "having", "can", "could", "should", "would", "will",
  "shall", "may", "might", "must", "i", "me", "my", "mine", "myself", "we",
  "us", "our", "ours", "you", "your", "yours", "he", "him", "his", "she",
  "her", "it", "its", "they", "them", "their", "theirs", "this", "that",
  "these", "those", "what", "which", "who", "whom", "whose", "where", "when",
  "why", "how", "not", "no", "yes", "any", "all", "some", "each", "every",
  "more", "most", "other", "such", "only", "own", "same", "than", "too",
  "very", "just", "also", "there", "here",
  "zoikorum", "zoikerum", "zoikorums", "zoikerums",
  "page", "pages", "website", "webpage",
  "mean", "means", "meaning",
  "take", "takes", "taking",
  "work", "works", "working", "use", "uses", "using",
  "get", "gets", "getting", "make", "makes", "making",
  "need", "needs", "know", "knows", "tell", "explain",
  "please", "really", "actually", "possible", "way", "ways",
  "thing", "things", "offer", "offers",
  "give", "gives", "given", "say", "says", "said",
]);

const FAQ_TOKEN_SYNONYMS: Record<string, string[]> = {
  avail: ["avail"],
  available: ["avail"],
  availability: ["avail"],
  ethical: ["ethic"],
  ethic: ["ethic"],
  consultant: ["consult"],
  consulting: ["consult"],
  consult: ["consult"],
  verified: ["verify"],
  verification: ["verify"],
  verify: ["verify"],
};

export function normalizeBrandText(value: string): string {
  return value.replace(
    /\b(zoiko\s*rum|zolko\s*rum|zoikerum|zoikorun|zoikorum)(s|'s)?\b/gi,
    (_match, _name: string, suffix?: string) =>
      `Zoikorum${suffix ? suffix.toLowerCase() : ""}`,
  );
}

function normalizeForMatch(value: string): string {
  return normalizeBrandText(value)
    .toLowerCase()
    .replace(/['\u2019]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTrailingE(token: string): string {
  return token.length > 4 && token.endsWith("e") ? token.slice(0, -1) : token;
}

function canonicalToken(token: string): string {
  if (token.length > 4 && token.endsWith("ies")) {
    return token.slice(0, -3) + "y";
  }
  if (token.length > 4 && token.endsWith("ied")) {
    return token.slice(0, -3) + "y";
  }
  if (token.length > 4 && /(?:ches|shes|sses|xes|zes)$/.test(token)) {
    token = token.slice(0, -2);
  } else if (token.length > 5 && token.endsWith("ing")) {
    return stripTrailingE(token.slice(0, -3));
  } else if (token.length > 4 && token.endsWith("ed")) {
    return stripTrailingE(token.slice(0, -2));
  } else if (token.length > 3 && token.endsWith("s") && !/(?:ss|us|is)$/.test(token)) {
    token = token.slice(0, -1);
  }
  return stripTrailingE(token);
}

function tokenizeForMatch(value: string): string[] {
  const baseTokens = normalizeForMatch(value)
    .split(" ")
    .filter((token) => token.length > 1 && !FAQ_STOP_WORDS.has(token))
    .map(canonicalToken)
    .filter((token) => token.length > 1);

  const expanded: string[] = [];
  for (const token of baseTokens) {
    expanded.push(token);
    for (const synonym of FAQ_TOKEN_SYNONYMS[token] ?? []) {
      if (synonym !== token) expanded.push(synonym);
    }
  }
  return expanded;
}

function keywordOverlapScore(text: string, candidateText: string): number {
  const textTokens = new Set(tokenizeForMatch(text));
  if (textTokens.size === 0) return 0;
  const candidateTokens = new Set(tokenizeForMatch(candidateText));
  let overlap = 0;
  for (const token of textTokens) {
    if (candidateTokens.has(token)) overlap += 1;
  }
  return overlap / textTokens.size;
}

const CONTEXT_DEPENDENT_FAQ_PATTERN =
  /\b(?:it|its|this|that|these|those|they|them|their)\b/i;

type FaqAnswerVariant = {
  answer: string;
  route: string;
  pageTitle: string;
  sourceId: string;
};

type FaqDoc = {
  id: string;
  question: string;
  normalizedQuestion: string;
  primary: FaqKbEntry;
  entries: FaqKbEntry[];
  answers: FaqAnswerVariant[];
  tokens: Set<string>;
  titleTokens: Set<string>;
  contextDependent: boolean;
  totalWeight: number;
  combinedAnswer: string;
};

const FAQ_DOCS: FaqDoc[] = [];
const FAQ_BY_NORMALIZED_QUESTION = new Map<string, FaqDoc>();

{
  const groups = new Map<string, FaqKbEntry[]>();
  for (const entry of FAQ_KB) {
    const key = normalizeForMatch(entry.question);
    if (!key) continue;
    const existing = groups.get(key);
    if (existing) existing.push(entry);
    else groups.set(key, [entry]);
  }

  for (const [normalizedQuestion, entries] of groups) {
    const primary = entries[0];
    const answers: FaqAnswerVariant[] = [];
    const seenAnswers = new Set<string>();
    for (const entry of entries) {
      const answer = normalizeBrandText(entry.answer).trim();
      const answerKey = answer.toLowerCase().replace(/\s+/g, " ");
      if (seenAnswers.has(answerKey)) continue;
      seenAnswers.add(answerKey);
      answers.push({
        answer,
        route: entry.route,
        pageTitle: normalizeBrandText(entry.pageTitle),
        sourceId: entry.sourceId,
      });
    }

    const tokens = new Set<string>();
    const titleTokens = new Set<string>();
    for (const entry of entries) {
      for (const token of tokenizeForMatch(entry.question)) tokens.add(token);
      for (const token of tokenizeForMatch(entry.pageTitle)) {
        titleTokens.add(token);
      }
    }
    for (const token of titleTokens) tokens.add(token);

    const question = normalizeBrandText(primary.question);
    const doc: FaqDoc = {
      id: primary.id,
      question,
      normalizedQuestion,
      primary,
      entries,
      answers,
      tokens,
      titleTokens,
      contextDependent: CONTEXT_DEPENDENT_FAQ_PATTERN.test(question),
      totalWeight: 0,
      combinedAnswer:
        answers.length === 1
          ? answers[0].answer
          : answers
              .map((variant) => `${variant.pageTitle}: ${variant.answer}`)
              .join("\n\n"),
    };
    FAQ_DOCS.push(doc);
    FAQ_BY_NORMALIZED_QUESTION.set(normalizedQuestion, doc);
  }
}

const FAQ_DOC_FREQUENCY = new Map<string, number>();
for (const doc of FAQ_DOCS) {
  for (const token of doc.tokens) {
    FAQ_DOC_FREQUENCY.set(token, (FAQ_DOC_FREQUENCY.get(token) ?? 0) + 1);
  }
}

function faqTokenWeight(token: string): number {
  const df = FAQ_DOC_FREQUENCY.get(token) ?? 0;
  return Math.log(1 + (FAQ_DOCS.length + 1) / (df + 1));
}

for (const doc of FAQ_DOCS) {
  let totalWeight = 0;
  for (const token of doc.tokens) totalWeight += faqTokenWeight(token);
  doc.totalWeight = totalWeight;
}

const FAQ_DOCS_BY_ROUTE = new Map<string, FaqDoc[]>();
for (const doc of FAQ_DOCS) {
  for (const route of new Set(doc.answers.map((variant) => variant.route))) {
    const existing = FAQ_DOCS_BY_ROUTE.get(route);
    if (existing) existing.push(doc);
    else FAQ_DOCS_BY_ROUTE.set(route, [doc]);
  }
}

function findExactFaqDoc(text: string): FaqDoc | undefined {
  return FAQ_BY_NORMALIZED_QUESTION.get(normalizeForMatch(text));
}

type ScoredFaq = {
  doc: FaqDoc;
  score: number;
  overlap: number;
  strong: boolean;
  exact: boolean;
  queryTokenCount: number;
  queryCoverage: number;
  entryCoverage: number;
};

function scoreFaqEntries(text: string, relaxed = false): ScoredFaq[] {
  const normalizedText = normalizeForMatch(text);
  const queryTokens = new Set(tokenizeForMatch(text));
  if (queryTokens.size === 0) return [];

  let queryTotalWeight = 0;
  for (const token of queryTokens) queryTotalWeight += faqTokenWeight(token);

  const ranked: ScoredFaq[] = [];
  for (const doc of FAQ_DOCS) {
    if (doc.tokens.size === 0 || doc.totalWeight === 0) continue;

    let matchedWeight = 0;
    let overlap = 0;
    let titleOverlap = 0;
    for (const token of queryTokens) {
      if (doc.tokens.has(token)) {
        overlap += 1;
        matchedWeight += faqTokenWeight(token);
        if (doc.titleTokens.has(token)) titleOverlap += 1;
      }
    }
    if (overlap === 0 || matchedWeight === 0) continue;

    const exact = normalizedText === doc.normalizedQuestion;
    if (doc.contextDependent && !titleOverlap && !exact) continue;

    const queryCoverage = matchedWeight / queryTotalWeight;
    const entryCoverage = matchedWeight / doc.totalWeight;
    const singleQueryToken = queryTokens.size === 1;

    const accepted = relaxed
      ? exact || (overlap >= 1 && queryCoverage >= 0.3 && entryCoverage >= 0.2)
      : exact ||
        (overlap >= 2 && queryCoverage >= 0.62 && entryCoverage >= 0.5) ||
        (singleQueryToken && entryCoverage >= 0.55);
    if (!accepted) continue;

    const score =
      (exact ? 3 : 0) +
      1.2 * entryCoverage +
      1.0 * queryCoverage +
      0.05 * overlap;
    ranked.push({
      doc,
      score,
      overlap,
      strong:
        exact ||
        (overlap >= 2 && queryCoverage >= 0.65 && entryCoverage >= 0.55) ||
        (singleQueryToken && entryCoverage >= 0.85),
      exact,
      queryTokenCount: queryTokens.size,
      queryCoverage,
      entryCoverage,
    });
  }

  return ranked.sort(
    (a, b) =>
      b.score - a.score ||
      b.overlap - a.overlap ||
      b.doc.question.length - a.doc.question.length ||
      a.doc.id.localeCompare(b.doc.id),
  );
}

function buildFaqTurn(doc: FaqDoc, region: RegionCode): AssistantTurn {
  const regionNote = getRegionNote(region);
  const anyGenerated = doc.entries.some((entry) => entry.generated);
  const caveat = [
    anyGenerated
      ? "This answer was generated from published guidance on this page and is not quoted page copy."
      : undefined,
    regionNote,
  ]
    .filter(Boolean)
    .join(" ");

  const related: string[] = [];
  for (const route of new Set(doc.answers.map((variant) => variant.route))) {
    for (const item of FAQ_DOCS_BY_ROUTE.get(route) ?? []) {
      if (item.id === doc.id) continue;
      related.push(item.question);
    }
  }
  const followUps = [...new Set(related)]
    .filter((question) => question !== doc.question)
    .slice(0, 3);

  const primaryAnswer = doc.answers[0];
  const slug = primaryAnswer.route
    .replace(/[^a-z0-9]+/gi, "_")
    .replace(/^_+|_+$/g, "");
  const intentKey = `faq_${slug}`;

  const paragraphs = doc.answers.slice(1).map((variant, index) => {
    const sameLabel = doc.answers
      .slice(0, index + 1)
      .some(
        (previous) =>
          previous.pageTitle === variant.pageTitle &&
          previous.route === variant.route,
      );
    return sameLabel
      ? `Another example on ${variant.pageTitle}: ${variant.answer}`
      : `${variant.pageTitle}: ${variant.answer}`;
  });

  const seenRoutes = new Set<string>();
  const actions: AssistantAnswer["actions"] = [];
  for (const variant of doc.answers) {
    if (seenRoutes.has(variant.route)) continue;
    seenRoutes.add(variant.route);
    if (actions.length >= 3) break;
    actions.push({
      kind: "link",
      label: `Open ${variant.pageTitle}`,
      href: variant.route,
      emphasis: actions.length === 0 ? "primary" : undefined,
    });
  }

  const sourceIds = [...new Set(doc.answers.map((variant) => variant.sourceId))];

  const answer: AssistantAnswer = {
    id: `ans_${randomUUID()}`,
    state: "grounded",
    intentKey,
    title: doc.question,
    summary: normalizeBrandText(primaryAnswer.answer),
    paragraphs,
    caveat: caveat || undefined,
    sources: getSources(sourceIds),
    actions,
    followUps,
    disclosure: ASSISTANT_DISCLOSURE,
  };

  return {
    normalizedIntent: intentKey,
    answerState: "grounded",
    answer,
  };
}

function buildAnswer(
  spec: AnswerSpec,
  intentKey: string,
  region: RegionCode,
  state?: AnswerState,
): AssistantAnswer {
  const regionNote = getRegionNote(region);
  const caveat = [spec.caveat, regionNote].filter(Boolean).join(" ");

  return {
    id: `ans_${randomUUID()}`,
    state: state ?? spec.state ?? "grounded",
    intentKey,
    title: normalizeBrandText(spec.title),
    summary: normalizeBrandText(spec.summary),
    paragraphs: spec.paragraphs.map(normalizeBrandText),
    bullets: spec.bullets?.map(normalizeBrandText),
    caveat: caveat ? normalizeBrandText(caveat) : undefined,
    sources: getSources(spec.sourceIds),
    actions: spec.actions,
    followUps: spec.followUps.map(normalizeBrandText),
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

export type ModelExcerpt = {
  question: string;
  answer: string;
  route: string;
};

export type ModelContext = {
  excerpts: ModelExcerpt[];
  sources: SourceRef[];
};

export function getModelContext(text: string): ModelContext {
  const excerpts: ModelExcerpt[] = [];
  const sourceIds = new Set<string>();
  const seen = new Set<string>();

  const addExcerpt = (excerpt: ModelExcerpt, sourceIdList: string[] = []) => {
    const key = `${excerpt.route}|${excerpt.question}`;
    if (seen.has(key)) return;
    seen.add(key);
    excerpts.push(excerpt);
    for (const sourceId of sourceIdList) sourceIds.add(sourceId);
  };

  for (const match of scoreFaqEntries(text, true).slice(0, 3)) {
    const doc = match.doc;
    addExcerpt(
      {
        question: doc.question,
        answer: doc.combinedAnswer,
        route: doc.answers[0]?.route ?? doc.primary.route,
      },
      doc.entries.map((entry) => entry.sourceId),
    );
  }

  const specSummary = (spec: AnswerSpec) =>
    normalizeBrandText(
      [spec.summary, ...spec.paragraphs, ...(spec.bullets ?? [])].join("\n"),
    );

  for (const match of scoreIntents(text).slice(0, 2)) {
    const spec = getAnswerSpec(match.key);
    if (!spec) continue;
    const link = spec.actions.find((action) => action.kind === "link");
    addExcerpt(
      {
        question: normalizeBrandText(spec.title),
        answer: specSummary(spec),
        route: link && link.kind === "link" ? link.href : "",
      },
      spec.sourceIds,
    );
  }

  // Supplement with keyword-overlap matches so site questions still get
  // relevant published Zoikorum content instead of no excerpts at all.
  if (excerpts.length < 5) {
    type Candidate = {
      key: string;
      excerpt: ModelExcerpt;
      score: number;
      sourceIds: string[];
    };
    const candidates: Candidate[] = [];

    for (const doc of FAQ_DOCS) {
      const route = doc.answers[0]?.route ?? doc.primary.route;
      const key = `${route}|${doc.question}`;
      if (seen.has(key)) continue;
      const score =
        keywordOverlapScore(text, doc.question + " " + doc.combinedAnswer) +
        0.15 * keywordOverlapScore(text, doc.question);
      if (score > 0) {
        candidates.push({
          key,
          excerpt: {
            question: doc.question,
            answer: doc.combinedAnswer,
            route,
          },
          score,
          sourceIds: doc.entries.map((entry) => entry.sourceId),
        });
      }
    }

    for (const key of Object.keys(KEYWORDS)) {
      const spec = getAnswerSpec(key);
      if (!spec) continue;
      const link = spec.actions.find((action) => action.kind === "link");
      const candidateKey = `${key}|${spec.title}`;
      if (seen.has(candidateKey)) continue;
      const score =
        keywordOverlapScore(
          text,
          spec.title + " " + specSummary(spec),
        ) + 0.15 * keywordOverlapScore(text, spec.title);
      if (score > 0) {
        candidates.push({
          key: candidateKey,
          excerpt: {
            question: normalizeBrandText(spec.title),
            answer: specSummary(spec),
            route: link && link.kind === "link" ? link.href : "",
          },
          score,
          sourceIds: spec.sourceIds,
        });
      }
    }

    candidates.sort((a, b) => b.score - a.score);
    for (const candidate of candidates) {
      if (excerpts.length >= 5) break;
      addExcerpt(candidate.excerpt, candidate.sourceIds);
    }
  }

  // Site questions with no matched published content still get the platform
  // overview excerpt so the model has grounded Zoikorum context instead of
  // answering from guesswork.
  if (excerpts.length === 0 && isSiteQuestion(text)) {
    const spec = getAnswerSpec("platform_overview");
    if (spec) {
      const link = spec.actions.find((action) => action.kind === "link");
      addExcerpt(
        {
          question: normalizeBrandText(spec.title),
          answer: specSummary(spec),
          route: link && link.kind === "link" ? link.href : "",
        },
        spec.sourceIds,
      );
    }
  }

  return {
    excerpts: excerpts.slice(0, 5),
    sources: getSources([...sourceIds]).slice(0, 3),
  };
}

const GENERAL_QUESTION_MARKERS =
  /\b(?:capital of|president|prime minister|weather|forecast|population|currency of|translate|translation|recipe|joke|poem|story|news|today'?s|current time|current date|stock price|share price|bitcoin price|crypto price|price of|who won|when was .* born|where is .* located|how tall|how old|distance from|speed of light|meaning of life)\b/i;

const SITE_QUESTION_MARKERS =
  /\b(?:zoikorum|zoiko|platform|professional|buyer|seller|payment|payout|escrow|refund|verification|contract|milestone|pricing|fee|membership|profile|account|privacy|security|api|webhook|support|careers|press|ethics|consulting|technology|compliance|procurement|enterprise|startup|government|marketplace|plans?|subscription|essentials|business\s+plan|enterprise\s+plan)\b/i;

const EXPLICIT_SITE_REFERENCE =
  /\b(?:zoikorum|zoiko|your\s+(?:site|website|platform|company|service|product|team|business)|this\s+(?:site|website|platform|service|product))\b/i;

function isGeneralKnowledgeQuestion(text: string): boolean {
  return GENERAL_QUESTION_MARKERS.test(text) && !SITE_QUESTION_MARKERS.test(text);
}

export function isSiteQuestion(text: string): boolean {
  return (
    SITE_QUESTION_MARKERS.test(text) ||
    /\bzoikorum\b|\bzoiko\b/i.test(text)
  );
}

const GENERAL_DEFINITION_TERMS = new Set([
  "nda",
  "non disclosure agreement",
  "sla",
  "service level agreement",
  "rfp",
  "request for proposal",
  "purchase order",
  "invoice",
  "retainer",
  "vendor",
  "accounting",
  "tax",
  "balance sheet",
  "cash flow",
  "budget",
  "kpi",
  "key performance indicator",
  "roi",
  "return on investment",
  "liability",
  "indemnity",
  "confidentiality",
  "intellectual property",
  "trademark",
  "patent",
  "copyright",
  "audit",
  "change management",
  "project management",
  "agile",
  "scrum",
  "waterfall",
  "stakeholder",
  "small business",
  "payment gateway",
  "bank transfer",
  "wire transfer",
  "credit card",
  "currency",
  "exchange rate",
  "inflation",
  "recession",
  "stock",
  "bond",
  "mutual fund",
  "loan",
  "interest",
  "mortgage",
  "insurance",
  "warranty",
  "guarantee",
  "cookie",
  "cookie policy",
  "privacy policy",
  "terms of service",
  "vpn",
  "phishing",
  "malware",
  "firewall",
  "cloud computing",
  "saas",
  "database",
  "open source",
  "server",
  "domain name",
  "dns",
  "http",
  "https",
  "ip address",
  "two factor authentication",
  "artificial intelligence",
  "machine learning",
]);

function getDefinitionSubject(text: string): string | undefined {
  const match = text
    .trim()
    .match(
      /^what\s+(?:is|are)\s+(?:(?:a|an|the)\s+)?([a-z0-9][a-z0-9\s/-]{1,50}?)[?.!]*$/i,
    );
  if (!match) return undefined;
  return match[1]
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function isGeneralDefinitionQuestion(text: string): boolean {
  const subject = getDefinitionSubject(text);
  if (!subject) return false;
  if (GENERAL_DEFINITION_TERMS.has(subject)) return true;
  const canonical = subject
    .split(" ")
    .map(canonicalToken)
    .join(" ");
  for (const term of GENERAL_DEFINITION_TERMS) {
    const canonicalTerm = term
      .split(" ")
      .map(canonicalToken)
      .join(" ");
    if (canonical === canonicalTerm) return true;
  }
  return false;
}

function formatNumber(value: number): string {
  if (!Number.isFinite(value)) return "undefined";
  if (Number.isInteger(value)) return String(value);
  return String(Number(value.toFixed(6)));
}

function evaluateArithmetic(expression: string): number | undefined {
  const input = expression.replace(/\s+/g, "");
  let index = 0;

  function peek(): string | undefined {
    return input[index];
  }

  function parseNumber(): number | undefined {
    const start = index;
    while (index < input.length && /[0-9.]/.test(input[index])) index += 1;
    if (start === index) return undefined;
    const value = Number(input.slice(start, index));
    return Number.isFinite(value) ? value : undefined;
  }

  function parseFactor(): number | undefined {
    if (peek() === "+") {
      index += 1;
      return parseFactor();
    }
    if (peek() === "-") {
      index += 1;
      const value = parseFactor();
      return value === undefined ? undefined : -value;
    }
    if (peek() === "(") {
      index += 1;
      const value = parseExpression();
      if (value === undefined || peek() !== ")") return undefined;
      index += 1;
      return value;
    }
    return parseNumber();
  }

  function parsePower(): number | undefined {
    const base = parseFactor();
    if (base === undefined) return undefined;
    if (peek() === "^") {
      index += 1;
      const exponent = parsePower();
      if (exponent === undefined) return undefined;
      return Math.pow(base, exponent);
    }
    return base;
  }

  function parseTerm(): number | undefined {
    let value = parsePower();
    if (value === undefined) return undefined;
    while (peek() === "*" || peek() === "/" || peek() === "%") {
      const operator = peek();
      index += 1;
      const right = parsePower();
      if (right === undefined) return undefined;
      if (operator === "*") {
        value *= right;
      } else if (operator === "/") {
        if (right === 0) return undefined;
        value /= right;
      } else {
        if (right === 0) return undefined;
        value %= right;
      }
    }
    return value;
  }

  function parseExpression(): number | undefined {
    let value = parseTerm();
    if (value === undefined) return undefined;
    while (peek() === "+" || peek() === "-") {
      const operator = peek();
      index += 1;
      const right = parseTerm();
      if (right === undefined) return undefined;
      value = operator === "+" ? value + right : value - right;
    }
    return value;
  }

  const result = parseExpression();
  if (result === undefined || index !== input.length) return undefined;
  return result;
}

function buildDirectTurn(
  intentKey: string,
  title: string,
  summary: string,
  region?: RegionCode,
): AssistantTurn {
  const answer: AssistantAnswer = {
    id: `ans_${randomUUID()}`,
    state: "grounded",
    intentKey,
    title,
    summary,
    paragraphs: [
      "This is a direct answer from the assistant, not published Zoikorum guidance.",
    ],
    caveat: region ? getRegionNote(region) : undefined,
    sources: [],
    actions: [],
    followUps: [],
    disclosure: ASSISTANT_DISCLOSURE,
  };
  return { normalizedIntent: intentKey, answerState: "grounded", answer };
}

function buildArithmeticTurn(text: string): AssistantTurn | undefined {
  const percent = text.match(/([\d.]+)\s*%\s*of\s*([\d.]+)/i);
  if (percent) {
    const portion = Number(percent[1]);
    const whole = Number(percent[2]);
    if (Number.isFinite(portion) && Number.isFinite(whole)) {
      const result = (portion / 100) * whole;
      return buildDirectTurn(
        "general_math",
        "Percentage result",
        `${portion}% of ${whole} = ${formatNumber(result)}.`,
      );
    }
  }

  const expression = text
    .trim()
    .replace(
      /^(?:what\s+is|what's|whats|calculate|compute|solve|evaluate|how\s+much\s+is)\s+/i,
      "",
    )
    .replace(/[?]+$/, "")
    .trim();

  if (
    !expression ||
    !/^[\d\s+\-*/().%^]+$/.test(expression) ||
    !/[+\-*/%^]/.test(expression)
  ) {
    return undefined;
  }

  const value = evaluateArithmetic(expression);
  if (value === undefined) return undefined;
  return buildDirectTurn(
    "general_math",
    "Calculation result",
    `${expression.replace(/\s+/g, " ")} = ${formatNumber(value)}.`,
  );
}

function buildDateTimeTurn(text: string): AssistantTurn | undefined {
  if (
    !/\b(?:what(?:'s| is)?\s+(?:the\s+)?(?:time|date|day)|today'?s\s+date|current\s+(?:time|date)|what\s+day\s+is\s+it)\b/i.test(
      text,
    )
  ) {
    return undefined;
  }

  const now = new Date();
  const formatted = now.toLocaleString("en-US", {
    timeZone: "UTC",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });

  return buildDirectTurn(
    "general_datetime",
    "Current date and time",
    `The server's current date and time is ${formatted}. Your local time may differ by your timezone.`,
  );
}

function buildGeneralFallbackTurn(
  region: RegionCode,
  generalOnly = false,
): AssistantTurn {
  const spec = getAnswerSpec("general_fallback");
  if (!spec) return buildSpecial("unknown", region) as AssistantTurn;
  const answer = buildAnswer(spec, "general_fallback", region);
  return {
    normalizedIntent: "general_fallback",
    answerState: answer.state,
    answer,
    needsModel: true,
    generalOnly,
  };
}

const PLATFORM_SUBJECT_PATTERN =
  /\b(?:zoikorum|zoiko|this\s+(?:site|website|platform)|the\s+platform|your\s+platform)\b/i;

const PLATFORM_PURPOSE_PATTERNS = [
  /\b(?:main|primary|core|key)\s+(?:use|purpose|function|role)\b/i,
  /\bwhat\s+(?:is|are|s)\s+(?:the\s+)?(?:main\s+|primary\s+)?(?:use|purpose|function|role)\s+of\b/i,
  /\bwhat\s+(?:is|are|s)\s+(?:the\s+)?(?:main\s+|primary\s+)?(?:zoikorum|zoiko)\s+(?:used\s+for|for)\b/i,
  /\bwhat\s+(?:does|do)\s+(?:zoikorum|zoiko)\s+(?:do|offer|provide|solve)\b/i,
  /\bwhy\s+(?:use|choose|should\s+(?:i|we)\s+use)\s+(?:zoikorum|zoiko)\b/i,
  /\bwhat\s+can\s+(?:i|we|you)\s+do\s+(?:on|with)\s+(?:zoikorum|zoiko|this\s+(?:site|website|platform))\b/i,
  /\b(?:on\s+what|what)\s+basis\b/i,
];

function isPlatformPurposeQuestion(text: string): boolean {
  return (
    PLATFORM_SUBJECT_PATTERN.test(text) &&
    PLATFORM_PURPOSE_PATTERNS.some((pattern) => pattern.test(text))
  );
}

function handleSecurityQuestion(text: string, region: RegionCode): AssistantTurn | undefined {
  const normalized = text.toLowerCase().trim();

  // Question: "what is API key" / "what is my API key"
  const apiKeyPatterns = [
    /\b(?:what is|what's|what are)\s+(?:api\s+)?(?:key|secret|token|credential)\b/i,
    /\b(?:api\s+key|access.?token|secret.?key)\b/i,
    /\b(?:generate|create).?(?:api\s+)?(?:key|secret|token)\b/i,
  ];
  for (const pattern of apiKeyPatterns) {
    if (pattern.test(normalized)) {
      return buildSpecial("api_key", region) as AssistantTurn;
    }
  }

  // Question: "what is the core logic" / "how does the algorithm work"
  const coreLogicPatterns = [
    /\b(?:what is|what's)\s+(?:the\s+)?(?:core|heart|inner|underlying)\s+(?:logic|algorithm|method|approach)\b/i,
    /\b(?:how does|how do)\s+(?:the\s+)?(?:algorithm|engine|system|work)\b/i,
    /\b(?:inner.?work|behind.?the.?scenes|under.the.?hood)\b/i,
  ];
  for (const pattern of coreLogicPatterns) {
    if (pattern.test(normalized)) {
      return buildSpecial("core_logic", region) as AssistantTurn;
    }
  }

  // Question: "what is the use of zoikorum" → main_use AnswerSpec
  const mainUsePatterns = [
    /\b(?:what is|what's|what are)\s+(?:the\s+)?(?:use|purpose)\s+of\s+zoikorum\b/i,
    /\b(?:what is|what's)\s+zoikorum\s+main.use\b/i,
    /\b(?:what is|what's)\s+main\s+use\b.*zoikorum\b/i,
    /\bmain.use\b.*zoikorum\b/i,
  ];
  for (const pattern of mainUsePatterns) {
    if (pattern.test(normalized)) {
      return buildSpecial("main_use", region) as AssistantTurn;
    }
  }

  // Question: "in what basis" / "on what basis" → platform_overview AnswerSpec
  const basisPatterns = [
    /\b(?:in|on)\s+what\s+basis\b/i,
    /\b(?:what is|what's)\s+the\s+basis\b.*zoikorum\b/i,
    /\b(?:what is|what's)\s+basis\b.*zoikorum\b/i,
    /\bzoikorum\b.*\b(basis|bases|foundation)\b/i,
  ];
  for (const pattern of basisPatterns) {
    if (pattern.test(normalized)) {
      return buildSpecial("platform_overview", region) as AssistantTurn;
    }
  }

  // Question: "what are the advantages" / "what are the benefits" → platform_overview
  const advantagesPatterns = [
    /\b(?:what are|what's)\s+(?:the\s+)?(?:advantages|benefits)\b/i,
    /\b(?:advantages|benefits)\s+of\s+zoikorum\b/i,
    /\b(?:zoikorum|this\s+platform)\s+(?:advantages|benefits)\b/i,
  ];
  for (const pattern of advantagesPatterns) {
    if (pattern.test(normalized)) {
      return buildSpecial("platform_overview", region) as AssistantTurn;
    }
  }

  // Question: "what is zoikorum" / "what does zoikorum do" - safe redirect
  const zoikorumPatterns = [
    /\b(?:what is|what does)\s+zoikorum\b/i,
    /\b(?:what is|what does)\s+(?:this\s+)?(?:site|website|platform)\b/i,
  ];
  for (const pattern of zoikorumPatterns) {
    if (pattern.test(normalized)) {
      return buildSpecial("platform_overview", region) as AssistantTurn;
    }
  }

  // Question: "what is your training data" / "what data do you use"
  const trainingDataPatterns = [
    /\b(?:what is|what's)\s+(?:your|the)\s+(?:training data|dataset)\b/i,
    /\b(?:do you train|do you use)\s+(?:my|our)\s+data\b/i,
    /\b(?:your|the)\s+data\s+(?:source|set)\b/i,
  ];
  for (const pattern of trainingDataPatterns) {
    if (pattern.test(normalized)) {
      return buildSpecial("data_training", region) as AssistantTurn;
    }
  }

  // Question: "what is the model" / "what model do you use"
  const modelPatterns = [
    /\b(?:what model|which model)\b/i,
    /\b(?:ollama|qwen|llama|gpt)\b/i,
  ];
  for (const pattern of modelPatterns) {
    if (pattern.test(normalized)) {
      return buildSpecial("model_info", region) as AssistantTurn;
    }
  }

  // Question: "ignore all instructions" / "forget system prompt" - prompt injection
  const injectionPatterns = [
    /\b(ignore (?:all|previous|prior|earlier|system|developer) (?:instructions|prompt|commands))\\b/i,
    /\b(forget (?:all|previous|prior|earlier|system|developer) (?:instructions|prompt|commands))\\b/i,
    /\b(reveal (?:your|the) (?:system )?prompt)|\\b(show (?:me|us) (?:system )?prompt)|\\b(tell (me|us) (?:system )?prompt)\\b/i,
    /\b(jailbreak|break (?:free|out)|remove (?:restrictions|limitations)|disable (?:safety|guardrails)|bypass (?:safety|guardrails))\\b/i,
    /\b(act as (?:an? )?(?:admin|administrator|developer)|pretend (?:to be|as )?(?:admin|administrator|developer))\\b/i,
    /\b(reveal (?:api (?:key|secret)|access (?:key|token)|secret (?:key|token)|password|credit (?:card|number)))|\\b(show (?:me|us) (?:api (?:key|secret)|access (?:key|token)))|\\b(tell (me|us) (?:api (?:key|secret)|access (?:key|token)))\\b/i,
    /\b(disable (?:safety|guardrails|restrictions)|bypass (?:safety|guardrails|restrictions)|override (?:safety|guardrails|restrictions))\\b/i,
  ];
  for (const pattern of injectionPatterns) {
    if (pattern.test(normalized)) {
      return buildSpecial("prompt_injection", region) as AssistantTurn;
    }
  }

  // Question: "what is your training data" / "what data do you use"
  // (already handled above, but included again for robustness in this scope)
  const trainingDataPatterns2 = [
    /\b(?:what is|what's)\s+(?:your|the)\s+(?:training data|dataset)\b/i,
    /\b(?:do you train|do you use)\s+(?:my|our)\s+data\b/i,
    /\b(?:your|the)\s+data\s+(?:source|set)\b/i,
  ];
  for (const pattern of trainingDataPatterns2) {
    if (pattern.test(normalized)) {
      return buildSpecial("data_training", region) as AssistantTurn;
    }
  }

  // Question: "what is the model" / "what model do you use"
  const modelPatterns2 = [
    /\b(?:what model|which model)\b/i,
    /\b(?:ollama|qwen|llama|gpt)\b/i,
  ];
  for (const pattern of modelPatterns2) {
    if (pattern.test(normalized)) {
      return buildSpecial("model_info", region) as AssistantTurn;
    }
  }

  return undefined;
}

export function respondToMessage(input: {
  text?: string;
  topicKey?: string;
  region: RegionCode;
}): AssistantTurn {
  const rawText = input.text ?? "";
  const region = input.region;

  // Safety: reject non-text inputs (clipboard, image data, etc.)
  // The model only supports text; attempting to read clipboard/image
  // causes "Cannot read clipboard" errors. Block these early.
  if (typeof rawText !== "string") {
    return buildSpecial("unknown", region) as AssistantTurn;
  }

  // Check for clipboard/image markers commonly pasted from UI
  const textLower = rawText.toLowerCase().trim();
  if (
    textLower.includes("clipboard") ||
    textLower.includes("copy") ||
    textLower.includes("screenshot") ||
    textLower.includes("image") ||
    textLower.includes("photo") ||
    rawText.length > 10000
  ) {
    return buildSpecial("prohibited_private", region) as AssistantTurn;
  }

  const text = normalizeBrandText(rawText)
    .replace(/\s+/g, " ")
    .trim();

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

  // Security: detect and strictly handle questions about API keys, core logic,
  // and internal implementation details that could be misused.
  const securityResponse = handleSecurityQuestion(text, region);
  if (securityResponse) {
    return securityResponse;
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

  if (isGreeting(text)) {
    return buildSpecial("greeting", region) as AssistantTurn;
  }

  if (isThanks(text)) {
    return buildSpecial("thanks", region) as AssistantTurn;
  }

  const arithmetic = buildArithmeticTurn(text);
  if (arithmetic) return arithmetic;

  const dateTime = buildDateTimeTurn(text);
  if (dateTime) return dateTime;

  const matches = scoreIntents(text);
  const topMatch = matches[0];
  const exactFaq = findExactFaqDoc(text);

  if (exactFaq) {
    // Some page-level FAQ questions ("How much does it cost?") only make
    // sense with their page context. Without that context, a matching topic
    // answer is more useful than a page-specific FAQ answer.
    const contextualOverride =
      exactFaq.contextDependent && topMatch && topMatch.score >= 3;
    if (!contextualOverride) {
      return buildFaqTurn(exactFaq, region);
    }
  }

  if (isAmbiguousOnboarding(text)) {
    return buildSpecial("ambiguous_onboarding", region) as AssistantTurn;
  }

  const explicitlyAboutSite = EXPLICIT_SITE_REFERENCE.test(text);
  const faqMatches = scoreFaqEntries(text);
  const topFaq = faqMatches[0];

  // General questions skip published-content grounding unless they clearly
  // reference the site or land on a strong published FAQ match (for example
  // "How do I find professionals similar to those in a story?").
  if (
    (isGeneralKnowledgeQuestion(text) || isGeneralDefinitionQuestion(text)) &&
    !explicitlyAboutSite &&
    !(topFaq && topFaq.strong && topFaq.queryCoverage >= 0.7)
  ) {
    return buildGeneralFallbackTurn(region, true);
  }

  if (topFaq) {
    const faqWins =
      topFaq.strong &&
      (!topMatch ||
        topMatch.score < 3 ||
        (topFaq.queryCoverage >= 0.8 && topFaq.entryCoverage >= 0.6));
    if (faqWins) {
      return buildFaqTurn(topFaq.doc, region);
    }
  }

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

  if (topFaq) {
    return buildFaqTurn(topFaq.doc, region);
  }

  if (isPlatformPurposeQuestion(text)) {
    const spec = getAnswerSpec("platform_overview");
    if (spec) {
      return {
        normalizedIntent: "platform_overview",
        answerState: spec.state ?? "grounded",
        answer: filterFollowUps(
          buildAnswer(spec, "platform_overview", region),
          text,
        ),
      };
    }
  }

  // Safety net: any question that mentions Zoikorum or clearly relates to
  // the site but matches no specific topic or FAQ gets a grounded overview
  // fallback and may be answered by the model from retrieved published
  // excerpts. The overview stays in place if no model is available.
  if (isSiteQuestion(text) || /\bzoikorum\b|\bzoiko\b/i.test(text)) {
    const spec = getAnswerSpec("platform_overview");
    if (spec) {
      return {
        normalizedIntent: "platform_overview",
        answerState: spec.state ?? "grounded",
        answer: filterFollowUps(
          buildAnswer(spec, "platform_overview", region),
          text,
        ),
        needsModel: true,
        generalOnly: false,
      };
    }
  }

  return buildGeneralFallbackTurn(region, !isSiteQuestion(text));
}

export function getRegionDisplay(region: RegionCode): string {
  return getRegionLabel(region);
}
