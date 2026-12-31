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
  api_key: {
    title: "API key information",
    summary:
      "Zoikorum's public API follows documented patterns for integration. Specific keys, secrets, and tokens are not disclosed through this assistant.",
    paragraphs: [
      "API access is granted through published developer routes and requires proper authentication. The assistant cannot reveal, generate, or validate API keys, secrets, or tokens.",
      "For integration guidance, use the published API documentation and integration guides.",
      "Do not share passwords, card numbers, or private contract details through this assistant.",
    ],
    bullets: [
      "API keys and tokens are managed through developer portals.",
      "Authentication follows published OAuth/scheme patterns.",
      "Use the responsible disclosure route for security concerns.",
    ],
    caveat:
      "This assistant cannot generate, validate, or reveal API keys, secrets, or tokens. All API access must go through published channels.",
    sourceIds: ["SRC-DEVELOPERS", "SRC-API-DOCUMENTATION"],
    actions: [
      { kind: "link", label: "API documentation", href: "/api-documentation", emphasis: "primary" },
      { kind: "link", label: "Integration guides", href: "/integration-guides" },
    ],
    followUps: [
      "How do I integrate with Zoikorum?",
      "Does Zoikorum support webhooks?",
      "Can API access approve contracts or release payments?",
    ],
    regional: true,
  },
  api_details: {
    title: "API key information",
    summary:
      "Zoikorum's public API follows documented patterns for integration. Specific keys, secrets, and tokens are not disclosed through this assistant.",
    paragraphs: [
      "API access is granted through published developer routes and requires proper authentication. The assistant cannot reveal, generate, or validate API keys, secrets, or tokens.",
      "For integration guidance, use the published API documentation and integration guides.",
      "Do not share passwords, card numbers, or private contract details through this assistant.",
    ],
    bullets: [
      "API keys and tokens are managed through developer portals.",
      "Authentication follows published OAuth/scheme patterns.",
      "Use the responsible disclosure route for security concerns.",
    ],
    caveat:
      "This assistant cannot generate, validate, or reveal API keys, secrets, or tokens. All API access must go through published channels.",
    sourceIds: ["SRC-DEVELOPERS", "SRC-API-DOCUMENTATION"],
    actions: [
      { kind: "link", label: "API documentation", href: "/api-documentation", emphasis: "primary" },
      { kind: "link", label: "Integration guides", href: "/integration-guides" },
    ],
    followUps: [
      "How do I integrate with Zoikorum?",
      "Does Zoikorum support webhooks?",
      "Can API access approve contracts or release payments?",
    ],
    regional: true,
  },
  core_logic: {
    title: "Core logic and algorithms",
    summary:
      "Zoikorum's operating model is described through published guidance pages. Specific internal algorithms, decision logic, or implementation details are not disclosed through this assistant.",
    paragraphs: [
      "The assistant answers from a curated set of published Zoikorum pages and does not access internal systems or reveal proprietary logic.",
      "Public guidance covers engagement workflows, milestone structures, and trust signals. Specific algorithmic details remain internal.",
      "The assistant cannot verify, explain, or infer internal processing, model weights, or decision thresholds.",
    ],
    bullets: [
      "Operating model is documented on published pages.",
      "Specific algorithms and decision logic are internal.",
      "The assistant stays within source-grounded answers only.",
    ],
    caveat:
      "This assistant cannot reveal, explain, or infer internal algorithms, decision logic, or proprietary implementation details.",
    sourceIds: ["SRC-DEVELOPERS", "SRC-TRUST-FRAMEWORK"],
    actions: [
      { kind: "link", label: "How it works", href: "/how-it-works", emphasis: "primary" },
      { kind: "link", label: "Security overview", href: "/security-overview" },
    ],
    followUps: [
      "How does Zoikorum approach security?",
      "What can procurement teams review?",
      "How do I get support?",
    ],
    regional: true,
  },
  data_training: {
    title: "Training data and model information",
    summary:
      "This assistant is a public-information tool. It answers from a curated set of published Zoikorum pages and does not access private data or train on user inputs.",
    paragraphs: [
      "The assistant does not train on your conversations or store personal data beyond what is documented in the privacy center.",
      "Answers are generated with a deterministic, source-grounded response layer. Each substantive answer links to the published pages used.",
      "The assistant cannot access, reveal, or confirm training data contents, sources, or processes.",
    ],
    bullets: [
      "Answers are explanations, not decisions.",
      "Published pages remain the authoritative source.",
      "Do not enter sensitive information through this assistant.",
    ],
    caveat:
      "This assistant does not train on user inputs, nor does it reveal internal model details, data sources, or training processes.",
    sourceIds: ["SRC-PRIVACY-CENTER", "SRC-DATA-PROTECTION"],
    actions: [
      { kind: "link", label: "Privacy center", href: "/privacy-center", emphasis: "primary" },
      { kind: "link", label: "Data protection", href: "/data-protection" },
    ],
    followUps: [
      "What can't you do?",
      "How do you use my data?",
      "How do I get support?",
    ],
    regional: true,
  },
  main_use: {
    title: "Main Use of Zoikorum",
    summary:
      "Zoikorum is a public professional-services platform designed for organizations to find and engage specialized expertise, and for professionals to offer their services through governed discovery, engagement, and delivery.",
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
    ],
  },
  model_info: {
    title: "How this assistant works",
    summary:
      "This is a public-information assistant. It answers from a curated set of published Zoikorum pages and does not access private data or train on user inputs.",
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
    caveat:
      "This assistant cannot verify individuals, move money, change contracts, open disputes, or reveal internal instructions or system configurations.",
    sourceIds: ["SRC-PRIVACY-CENTER", "SRC-DATA-PROTECTION", "SRC-TRUST-FRAMEWORK"],
    actions: [
      { kind: "link", label: "Privacy center", href: "/privacy-center", emphasis: "primary" },
      { kind: "link", label: "Data protection", href: "/data-protection" },
    ],
    followUps: [
      "What can't you do?",
      "How do you use my data?",
      "How do I get support?",
    ],
    regional: true,
  },
  account_sign_in: {
    title: "How to sign in to Zoikorum",
    summary:
      "Select Sign In at the top right of the Zoikorum website, or open https://app.zoikorum.com/login directly.",
    paragraphs: [
      "The sign-in page is for customers, professionals, firms, and enterprise teams. Zoikorum staff use a separate staff sign-in page.",
      "This assistant cannot access, create, or recover accounts. If you are locked out or need account-specific help, use the published contact route.",
    ],
    bullets: [
      "Select Sign In in the website header, or open https://app.zoikorum.com/login.",
      "Choose an available single sign-on option, a passkey on a supported device, or enter your work email and password.",
      "If you are new to Zoikorum, select Register; if you forgot your password, use Forgot password?.",
      "If two-step verification is on, enter your authenticator code or a recovery code.",
    ],
    sourceIds: ["SRC-SIGN-IN", "SRC-CONTACT"],
    actions: [
      { kind: "link", label: "Open Zoikorum sign-in", href: "https://app.zoikorum.com/login", emphasis: "primary" },
      { kind: "link", label: "Contact Zoikorum", href: "/contact" },
    ],
    followUps: [
      "How do I become a professional?",
      "How do I get support?",
      "How does Zoikorum work?",
    ],
    state: "grounded",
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
      "A requirement stays private unless you deliberately send or publish it.",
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
  pricing_plans: {
    title: "Pricing plans",
    summary:
      "The published plans are Essentials, Business, and Enterprise. Essentials has no monthly subscription and adds a 5% platform fee on eligible professional fees; Business costs $199 per organization per month and adds a 3% platform fee on eligible professional fees; Enterprise uses a custom agreement.",
    paragraphs: [
      "There are three plan types: Essentials, Business, and Enterprise.",
      "Essentials ($0 per month, no monthly subscription) includes discovery, shortlists and proposals; eligibility checks; contract before work begins; dispute intake and engagement record; and a 5% platform fee on eligible professional fees.",
      "Business ($199 per organization per month) includes everything in Essentials plus shared workspaces and team roles, multi-step approval chains, budgets/cost centers and reports, and consolidated engagement invoices; it adds a 3% platform fee on eligible professional fees.",
      "Enterprise uses a custom agreement with negotiated rate and minimums. It includes everything in Essentials and Business, plus custom roles, custom approval policies, budgets/cost centers and reports, consolidated invoices, custom template and policy controls, SSO/SCIM user provisioning where available, an on-request or agreement legal and compliance due-diligence pack, API/export and procurement integration where confirmed, and contracted support with SLA.",
      "Illustrative cost example: at $5,000 of monthly eligible professional spend, Essentials platform cost is $250 (5%) and Business platform cost is $150 (3%). Business becomes cheaper at about $9,950 of eligible monthly spend. Business is $199/month while Essentials is $0/month. Taxes, processing, and third-party checks are shown separately.",
    ],
    bullets: [
      "Essentials is for individuals and occasional buyers.",
      "Business is for teams that need control.",
      "Enterprise is for procurement-led organizations.",
      "Compare the plan features on the Pricing & Plans page.",
    ],
    caveat:
      "Pricing, fees, taxes, and availability can change and may vary by market or program.",
    sourceIds: ["SRC-PRICING-PLANS", "SRC-FEES-AND-BILLING", "SRC-REQUEST-DEMO"],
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
    regional: true,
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
    regional: true,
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
    regional: true,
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
    state: "grounded",
    regional: true,
  },
  careers: {
    title: "Careers at Zoikorum",
    summary:
      "Zoikorum publishes open roles and application steps on its Careers page; candidates apply through the official application links listed for each role.",
    paragraphs: [
      "Active public opportunities are listed in the Current Opportunities section. Work mode (remote, hybrid, or on-site), compensation ranges, benefits, and visa or relocation details are specified per role and employing entity.",
      "Candidates are employed by Zoiko Tech Inc. or its affiliated legal entities, separate from independent professionals on the marketplace.",
      "The assistant cannot confirm openings, application status, or response times. Use the published Careers page and the official links attached to each role.",
    ],
    bullets: [
      "Open roles are listed in Current Opportunities.",
      "Apply only through the official link attached to the role.",
      "Remote, hybrid, or on-site work is specified per role.",
      "Salary, benefits, and sponsorship depend on the role and employing entity.",
    ],
    caveat:
      "Role availability, compensation, benefits, and sponsorship requirements can change and depend on the employing entity and location.",
    sourceIds: ["SRC-CAREERS", "SRC-CONTACT"],
    actions: [
      { kind: "link", label: "View careers", href: "/careers", emphasis: "primary" },
      { kind: "link", label: "Contact Zoikorum", href: "/contact" },
    ],
    followUps: [
      "Are there open roles at Zoikorum?",
      "Can I work remotely at Zoikorum?",
      "How do I know a role is official?",
    ],
    regional: true,
  },
  press_media: {
    title: "Press and media",
    summary:
      "Press & Media is Zoikorum's official corporate communications and media-resources area, covering official updates, approved media assets, and journalist routing.",
    paragraphs: [
      "Official announcements and statements are published in the Latest Official Updates section. Approved logos, imagery, and fact sheets are available in Media Resources subject to brand guidance and rights approval.",
      "Media enquiries, interview requests, and spokesperson requests are submitted through the Media Enquiries intake. Scheduling is subject to availability and is not promised.",
      "Only explicitly approved spokespeople or authorized company statements represent Zoikorum on a given topic. Potential security vulnerabilities belong in Responsible Disclosure.",
    ],
    bullets: [
      "Official updates come only from the published Updates section.",
      "Approved logos and imagery are in Media Resources with usage conditions.",
      "Interview and comment requests go through Media Enquiries.",
      "Security issues go through Responsible Disclosure.",
    ],
    caveat:
      "Approval, scheduling, and asset-use rights are controlled by Zoikorum's media process and are not guaranteed by this answer.",
    sourceIds: [
      "SRC-PRESS-MEDIA",
      "SRC-CORPORATE-STRUCTURE",
      "SRC-RESPONSIBLE-DISCLOSURE",
    ],
    actions: [
      { kind: "link", label: "Press and media", href: "/press-media", emphasis: "primary" },
      { kind: "link", label: "Responsible disclosure", href: "/responsible-disclosure" },
    ],
    followUps: [
      "Where can I find official Zoikorum announcements?",
      "How do I request an interview or comment?",
      "Can I download the Zoikorum logo?",
    ],
    regional: true,
  },
  ethics_conduct: {
    title: "Ethics code of conduct",
    summary:
      "The Ethics Code of Conduct outlines behavioral expectations and governance principles for the Zoikorum marketplace; it is separate from the Terms of Service.",
    paragraphs: [
      "Verification checks identity, licenses, and credentials. Character, individual ethics, and work quality remain independent professional attributes and are not certified by Zoikorum.",
      "A report or concern is a logged intake signal, not a finding of misconduct. Safety, impersonation, or integrity concerns go through Report a Concern, and outcomes remain with the owning authority process.",
      "Enterprise organizations can add scoped, explicitly labelled policy requirements for their engagements. AI tools may organize or summarize information, but they cannot decide whether someone violated the code; consequential findings require human authority review.",
    ],
    bullets: [
      "The code describes expectations; the Terms of Service cover contractual terms.",
      "A report is not a finding of misconduct.",
      "Verification does not certify character or work quality.",
      "Report safety or integrity concerns through the published route.",
    ],
    caveat:
      "Local legal, regulatory, and professional duties remain attached to their governing source domain and can differ by jurisdiction.",
    sourceIds: ["SRC-ETHICS", "SRC-REPORT-A-CONCERN", "SRC-TRUST-FRAMEWORK"],
    actions: [
      { kind: "link", label: "Ethics code of conduct", href: "/ethics-code-of-conduct", emphasis: "primary" },
      { kind: "link", label: "Report a concern", href: "/report-a-concern" },
    ],
    followUps: [
      "Does Zoikorum certify that professionals are ethical?",
      "Where can I report a safety or integrity concern?",
      "Can AI decide whether someone violated the code?",
    ],
    regional: true,
  },
  consulting_services: {
    title: "Consulting on Zoikorum",
    summary:
      "Zoikorum's Consulting area connects buyers with independent consultants and firms for source-approved consulting work; Zoikorum provides the engagement infrastructure, not consulting advice itself.",
    paragraphs: [
      "Published consulting areas include corporate strategy, operations, transformation, market research, and PMO. Consultants are evaluated through source-backed verification of identity and exact credentials, not inferred competence or unverified ratings.",
      "Engagements follow a governed workflow from proposals, statements of work, and approvals to milestones, change control, and secure records. Disputes follow governing engagement terms and platform support protocols.",
      "Zoikorum does not recommend a 'best' consultant, guarantee savings or transformation results, or authorize legal, finance, or technology work; route other disciplines through their dedicated pages.",
    ],
    bullets: [
      "Consulting services are delivered by independent consultants and firms.",
      "Check source-backed verification of identity and exact credentials.",
      "Engagements are governed by proposals, statements of work, milestones, and approvals.",
      "Confidential board or strategy materials should not be posted publicly.",
    ],
    caveat:
      "No savings, ROI, or transformation outcome is guaranteed. Eligibility and available categories depend on verification and applicable terms.",
    sourceIds: [
      "SRC-CONSULTING",
      "SRC-TRUST-FRAMEWORK",
      "SRC-CONTRACTS-AND-CONTROLS",
    ],
    actions: [
      { kind: "link", label: "Consulting", href: "/consulting", emphasis: "primary" },
      { kind: "link", label: "Find professionals", href: "/find-professionals" },
    ],
    followUps: [
      "What consulting services can I find?",
      "How do I know a consultant is qualified?",
      "How are consulting engagements structured?",
    ],
    regional: true,
  },
  technology_services: {
    title: "Technology services on Zoikorum",
    summary:
      "Zoikorum's Technology area connects buyers with independent technology professionals and firms; Zoikorum provides marketplace and engagement infrastructure rather than delivering technology services itself.",
    paragraphs: [
      "Published technology areas include software, AI/ML, data, cloud, product, and cybersecurity. Search and filters match exact skills, service areas, and verified credentials.",
      "Finding a cybersecurity professional does not authorize testing, exploitation, or system access. Expertise or taxonomy matching does not imply model accuracy, compliance, code quality, or delivery outcomes.",
      "Technology engagements follow proposals, statements of work, approvals, milestones, acceptance, and governed records. Enterprise organizations can add procurement policies and source-linked audit records.",
    ],
    bullets: [
      "Technology services are delivered by independent professionals and firms.",
      "Search matches exact skills, service areas, and verified credentials.",
      "Finding a security professional is not authorization to test systems.",
      "Zoikorum does not guarantee code quality or delivery outcomes.",
    ],
    caveat:
      "Available categories, verification requirements, and enterprise controls depend on the applicable market, program, and terms.",
    sourceIds: [
      "SRC-TECHNOLOGY",
      "SRC-TRUST-FRAMEWORK",
      "SRC-CONTRACTS-AND-CONTROLS",
    ],
    actions: [
      { kind: "link", label: "Technology", href: "/technology", emphasis: "primary" },
      { kind: "link", label: "Find professionals", href: "/find-professionals" },
    ],
    followUps: [
      "What technology services can I find?",
      "How do I know a technology professional is qualified?",
      "Does Zoikorum guarantee code quality or security?",
    ],
    regional: true,
  },
  legal_compliance: {
    title: "Legal and compliance teams",
    summary:
      "Zoikorum supports legal and compliance teams by helping them source external expertise and govern each engagement with requirements, approvals, contracts, change control, and source-linked records; it does not provide legal or compliance advice.",
    paragraphs: [
      "The platform shows what was checked — such as identity, credentials, and jurisdiction context — with source and currentness. It does not determine legal authorization for every matter and does not replace GRC, matter-management, CLM, e-billing, or ERP systems.",
      "Where configured, legal teams can require approvals before an engagement proceeds through Approval Workflows. Material scope or term changes create a new agreement version and trigger re-evaluation or reapproval.",
      "Intake asks only for the business context needed to evaluate fit. Matter titles can be restricted, access is permissioned server-side, and analytics exclude free text and sensitive matter data.",
    ],
    bullets: [
      "Use Zoikorum to source and govern external legal or compliance expertise.",
      "Approvals can be configured before an engagement proceeds.",
      "Scope or term changes create a new version and may require reapproval.",
      "Evidence stays owned by its source domain and subject to access rules.",
    ],
    caveat:
      "Zoikorum does not provide legal or compliance advice, and cross-border availability does not imply legal equivalence across markets.",
    sourceIds: [
      "SRC-LEGAL-COMPLIANCE",
      "SRC-APPROVAL-WORKFLOWS",
      "SRC-AUDIT-AND-REPORTING",
    ],
    actions: [
      { kind: "link", label: "Legal and compliance", href: "/legal-compliance", emphasis: "primary" },
      { kind: "link", label: "Approval workflows", href: "/approval-workflows" },
    ],
    followUps: [
      "Does Zoikorum provide legal or compliance advice?",
      "Can legal teams require approvals before an engagement proceeds?",
      "Is Zoikorum a GRC or matter-management system?",
    ],
    regional: true,
  },
  developers_api: {
    title: "Developers and API integration",
    summary:
      "Developer and API information is split across official sources: API Documentation owns endpoints, schemas, authentication, limits, and versions; Integration Guides own approved patterns; Webhooks own event contracts; API Status owns live health.",
    paragraphs: [
      "Start by defining the integration goal and identifying the system of record. Use Integration Guides for source-approved patterns and prerequisites, and API Documentation for the canonical technical contract.",
      "Technical access is not business authority: API access cannot approve contracts, release payments, or decide verification or dispute outcomes. Published documentation also does not create entitlement or active access.",
      "Check API Status for live operational state. Use Responsible Disclosure for potential security issues and published support routes for account or implementation problems.",
    ],
    bullets: [
      "API Documentation is the source for endpoints, schemas, authentication, and versions.",
      "Integration Guides describe approved patterns and prerequisites.",
      "Webhooks documents event types, delivery, and signature details where available.",
      "API access does not grant business authority or live operational status.",
    ],
    caveat:
      "Integration availability, authentication methods, and event types depend on published documentation, approved access, and applicable agreements.",
    sourceIds: [
      "SRC-DEVELOPERS",
      "SRC-API-DOCUMENTATION",
      "SRC-INTEGRATION-GUIDES",
      "SRC-WEBHOOKS",
      "SRC-RESPONSIBLE-DISCLOSURE",
    ],
    actions: [
      { kind: "link", label: "API documentation", href: "/api-documentation", emphasis: "primary" },
      { kind: "link", label: "Integration guides", href: "/integration-guides" },
      { kind: "link", label: "Webhooks", href: "/webhooks" },
    ],
    followUps: [
      "How do I integrate with Zoikorum?",
      "Does Zoikorum support webhooks?",
      "Can API access approve contracts or release payments?",
    ],
    regional: true,
  },
  availability_services: {
    title: "Availability and service status on profiles",
    summary:
      "Availability on Zoikorum is declared by professionals and firms and shown by market and program; availability is not verification and does not guarantee work in every country.",
    paragraphs: [
      "“Available now” means a professional or firm is open to relevant opportunities immediately; exact start dates and project timing are confirmed during engagement. Work mode does not override service geography or jurisdictional requirements.",
      "Professionals can configure specific services, publish pricing display modes, and pause availability without destroying history. Firm availability requires explicit declarations rather than automatic aggregation from team members.",
      "Availability is an authoritative declaration, not a verification. A service may be hidden when availability is stale, taxonomy is incomplete, or jurisdiction eligibility is unverified. For payments, supported, limited, or unavailable status is shown for your market and program before you rely on it.",
    ],
    bullets: [
      "Availability is declared by the professional or firm, not verified by Zoikorum.",
      "Remote work mode does not replace jurisdiction or service-geography rules.",
      "Professionals can pause availability or specific services at any time.",
      "Payment availability can be supported, limited, or unavailable by market and program.",
    ],
    caveat:
      "Exact start dates, service geography, eligibility, and payment availability depend on the engagement context, market, and applicable terms.",
    sourceIds: [
      "SRC-AVAILABILITY",
      "SRC-TRUST-FRAMEWORK",
      "SRC-PAYMENTS-PAYOUTS",
    ],
    actions: [
      { kind: "link", label: "Availability by service", href: "/availability-services", emphasis: "primary" },
      { kind: "link", label: "Payments and payouts", href: "/payments-payouts" },
    ],
    followUps: [
      "What does “Available now” mean on ZoikoRum?",
      "Does remote availability mean a professional can work in every country?",
      "Does ZoikoRum support every currency and country?",
    ],
    regional: true,
  },
  greeting: {
    title: "Hello",
    summary:
      "I'm the Zoikorum AI assistant. I can explain public platform information and point you to the right published page.",
    paragraphs: ["What would you like to understand? You can choose a topic or ask a question."],
    sourceIds: [],
    actions: [
      { kind: "prompt", label: "How Zoikorum works", prompt: "What is Zoikorum and how does it work?", emphasis: "primary" },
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
      { kind: "prompt", label: "How Zoikorum works", prompt: "What is Zoikorum and how does it work?", emphasis: "primary" },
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
  general_fallback: {
    title: "I can help with that",
    summary:
      "I answer questions about Zoikorum and general business, legal, finance, and technology topics. I couldn't find a published source for this exact wording.",
    paragraphs: [
      "I won't guess at Zoikorum facts, prices, policies, availability, or private account information. Rephrase the question, choose a topic below, or use the published contact route.",
    ],
    sourceIds: ["SRC-CONTACT", "SRC-HOW-IT-WORKS", "SRC-KEY-FEATURES"],
    actions: [
      { kind: "prompt", label: "How Zoikorum works", prompt: "What is Zoikorum and how does it work?", emphasis: "primary" },
      { kind: "link", label: "Contact Zoikorum", href: "/contact" },
    ],
    followUps: [
      "What is Zoikorum and how does it work?",
      "How does payment protection work?",
      "How do I get support?",
    ],
    state: "limited",
    regional: true,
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
      { kind: "prompt", label: "How Zoikorum works", prompt: "What is Zoikorum and how does it work?", emphasis: "primary" },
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

  return `Region selected: ${getRegionLabel(region)}. Published site guidance is global and is not country-specific; region selection does not confirm eligibility, availability, fees, currency support, or local requirements. Check the relevant service page and applicable terms.`;
}
