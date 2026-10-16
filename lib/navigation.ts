export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavGroup = {
  label: string;
  href: string;
  links: NavLink[];
};

export const primaryNav: NavGroup[] = [
  {
    label: "Platform",
    href: "/how-it-works",
    links: [
      { label: "Overview", href: "/how-it-works", description: "Complete platform ecosystem for governed professional engagements." },
      { label: "Marketplace", href: "/find-professionals", description: "Search, filter and find verified global professionals." },
      { label: "Verification & Trust", href: "/professional-tiers", description: "Multi-jurisdiction vetting, credentials and compliance." },
      { label: "How It Works", href: "/how-it-works", description: "Step-by-step engagement workflow from post to release." },
      { label: "Key Features", href: "/key-features", description: "Discovery, vetting, scope, payments and governance in one place." },
      { label: "Pricing Plans", href: "/pricing-plans", description: "Buyer, professional and enterprise commercial model." },
      { label: "Success Stories", href: "/success-stories", description: "How teams run governed engagements on Zoikorum." },
    ],
  },
  {
    label: "Contracts & Controls",
    href: "/contracts-and-controls",
    links: [
      { label: "Smart Contracts", href: "/contracts-and-controls", description: "Enforceable cross-border digital contracts." },
      { label: "Statements of Work", href: "/statements-of-work", description: "Defined scope, deliverables and timelines." },
      { label: "Milestones & Approvals", href: "/milestones", description: "Structured check-ins and sign-offs." },
      { label: "Engagement Controls", href: "/engagement-controls", description: "Governance policies, audit trails and records." },
      { label: "Records & Exports", href: "/records-and-exports", description: "Connected records and permissioned, scoped exports." },
    ],
  },
  {
    label: "Payment Protection",
    href: "/escrow-protection",
    links: [
      { label: "Protection Framework", href: "/escrow-protection", description: "Escrow-grade security for clients and talent." },
      { label: "Milestone Funding", href: "/milestones", description: "Funds locked and verified before work starts." },
      { label: "Releases & Refunds", href: "/payments-payouts", description: "Transparent release conditions and fair dispute support." },
      { label: "Fees & Billing", href: "/pricing-plans", description: "Predictable, clear fee tiers with zero surprises." },
    ],
  },
  {
    label: "Solutions",
    href: "/enterprises",
    links: [
      { label: "Legal", href: "/solutions/legal", description: "Jurisdiction-specific legal counsel and advisory." },
      { label: "Finance & Accounting", href: "/solutions/finance", description: "Auditing, tax planning and CFO services." },
      { label: "Technology & Software", href: "/solutions/technology", description: "Engineering, architecture and cloud solutions." },
      { label: "Consulting & Strategy", href: "/solutions/consulting", description: "Executive guidance and corporate development." },
      { label: "Startups & Growth", href: "/startups", description: "Governed engagements for fast-moving companies." },
    ],
  },
  {
    label: "Professionals",
    href: "/become-a-professional",
    links: [
      { label: "Become a Professional", href: "/become-a-professional", description: "Apply to join the elite verified talent network." },
      { label: "Professional Membership", href: "/professional-tiers", description: "Tiers, benefits and global marketplace access." },
      { label: "Verification Process", href: "/professional-tiers", description: "Identity, credential and reputation vetting." },
      { label: "Trust Profile", href: "/professional-tiers", description: "Showcase credentials and client ratings." },
      { label: "Professional Tiers", href: "/professional-tiers", description: "Verification and trust tiers explained." },
    ],
  },
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" as const },
  { label: "X", href: "https://x.com", icon: "x" as const },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" as const },
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" as const },
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" as const },
];

export const footerRow1Columns = [
  {
    title: "Marketplace",
    links: [
      { label: "Find Professionals", href: "/find-professionals" },
      { label: "Browse Services", href: "/marketplace/services" },
      { label: "Browse Categories", href: "/marketplace/categories" },
      { label: "How Zoikorum Works", href: "/how-it-works" },
      { label: "Key Features", href: "/key-features" },
      { label: "Post a Requirement", href: "/marketplace/post-requirement" },
    ],
  },
  {
    title: "Professionals",
    links: [
      { label: "Become a Professional", href: "/become-a-professional" },
      { label: "Professional Membership", href: "/professional-tiers" },
      { label: "Verification", href: "/professional-tiers" },
      { label: "Trust Profile", href: "/professional-tiers" },
      { label: "Availability & Services", href: "/professionals/availability" },
      { label: "Professional Tiers", href: "/professional-tiers" },
    ],
  },
  {
    title: "Enterprise",
    links: [
      { label: "Enterprise Access", href: "/enterprises" },
      { label: "Request a Demo", href: "/request-demo" },
      { label: "Procurement Teams", href: "/enterprise/procurement" },
      { label: "Legal & Compliance Teams", href: "/enterprise/compliance" },
      { label: "Finance Teams", href: "/enterprise/finance" },
      { label: "Pricing Plans", href: "/pricing-plans" },
    ],
  },
  {
    title: "Contracts & Controls",
    links: [
      { label: "Contracts", href: "/contracts-and-controls" },
      { label: "Statements of Work", href: "/statements-of-work" },
      { label: "Milestones", href: "/milestones" },
      { label: "Approvals", href: "/approvals" },
      { label: "Engagement Controls", href: "/engagement-controls" },
      { label: "Records & Exports", href: "/records-and-exports" },
    ],
  },
  {
    title: "Payment Protection",
    links: [
      { label: "How Payment Protection Works", href: "/escrow-protection" },
      { label: "Milestone Funding", href: "/milestones" },
      { label: "Releases", href: "/payments-payouts" },
      { label: "Refunds", href: "/refund-cancellation" },
      { label: "Fees & Billing", href: "/pricing-plans" },
      { label: "Payment Support", href: "/payment-protection/support" },
    ],
  },
  {
    title: "Trust & Safety",
    links: [
      { label: "Trust Framework", href: "/security-compliance" },
      { label: "Professional Verification", href: "/professional-tiers" },
      { label: "Reviews & Reputation", href: "/trust-and-safety/reputation" },
      { label: "Dispute Resolution", href: "/dispute-resolution" },
      { label: "Report a Concern", href: "/trust-and-safety/report" },
    ],
  },
  {
    title: "Security & Privacy",
    links: [
      { label: "Security Overview", href: "/security-compliance" },
      { label: "Data Protection", href: "/security/data-protection" },
      { label: "Privacy Center", href: "/privacy-center" },
      { label: "Responsible Disclosure", href: "/security/disclosure" },
      { label: "Service Status", href: "/status" },
    ],
  },
];

export const footerRow2Columns = [
  {
    title: "Solutions",
    links: [
      { label: "Legal", href: "/solutions/legal" },
      { label: "Finance & Accounting", href: "/solutions/finance" },
      { label: "Technology", href: "/solutions/technology" },
      { label: "Consulting", href: "/solutions/consulting" },
      { label: "Marketing & Creative", href: "/solutions/marketing" },
      { label: "Other Professional Services", href: "/solutions/other" },
      { label: "Startups & Growth", href: "/startups" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help Center", href: "/resources/help" },
      { label: "Documentation", href: "/resources/docs" },
      { label: "Guides", href: "/resources/guides" },
      { label: "Policy & Template Library", href: "/resources/templates" },
      { label: "FAQs", href: "/resources/faqs" },
      { label: "Marketplace Insights", href: "/resources/insights" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Developer Overview", href: "/developers" },
      { label: "API Documentation", href: "/developers/api" },
      { label: "Webhooks", href: "/developers/webhooks" },
      { label: "Integration Guides", href: "/developers/guides" },
      { label: "API Status", href: "/developers/status" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Zoikorum", href: "/about-us" },
      { label: "Why Zoikorum", href: "/why-zoikorum" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Corporate Structure", href: "/company/corporate-structure" },
      { label: "Careers", href: "/careers" },
      { label: "Press & Media", href: "/press" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Governance",
    links: [
      { label: "Governance Model", href: "/governance/model" },
      { label: "Policy Engine", href: "/policy-engine" },
      { label: "AI Transparency", href: "/governance/ai-transparency" },
      { label: "Ethics & Code of Conduct", href: "/governance/ethics" },
      { label: "Auditability", href: "/governance/auditability" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Legal & Regulatory Notices", href: "/legal-notices" },
      { label: "Professional Disclaimer", href: "/disclaimer" },
    ],
  },
  {
    title: "Global & Support",
    links: [
      { label: "Contact Sales", href: "/sales" },
      { label: "Customer Support", href: "/support/customer" },
      { label: "Professional Support", href: "/support/professional" },
      { label: "Enterprise Support", href: "/support/enterprise" },
      { label: "Headquarters", href: "/contact#us-hq" },
      { label: "European Headquarters", href: "/contact#eu-hq" },
    ],
  },
];

export const headquarters = [
  {
    label: "US Headquarters",
    lines: ["1401 21st Street, Suite R", "Sacramento, CA 95811, USA"],
    mapHref: "https://maps.google.com/?q=1401+21st+Street+Suite+R+Sacramento+CA+95811",
  },
  {
    label: "European Headquarters",
    lines: ["167–169 Great Portland Street, 5th Floor", "London W1W 5PF, United Kingdom"],
    mapHref: "https://maps.google.com/?q=167+Great+Portland+Street+London+W1W+5PF",
  },
];

export const bottomLegalLinks = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Legal & Regulatory Notices", href: "/legal-notices" },
  { label: "Dispute Resolution", href: "/dispute-resolution" },
  { label: "Security", href: "/security-compliance" },
];
