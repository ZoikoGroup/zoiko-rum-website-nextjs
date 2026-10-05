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
    href: "/platform",
    links: [
      { label: "Overview", href: "/platform", description: "Complete platform ecosystem for governed professional engagements." },
      { label: "Marketplace", href: "/marketplace", description: "Search, filter and find verified global professionals." },
      { label: "Verification & Trust", href: "/trust", description: "Multi-jurisdiction vetting, credentials and compliance." },
      { label: "How It Works", href: "/how-it-works", description: "Step-by-step engagement workflow from post to release." },
    ],
  },
  {
    label: "Contracts & Controls",
    href: "/contracts-and-controls",
    links: [
      { label: "Smart Contracts", href: "/contracts-and-controls/contracts", description: "Enforceable cross-border digital contracts." },
      { label: "Statements of Work", href: "/contracts-and-controls/sow", description: "Defined scope, deliverables and timelines." },
      { label: "Milestones & Approvals", href: "/contracts-and-controls/milestones", description: "Structured check-ins and sign-offs." },
      { label: "Engagement Controls", href: "/contracts-and-controls/engagement-controls", description: "Governance policies, audit trails and records." },
    ],
  },
  {
    label: "Payment Protection",
    href: "/payment-protection",
    links: [
      { label: "Protection Framework", href: "/payment-protection", description: "Escrow-grade security for clients and talent." },
      { label: "Milestone Funding", href: "/payment-protection/milestone-funding", description: "Funds locked and verified before work starts." },
      { label: "Releases & Refunds", href: "/payment-protection/releases", description: "Transparent release conditions and fair dispute support." },
      { label: "Fees & Billing", href: "/payment-protection/billing", description: "Predictable, clear fee tiers with zero surprises." },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    links: [
      { label: "Legal", href: "/solutions/legal", description: "Jurisdiction-specific legal counsel and advisory." },
      { label: "Finance & Accounting", href: "/solutions/finance", description: "Auditing, tax planning and CFO services." },
      { label: "Technology & Software", href: "/solutions/technology", description: "Engineering, architecture and cloud solutions." },
      { label: "Consulting & Strategy", href: "/solutions/consulting", description: "Executive guidance and corporate development." },
    ],
  },
  {
    label: "Professionals",
    href: "/professionals",
    links: [
      { label: "Become a Professional", href: "/professionals/join", description: "Apply to join the elite verified talent network." },
      { label: "Professional Membership", href: "/professionals/membership", description: "Tiers, benefits and global marketplace access." },
      { label: "Verification Process", href: "/professionals/verification", description: "Identity, credential and reputation vetting." },
      { label: "Trust Profile", href: "/professionals/trust-profile", description: "Showcase credentials and client ratings." },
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
      { label: "Find Professionals", href: "/marketplace/find-professionals" },
      { label: "Browse Services", href: "/marketplace/services" },
      { label: "Browse Categories", href: "/marketplace/categories" },
      { label: "How Zoikorum Works", href: "/marketplace/how-it-works" },
      { label: "Post a Requirement", href: "/marketplace/post-requirement" },
    ],
  },
  {
    title: "Professionals",
    links: [
      { label: "Become a Professional", href: "/professionals/become" },
      { label: "Professional Membership", href: "/professionals/membership" },
      { label: "Verification", href: "/professionals/verification" },
      { label: "Trust Profile", href: "/professionals/trust-profile" },
      { label: "Availability & Services", href: "/professionals/availability" },
    ],
  },
  {
    title: "Enterprise",
    links: [
      { label: "Enterprise Access", href: "/enterprise" },
      { label: "Request a Demo", href: "/enterprise/demo" },
      { label: "Procurement Teams", href: "/enterprise/procurement" },
      { label: "Legal & Compliance Teams", href: "/enterprise/compliance" },
      { label: "Finance Teams", href: "/enterprise/finance" },
    ],
  },
  {
    title: "Contracts & Controls",
    links: [
      { label: "Contracts", href: "/contracts-and-controls/contracts" },
      { label: "Statements of Work", href: "/contracts-and-controls/sow" },
      { label: "Milestones", href: "/contracts-and-controls/milestones" },
      { label: "Approvals", href: "/contracts-and-controls/approvals" },
      { label: "Engagement Controls", href: "/contracts-and-controls/controls" },
      { label: "Records & Exports", href: "/contracts-and-controls/records" },
    ],
  },
  {
    title: "Payment Protection",
    links: [
      { label: "How Payment Protection Works", href: "/payment-protection/how-it-works" },
      { label: "Milestone Funding", href: "/payment-protection/milestone-funding" },
      { label: "Releases", href: "/payment-protection/releases" },
      { label: "Refunds", href: "/payment-protection/refunds" },
      { label: "Fees & Billing", href: "/payment-protection/billing" },
      { label: "Payment Support", href: "/payment-protection/support" },
    ],
  },
  {
    title: "Trust & Safety",
    links: [
      { label: "Trust Framework", href: "/trust-and-safety/framework" },
      { label: "Professional Verification", href: "/trust-and-safety/verification" },
      { label: "Reviews & Reputation", href: "/trust-and-safety/reputation" },
      { label: "Dispute Resolution", href: "/trust-and-safety/disputes" },
      { label: "Report a Concern", href: "/trust-and-safety/report" },
    ],
  },
  {
    title: "Security & Privacy",
    links: [
      { label: "Security Overview", href: "/security/overview" },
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
      { label: "Policy Engine", href: "/governance/policy-engine" },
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
  { label: "Security", href: "/security" },
];
