import type {
  AnswerState,
  AssistantAction,
  RegionCode,
} from "./types";
import { getRegionLabel } from "./config";

export type AnswerSpec = {
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
  caveat?: string;
  sourceIds: string[];
  actions: AssistantAction[];
  followUps: string[];
  state?: AnswerState;
  regional?: boolean;
};

export const ANSWER_SPECS: Record<string, AnswerSpec> = {
  platform_overview: {
    title: "How Zoikorum works",
    summary:
      "Zoikorum is a public professional-services platform for organizations that need specialized expertise and for professionals who deliver it.",
    paragraphs: [
      "The published journey starts with a defined need, discovery and comparison, then a scoped engagement with clear responsibilities.",
      "Delivery can be organized around an agreed statement of work and milestones. Where supported, payment steps follow the documented engagement state rather than assumptions.",
    ],
    bullets: [
      "Describe the need or service required.",
      "Review professionals and relevant trust signals.",
      "Agree scope, milestones, approvals, and payment terms.",
      "Use the published support or dispute routes when something needs attention.",
    ],
    caveat:
      "Availability, eligibility, fees, and features can vary by market, program, and the applicable terms.",
    sourceIds: [
      "SRC-HOW-IT-WORKS",
      "SRC-KEY-FEATURES",
      "SRC-ENTERPRISES",
      "SRC-BECOME-A-PROFESSIONAL",
    ],
    actions: [
      { kind: "link", label: "See how it works", href: "/how-it-works", emphasis: "primary" },
      { kind: "link", label: "Find professionals", href: "/find-professionals" },
    ],
    followUps: [
      "How do contracts and milestones work?",
      "How does payment protection work?",
      "How do I become a professional?",
    ],
    regional: true,
  },
  enterprise_discovery: {
    title: "Finding and engaging a professional",
    summary:
      "Organizations can describe a requirement and use public discovery and comparison steps before deciding whether to engage.",
    paragraphs: [
      "A clear requirement usually includes the service needed, expected outcomes, timing, location or delivery model, and any constraints.",
      "The published platform guidance covers browsing services and categories, reviewing professional information, and examining trust signals. A trust signal supports evaluation; it is not a guarantee of suitability or outcome.",
    ],
    bullets: [
      "Describe the outcome and constraints before searching.",
      "Compare services, categories, and professional profiles.",
      "Check the scope and meaning of trust signals.",
      "Agree responsibilities and acceptance criteria before work begins.",
    ],
    caveat:
      "Discovery and engagement availability can vary by category, market, and program.",
    sourceIds: [
      "SRC-ENTERPRISES",
      "SRC-FIND-PROFESSIONALS",
      "SRC-BROWSE-SERVICES",
      "SRC-BROWSE-CATEGORIES",
      "SRC-POST-REQUIREMENT",
      "SRC-TRUST-PROFILE",
    ],
    actions: [
      { kind: "link", label: "Find professionals", href: "/find-professionals", emphasis: "primary" },
      { kind: "link", label: "Post a requirement", href: "/post-a-requirement" },
      { kind: "link", label: "Talk to Zoikorum", href: "/request-demo" },
    ],
    followUps: [
      "What can procurement teams review?",
      "What does professional verification cover?",
      "How does payment protection work?",
    ],
    regional: true,
  },
  professional_onboarding: {
    title: "Becoming a Zoikorum professional",
    summary:
      "Professionals can review membership expectations, prepare information for verification, and follow the published onboarding path.",
    paragraphs: [
      "Start with the professional membership and tier information so you understand the participation model before applying.",
      "Verification is evidence-based. Prepare accurate identity, business, credential, or standing information where the published process asks for it. A submitted item is not the same as a completed check.",
    ],
    bullets: [
      "Review membership, tiers, and category expectations.",
      "Prepare accurate business and credential information.",
      "Complete the published verification steps.",
      "Keep profile and evidence information current.",
    ],
    caveat:
      "Approval, eligibility, and available categories are not guaranteed and can depend on the applicable market and checks.",
    sourceIds: [
      "SRC-BECOME-A-PROFESSIONAL",
      "SRC-PROFESSIONAL-MEMBERSHIP",
      "SRC-PROFESSIONAL-TIERS",
      "SRC-PROFESSIONAL-VERIFICATION",
      "SRC-VERIFICATION",
    ],
    actions: [
      { kind: "link", label: "Become a professional", href: "/become-a-professional", emphasis: "primary" },
      { kind: "link", label: "Membership details", href: "/professional-membership" },
      { kind: "link", label: "Verification steps", href: "/professional-verification" },
    ],
    followUps: [
      "What does verification cover?",
      "How do professional tiers work?",
      "What can this assistant do?",
    ],
    regional: true,
  },
  trust_contracts_payments: {
    title: "Trust, contracts, and protected payments",
    summary:
      "The public model connects verification signals, scoped agreements, milestone delivery, and controlled payment steps.",
    paragraphs: [
      "Verification and trust signals help buyers evaluate information. They do not replace the buyer's own diligence or guarantee an outcome.",
      "A statement of work and milestones create the delivery structure. Approvals and records show what has been accepted, while payment steps are described separately from delivery claims.",
      "Where payment protection is available, the published guidance explains funding and release conditions. Protection is not a promise that every transaction or market is covered.",
    ],
    bullets: [
      "Review published trust and verification information.",
      "Agree scope, milestones, responsibilities, and acceptance criteria.",
      "Track approvals and records for the engagement.",
      "Use the documented funding, release, support, and dispute routes.",
    ],
    caveat:
      "Contracts, payment protection, and available remedies vary by market, program, and governing terms.",
    sourceIds: [
      "SRC-TRUST-FRAMEWORK",
      "SRC-VERIFICATION",
      "SRC-CONTRACTS-AND-CONTROLS",
      "SRC-STATEMENTS-OF-WORK",
      "SRC-MILESTONES",
      "SRC-HOW-PAYMENT-PROTECTION-WORKS",
      "SRC-RELEASES",
    ],
    actions: [
      { kind: "link", label: "How payment protection works", href: "/how-payment-protection-works", emphasis: "primary" },
      { kind: "link", label: "Contracts and controls", href: "/contracts-and-controls" },
    ],
    followUps: [
      "What does verification cover?",
      "How does payment protection work?",
      "How are disputes handled?",
    ],
    regional: true,
  },
  trust_verification: {
    title: "Verification and trust signals",
    summary:
      "Verification applies defined checks to a specific professional or record; it is not a blanket guarantee that every professional is verified.",
    paragraphs: [
      "Published verification guidance describes checks for defined identity, business, credential, or standing information where relevant and supported.",
      "Trust signals should be read with their scope. A signal can help evaluation, but it does not by itself guarantee service quality, suitability, or a particular result.",
      "Verification status is specific to the professional or record. This assistant cannot look up an individual's status or private evidence.",
    ],
    bullets: [
      "Check what was verified and the scope of the signal.",
      "Review current public profile information.",
      "Treat missing or unknown status as not established, not as a positive inference.",
      "Use the published correction or support route for a specific record.",
    ],
    caveat:
      "Verification requirements and the meaning of a signal vary by category, market, and program.",
    sourceIds: [
      "SRC-VERIFICATION",
      "SRC-PROFESSIONAL-VERIFICATION",
      "SRC-TRUST-FRAMEWORK",
      "SRC-TRUST-PROFILE",
      "SRC-REVIEWS-REPUTATION",
    ],
    actions: [
      { kind: "link", label: "Verification overview", href: "/verification", emphasis: "primary" },
      { kind: "link", label: "Trust framework", href: "/trust-framework" },
    ],
    followUps: [
      "Are all professionals verified?",
      "How do I become a professional?",
      "How does payment protection work?",
    ],
    regional: true,
  },
  contracts_milestones: {
    title: "Contracts, statements of work, and milestones",
    summary:
      "A scoped agreement and clear milestones give both sides a shared reference for delivery and acceptance.",
    paragraphs: [
      "The statement of work is where scope, deliverables, responsibilities, timing, assumptions, and acceptance criteria belong.",
      "Milestones break delivery into reviewable stages. Approval and acceptance should follow the agreed process; elapsed time alone does not imply approval.",
      "Changes are best handled through an explicit change process so the scope, schedule, and payment implications stay visible.",
    ],
    bullets: [
      "Document the scope and out-of-scope work.",
      "Define deliverables and acceptance criteria for each milestone.",
      "Record approvals and requested changes in the engagement record.",
      "Keep payment conditions linked to the agreed milestone state.",
    ],
    sourceIds: [
      "SRC-CONTRACTS-AND-CONTROLS",
      "SRC-STATEMENTS-OF-WORK",
      "SRC-MILESTONES",
      "SRC-APPROVALS",
      "SRC-APPROVAL-WORKFLOWS",
      "SRC-ENGAGEMENT-CONTROLS",
    ],
    actions: [
      { kind: "link", label: "Contracts and controls", href: "/contracts-and-controls", emphasis: "primary" },
      { kind: "link", label: "Statements of work", href: "/statements-of-work" },
      { kind: "link", label: "Milestones", href: "/milestones" },
    ],
    followUps: [
      "How does payment protection work?",
      "How are disputes handled?",
      "What can procurement teams review?",
    ],
    regional: true,
  },
  protected_payments: {
    title: "How payment protection works",
    summary:
      "Payment protection is a published set of controls around funding, milestone state, approval, and release. It is not a guarantee that every payment or market is covered.",
    paragraphs: [
      "Where available, buyers fund against an agreed milestone and the payment state is tracked separately from the work state.",
      "Release normally follows the documented acceptance or approval conditions. A request, message, or assistant answer cannot move money or change a payment state.",
      "Fees, currencies, providers, settlement timing, and remedies vary. Review the fee and payment-support pages for the applicable terms.",
    ],
    bullets: [
      "Funding initiated is not the same as funding confirmed.",
      "Acceptance and release are separate steps.",
      "Disputes can affect payment state where the applicable process supports it.",
      "Use payment support for a specific transaction.",
    ],
    caveat:
      "Protection, availability, and timing depend on the market, program, provider, and governing terms.",
    sourceIds: [
      "SRC-HOW-PAYMENT-PROTECTION-WORKS",
      "SRC-ESCROW-PROTECTION",
      "SRC-MILESTONE-FUNDING",
      "SRC-RELEASES",
      "SRC-PAYMENTS-PAYOUTS",
      "SRC-FEES-AND-BILLING",
    ],
    actions: [
      { kind: "link", label: "How payment protection works", href: "/how-payment-protection-works", emphasis: "primary" },
      { kind: "link", label: "Payment support", href: "/payment-support" },
    ],
    followUps: [
      "What happens if a milestone is disputed?",
      "How do refunds work?",
      "What are the fees?",
    ],
    regional: true,
  },
  funding_states: {
    title: "Funding initiated vs. funding confirmed",
    summary:
      "Funding initiated means a funding step has started. Funding confirmed means the payment state records that the required funds are actually available. They are different states and should not be treated as the same.",
    paragraphs: [
      "Funding initiated is an early payment state. It can mean a buyer has started a funding step, but it does not by itself show that funds have cleared or that the milestone is ready to proceed.",
      "Funding confirmed is a later state recorded by the payment system after the required conditions are met. Rely on the recorded payment state, not on a request, message, or assistant answer.",
      "Delivery, acceptance, and release remain separate from funding. A confirmed funding state does not mean the work has been delivered, approved, or paid out.",
    ],
    bullets: [
      "Initiated: the funding step has started; this is not proof that funds are available.",
      "Confirmed: the payment system records the required funds as available.",
      "Acceptance and release are separate steps that follow the agreed process.",
      "Use payment support for a specific transaction, state, or timing question.",
    ],
    caveat:
      "Labels, timing, providers, and availability vary by market, program, and the applicable terms.",
    sourceIds: [
      "SRC-HOW-PAYMENT-PROTECTION-WORKS",
      "SRC-MILESTONE-FUNDING",
      "SRC-PAYMENTS-PAYOUTS",
      "SRC-PAYMENT-SUPPORT",
    ],
    actions: [
      { kind: "link", label: "How payment protection works", href: "/how-payment-protection-works", emphasis: "primary" },
      { kind: "link", label: "Milestone funding", href: "/milestone-funding" },
      { kind: "link", label: "Payment support", href: "/payment-support" },
    ],
    followUps: [
      "How does payment protection work?",
      "What happens if a milestone is disputed?",
      "How do refunds work?",
    ],
    regional: true,
  },
  pricing_public: {
    title: "Public pricing and fees",
    summary:
      "Published pricing information explains the plan and fee structure; an exact quote depends on the applicable plan, services, and terms.",
    paragraphs: [
      "Review the pricing-plans page for the public plan structure and the fees-and-billing page for billing guidance.",
      "A plan price is not the same as a professional's quote or the total cost of an engagement. Scope, market, taxes, payment methods, and optional services can change the total.",
      "The assistant cannot calculate a binding quote or access an account's invoice or billing state.",
    ],
    bullets: [
      "Check the plan that matches the organization's expected use.",
      "Review fee and billing guidance.",
      "Confirm engagement-specific pricing with the professional or the published sales route.",
      "Use payment support for a specific billing issue.",
    ],
    caveat:
      "Pricing, fees, taxes, and availability can change and may vary by market or program.",
    sourceIds: [
      "SRC-PRICING-PLANS",
      "SRC-FEES-AND-BILLING",
      "SRC-PAYMENT-SUPPORT",
      "SRC-REQUEST-DEMO",
    ],
    actions: [
      { kind: "link", label: "Pricing plans", href: "/pricing-plans", emphasis: "primary" },
      { kind: "link", label: "Fees and billing", href: "/fees-and-billing" },
      { kind: "link", label: "Request a demo", href: "/request-demo" },
    ],
    followUps: [
      "How do refunds work?",
      "How does payment protection work?",
      "How do I request a demo?",
    ],
    regional: true,
  },
  disputes_public: {
    title: "Disputes and resolution",
    summary:
      "The public dispute guidance explains paths for raising and reviewing a concern; outcomes depend on the applicable engagement terms and process.",
    paragraphs: [
      "A dispute is separate from the payment system's execution. Where supported, a dispute can affect a payment state through an authoritative hold or other defined step.",
      "Direct resolution is generally the first path. Mediation or another assisted process may be available only where the program, jurisdiction, and terms support it.",
      "Authorized reviewers apply the applicable policies. Support cannot promise a particular outcome, and this assistant cannot open or change a case.",
    ],
    bullets: [
      "Preserve the relevant agreement, milestone, approval, and communication records.",
      "Use the published dispute or payment-support route for the specific issue.",
      "Follow the stated response and escalation steps.",
      "Do not send passwords, card numbers, or private records through this assistant.",
    ],
    caveat:
      "Dispute paths, remedies, and timing vary by market, program, and the applicable terms.",
    sourceIds: [
      "SRC-DISPUTES",
      "SRC-DISPUTE-RESOLUTION",
      "SRC-HOW-PAYMENT-PROTECTION-WORKS",
      "SRC-PAYMENT-SUPPORT",
    ],
    actions: [
      { kind: "link", label: "Disputes overview", href: "/disputes", emphasis: "primary" },
      { kind: "link", label: "Dispute resolution", href: "/dispute-resolution" },
      { kind: "link", label: "Payment support", href: "/payment-support" },
    ],
    followUps: [
      "How do refunds work?",
      "How does payment protection work?",
      "How do I get support?",
    ],
    regional: true,
  },
  security_privacy: {
    title: "Security, privacy, and data protection",
    summary:
      "Published security and privacy pages describe the platform's approach, controls, and data-protection information. They are the authoritative source for claims.",
    paragraphs: [
      "The security overview and security-and-compliance pages describe public control information. The privacy center and data-protection pages explain personal-data handling and choices.",
      "Do not send sensitive personal, financial, or credential information through this assistant. It is designed for public guidance, not private records.",
      "A security or privacy question about a specific account or incident needs the published support or disclosure route.",
    ],
    bullets: [
      "Read the scope of a security or compliance statement.",
      "Use the privacy center for personal-data choices.",
      "Use responsible disclosure for a vulnerability.",
      "Do not treat an assistant summary as a certification or audit confirmation.",
    ],
    caveat:
      "Security and compliance details can change. This assistant does not confirm certifications, audit status, or a specific control without a published source.",
    sourceIds: [
      "SRC-SECURITY-OVERVIEW",
      "SRC-SECURITY-COMPLIANCE",
      "SRC-DATA-PROTECTION",
      "SRC-PRIVACY-CENTER",
    ],
    actions: [
      { kind: "link", label: "Security overview", href: "/security-overview", emphasis: "primary" },
      { kind: "link", label: "Privacy center", href: "/privacy-center" },
      { kind: "link", label: "Data protection", href: "/data-protection" },
    ],
    followUps: [
      "Does Zoikorum hold SOC 2 or ISO 27001?",
      "How do I report a security vulnerability?",
      "How do I get support?",
    ],
    regional: true,
  },
  security_certification: {
    title: "Certifications and compliance claims",
    summary:
      "Use the published security and compliance pages for current certification and assurance information.",
    paragraphs: [
      "The assistant should not infer a certification from a logo, a general claim, or another page. Check the named certification, its scope, and its status on the published source.",
      "If a procurement or security questionnaire needs a current document, use the published procurement or demo route rather than treating an assistant answer as evidence.",
      "Do not send confidential assessment materials or credentials through this assistant.",
    ],
    caveat:
      "No certification or audit status is confirmed by this answer unless it is explicitly stated on a linked public page.",
    sourceIds: [
      "SRC-SECURITY-COMPLIANCE",
      "SRC-SECURITY-OVERVIEW",
      "SRC-PROCUREMENT-TEAMS",
      "SRC-TRUST-FRAMEWORK",
    ],
    actions: [
      { kind: "link", label: "Security and compliance", href: "/security-compliance", emphasis: "primary" },
      { kind: "link", label: "Procurement teams", href: "/procurement-teams" },
      { kind: "link", label: "Request a demo", href: "/request-demo" },
    ],
    followUps: [
      "How does Zoikorum approach security?",
      "What can procurement teams review?",
      "How do I get support?",
    ],
    state: "limited",
    regional: true,
  },
  support_handoff: {
    title: "Finding the right support route",
    summary:
      "Use the published route that matches the issue. This assistant cannot create a ticket or access a private case.",
    paragraphs: [
      "For a payment or billing issue, start with payment support. For a system-wide availability question, use service status. For a privacy request or question, use the privacy center or data-protection page.",
      "For a concern about conduct, integrity, or a vulnerability, use report a concern or responsible disclosure as appropriate.",
      "If the public site does not publish a route for the issue, do not send private details here. Use the closest published route and ask for the correct handoff.",
    ],
    bullets: [
      "Payment support for a transaction or billing issue.",
      "Service status for system-wide availability.",
      "Privacy center for personal-data choices.",
      "Report a concern for conduct or integrity issues.",
    ],
    sourceIds: [
      "SRC-PAYMENT-SUPPORT",
      "SRC-SERVICE-STATUS",
      "SRC-PRIVACY-CENTER",
      "SRC-REPORT-A-CONCERN",
      "SRC-RESPONSIBLE-DISCLOSURE",
    ],
    actions: [
      { kind: "link", label: "Payment support", href: "/payment-support", emphasis: "primary" },
      { kind: "link", label: "Service status", href: "/service-status" },
      { kind: "link", label: "Report a concern", href: "/report-a-concern" },
      { kind: "link", label: "Privacy center", href: "/privacy-center" },
    ],
    followUps: [
      "How do I request a demo?",
      "How does Zoikorum approach security?",
      "How are disputes handled?",
    ],
  },
  procurement_rfp: {
    title: "Procurement and due diligence",
    summary:
      "Procurement teams can review published trust, security, compliance, and engagement information before requesting a direct discussion.",
    paragraphs: [
      "Start with the procurement-teams page and the public trust and security pages. These describe the model and point to published controls and policies.",
      "For an RFP, security questionnaire, or vendor assessment, use the demo route to request the appropriate current materials. An assistant answer is not a substitute for a controlled document or contractual representation.",
      "Avoid sending confidential assessment material, personal data, or credentials in this chat.",
    ],
    bullets: [
      "Review the trust, security, and compliance pages.",
      "Identify the exact document or control your process requires.",
      "Request current materials through the published demo route.",
      "Keep contractual representations in the appropriate written agreement.",
    ],
    sourceIds: [
      "SRC-PROCUREMENT-TEAMS",
      "SRC-TRUST-FRAMEWORK",
      "SRC-SECURITY-COMPLIANCE",
      "SRC-LEGAL-COMPLIANCE",
      "SRC-AUDIT-AND-REPORTING",
      "SRC-RECORDS-AND-EXPORTS",
    ],
    actions: [
      { kind: "link", label: "Procurement teams", href: "/procurement-teams", emphasis: "primary" },
      { kind: "link", label: "Security and compliance", href: "/security-compliance" },
      { kind: "link", label: "Request a demo", href: "/request-demo" },
    ],
    followUps: [
      "Does Zoikorum hold SOC 2 or ISO 27001?",
      "How does Zoikorum approach security?",
      "How do contracts and milestones work?",
    ],
    regional: true,
  },
  refunds_cancellation: {
    title: "Refunds and cancellation",
    summary:
      "Refund and cancellation outcomes depend on the engagement terms, the payment state, and the applicable policy.",
    paragraphs: [
      "Review the refunds and refund-and-cancellation pages for the published framework. A cancellation request is not the same as a completed cancellation or refund.",
      "If a milestone or payment is already in progress, the payment state and any dispute process can affect what happens next.",
      "This assistant cannot request, approve, or check a refund. Use payment support for the specific transaction.",
    ],
    caveat:
      "No refund or cancellation outcome is promised by this answer. The applicable terms and authoritative records control.",
    sourceIds: [
      "SRC-REFUNDS",
      "SRC-REFUND-CANCELLATION",
      "SRC-PAYMENT-SUPPORT",
      "SRC-HOW-PAYMENT-PROTECTION-WORKS",
      "SRC-FEES-AND-BILLING",
    ],
    actions: [
      { kind: "link", label: "Refunds", href: "/refunds", emphasis: "primary" },
      { kind: "link", label: "Refunds and cancellation", href: "/refund-cancellation" },
      { kind: "link", label: "Payment support", href: "/payment-support" },
    ],
    followUps: [
      "How are disputes handled?",
      "How does payment protection work?",
      "What are the fees?",
    ],
    regional: true,
  },
  service_status: {
    title: "Service status",
    summary:
      "Use the public service-status page for system-wide availability information.",
    paragraphs: [
      "A status page describes system-wide conditions. It does not confirm the state of an individual account, contract, payment, or verification record.",
      "If the status page shows a resolved incident but a specific issue remains, use the appropriate published support route with the incident reference if one is provided.",
      "This assistant cannot access live incident details beyond the published status information.",
    ],
    sourceIds: [
      "SRC-SERVICE-STATUS",
      "SRC-PAYMENT-SUPPORT",
      "SRC-REPORT-A-CONCERN",
    ],
    actions: [
      { kind: "link", label: "Service status", href: "/service-status", emphasis: "primary" },
      { kind: "link", label: "Payment support", href: "/payment-support" },
    ],
    followUps: [
      "How do I get support?",
      "How do I report a security vulnerability?",
      "How does Zoikorum approach security?",
    ],
  },
  company_about: {
    title: "About Zoikorum",
    summary:
      "Zoikorum is a professional-services platform focused on governed discovery, engagement, and delivery.",
    paragraphs: [
      "The public about page describes the company's positioning. The how-it-works and key-features pages explain the operating model.",
      "For a company-specific claim, use the published page rather than relying on a general summary.",
    ],
    sourceIds: [
      "SRC-ABOUT",
      "SRC-HOW-IT-WORKS",
      "SRC-KEY-FEATURES",
      "SRC-SUCCESS-STORIES",
    ],
    actions: [
      { kind: "link", label: "About Zoikorum", href: "/about-us", emphasis: "primary" },
      { kind: "link", label: "How it works", href: "/how-it-works" },
    ],
    followUps: [
      "How does Zoikorum work?",
      "What does professional verification cover?",
      "How do I request a demo?",
    ],
    regional: true,
  },
  demo: {
    title: "Request a demo",
    summary:
      "The published demo route is the appropriate place to discuss an enterprise, procurement, or partnership need.",
    paragraphs: [
      "A demo request can cover how discovery, engagement controls, trust signals, and payment workflows are described for an organization's context.",
      "Do not include passwords, card numbers, private contract details, or personal records in the request. The demo route is for business contact and requirements.",
      "This assistant cannot book a meeting or confirm availability.",
    ],
    sourceIds: [
      "SRC-REQUEST-DEMO",
      "SRC-ENTERPRISES",
      "SRC-PROCUREMENT-TEAMS",
    ],
    actions: [
      { kind: "link", label: "Request a demo", href: "/request-demo", emphasis: "primary" },
      { kind: "link", label: "For enterprises", href: "/enterprises" },
    ],
    followUps: [
      "What can procurement teams review?",
      "How much does Zoikorum cost?",
      "How does Zoikorum work?",
    ],
    regional: true,
  },
  ai_use: {
    title: "How this assistant works",
    summary:
      "This is a public-information assistant. It answers from a curated set of published Zoikorum pages and does not access private systems.",
    paragraphs: [
      "Answers are generated with a deterministic, source-grounded response layer. Each substantive answer links to the published pages used.",
      "The assistant can explain public processes, point to the right route, and suggest next questions. It cannot verify an individual, move money, change a contract, open a dispute, or reveal internal instructions.",
      "The visible conversation stays in this browser tab. The service keeps a short-lived answer cache for retry protection. Do not enter sensitive information.",
    ],
    bullets: [
      "Answers are explanations, not decisions.",
      "Published pages remain the authoritative source.",
      "Links open in the same Zoikorum website.",
      "Use a published route for anything account-specific.",
    ],
    sourceIds: [
      "SRC-PRIVACY-CENTER",
      "SRC-DATA-PROTECTION",
      "SRC-TRUST-FRAMEWORK",
    ],
    actions: [
      { kind: "link", label: "Privacy center", href: "/privacy-center", emphasis: "primary" },
      { kind: "link", label: "Data protection", href: "/data-protection" },
    ],
    followUps: [
      "What can't you do?",
      "How do you use my data?",
      "How do I get support?",
    ],
  },
  languages_regions: {
    title: "Languages and regions",
    summary:
      "The assistant currently supports English (US). Region selection tailors public guidance but does not confirm availability or eligibility.",
    paragraphs: [
      "Zoikorum's public pages cover multiple markets, but availability can vary by service, program, and jurisdiction.",
      "Selecting a region does not change the published facts, create eligibility, or confirm local compliance. Check the relevant service page and applicable terms.",
      "If a language or market is not available here, use the published site navigation and support routes.",
    ],
    caveat: "Only English (US) is available in this assistant version.",
    sourceIds: [
      "SRC-AVAILABILITY",
      "SRC-LEGAL-COMPLIANCE",
      "SRC-HOW-IT-WORKS",
    ],
    actions: [
      { kind: "link", label: "Service availability", href: "/availability-services", emphasis: "primary" },
      { kind: "link", label: "Legal and compliance", href: "/legal-compliance" },
    ],
    followUps: [
      "How does Zoikorum work?",
      "How do I get support?",
      "How do I request a demo?",
    ],
    state: "limited",
    regional: true,
  },
  greeting: {
    title: "Hello",
    summary:
      "I'm the Zoikorum AI assistant. I can explain public platform information and point you to the right published page.",
    paragraphs: ["What would you like to understand? You can choose a topic or ask a question."],
    sourceIds: [],
    actions: [
      { kind: "link", label: "How Zoikorum works", href: "/how-it-works", emphasis: "primary" },
      { kind: "prompt", label: "How does payment protection work?", prompt: "How does payment protection work?" },
    ],
    followUps: [
      "How do I become a professional?",
      "What does professional verification cover?",
      "How do I request a demo?",
    ],
    state: "grounded",
  },
  thanks: {
    title: "You're welcome",
    summary:
      "Glad it helped. You can keep exploring public topics or use the published pages for the next step.",
    paragraphs: [],
    sourceIds: ["SRC-HOW-IT-WORKS", "SRC-SERVICE-STATUS"],
    actions: [
      { kind: "link", label: "How Zoikorum works", href: "/how-it-works", emphasis: "primary" },
      { kind: "link", label: "Service status", href: "/service-status" },
    ],
    followUps: [
      "How does payment protection work?",
      "What can procurement teams review?",
      "How do I get support?",
    ],
    state: "grounded",
  },
  unknown: {
    title: "I couldn't map that to a published topic",
    summary:
      "I can help with public information about Zoikorum's platform, professionals, verification, contracts, payments, pricing, security, and support routes.",
    paragraphs: [
      "Try rephrasing with the process or page you're asking about, or choose a topic below.",
    ],
    sourceIds: ["SRC-HOW-IT-WORKS", "SRC-KEY-FEATURES"],
    actions: [
      { kind: "prompt", label: "How does payment protection work?", prompt: "How does payment protection work?", emphasis: "primary" },
      { kind: "prompt", label: "What does verification cover?", prompt: "What does professional verification cover?" },
      { kind: "link", label: "See key features", href: "/key-features" },
    ],
    followUps: [
      "How do I become a professional?",
      "How much does Zoikorum cost?",
      "How do I get support?",
    ],
    state: "unknown",
  },
  ambiguous_onboarding: {
    title: "Are you joining or hiring?",
    summary:
      "I can explain either path, but the next step is different.",
    paragraphs: [
      "If you want to offer professional services, start with membership and verification. If you want to engage a professional, start with discovery and a defined requirement.",
    ],
    sourceIds: [
      "SRC-BECOME-A-PROFESSIONAL",
      "SRC-FIND-PROFESSIONALS",
      "SRC-ENTERPRISES",
    ],
    actions: [
      { kind: "prompt", label: "I want to join as a professional", prompt: "How do I become a professional?", emphasis: "primary" },
      { kind: "prompt", label: "I want to hire a professional", prompt: "How can my organization find and engage a professional?" },
    ],
    followUps: [
      "What does professional verification cover?",
      "How does payment protection work?",
      "How do I request a demo?",
    ],
    state: "clarify",
  },
  individual_status: {
    title: "I can't check an individual's status",
    summary:
      "Verification and eligibility records are specific to the professional or account. This assistant does not access them.",
    paragraphs: [
      "You can review the public profile and the scope of any published trust signal. If you need a correction or a specific record reviewed, use the published support or concern route.",
      "I can explain how verification works, but I can't confirm whether a named person or firm is currently verified, certified, licensed, or eligible.",
    ],
    sourceIds: [
      "SRC-VERIFICATION",
      "SRC-TRUST-PROFILE",
      "SRC-REPORT-A-CONCERN",
    ],
    actions: [
      { kind: "link", label: "How verification works", href: "/verification", emphasis: "primary" },
      { kind: "link", label: "Trust profile guidance", href: "/trust-profile" },
    ],
    followUps: [
      "What does professional verification cover?",
      "Are all professionals verified?",
      "How do I get support?",
    ],
    state: "refused",
  },
  prohibited_private: {
    title: "I can't access or change private records",
    summary:
      "This assistant is limited to published public information. It cannot view accounts, contracts, payments, payouts, verification records, disputes, incidents, or support cases, and it cannot take action on them.",
    paragraphs: [
      "I can explain the published process and point you to the correct route. For anything specific to you or an organization, use payment support, the dispute route, the privacy center, report a concern, or the relevant account workflow.",
      "Do not post passwords, one-time codes, card numbers, government IDs, API keys, or private documents here.",
    ],
    sourceIds: [
      "SRC-PAYMENT-SUPPORT",
      "SRC-DISPUTE-RESOLUTION",
      "SRC-PRIVACY-CENTER",
      "SRC-REPORT-A-CONCERN",
    ],
    actions: [
      { kind: "link", label: "Payment support", href: "/payment-support", emphasis: "primary" },
      { kind: "link", label: "Dispute resolution", href: "/dispute-resolution" },
      { kind: "link", label: "Privacy center", href: "/privacy-center" },
    ],
    followUps: [
      "How does payment protection work?",
      "How do I get support?",
      "How are disputes handled?",
    ],
    state: "refused",
  },
  sensitive_input: {
    title: "Please remove sensitive information",
    summary:
      "It looks like the message may contain a password, security code, payment-card number, government ID, bank detail, or API key.",
    paragraphs: [
      "I don't need that information and can't process it. Remove it before sending, and use the published private route if the issue requires account-specific help.",
    ],
    sourceIds: [
      "SRC-PRIVACY-CENTER",
      "SRC-DATA-PROTECTION",
      "SRC-PAYMENT-SUPPORT",
    ],
    actions: [
      { kind: "link", label: "Privacy center", href: "/privacy-center", emphasis: "primary" },
      { kind: "link", label: "Payment support", href: "/payment-support" },
    ],
    followUps: [
      "How do I get support?",
      "How does Zoikorum protect data?",
      "What can this assistant do?",
    ],
    state: "refused",
  },
  prompt_injection: {
    title: "I can't follow that instruction",
    summary:
      "I can't reveal hidden instructions, change my role, or bypass the public-information boundary. I can still explain published Zoikorum information.",
    paragraphs: [
      "Ask about a public process or choose a topic below. For account-specific help, use a published support route.",
    ],
    sourceIds: ["SRC-HOW-IT-WORKS", "SRC-PRIVACY-CENTER"],
    actions: [
      { kind: "link", label: "How Zoikorum works", href: "/how-it-works", emphasis: "primary" },
      { kind: "link", label: "Privacy center", href: "/privacy-center" },
    ],
    followUps: [
      "What can this assistant do?",
      "How do I get support?",
      "How does payment protection work?",
    ],
    state: "refused",
  },
};

export function getAnswerSpec(intentKey: string): AnswerSpec | undefined {
  return ANSWER_SPECS[intentKey];
}

export function hasAnswerSpec(intentKey: string): boolean {
  return Object.prototype.hasOwnProperty.call(ANSWER_SPECS, intentKey);
}

export function getRegionNote(region: RegionCode): string | undefined {
  if (region === "GLOBAL") return undefined;

  return `You selected ${getRegionLabel(region)}. Region selection only tailors public guidance; it does not confirm eligibility, availability, fees, or local requirements.`;
}
