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
      { label: "Verification & Trust", href: "/verification", description: "Multi-jurisdiction vetting, credentials and compliance." },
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
      { label: "Legal", href: "/legal-compliance", description: "Jurisdiction-specific legal counsel and advisory." },
      { label: "Finance & Accounting", href: "/finance-accounting", description: "Auditing, tax planning and CFO services." },
      { label: "Technology & Software", href: "/technology", description: "Engineering, architecture and cloud solutions." },
      { label: "Consulting & Strategy", href: "/consulting", description: "Executive guidance and corporate development." },
      { label: "Startups & Growth", href: "/startups", description: "Governed engagements for fast-moving companies." },
    ],
  },
  {
    label: "Professionals",
    href: "/become-a-professional",
    links: [
      { label: "Become a Professional", href: "/become-a-professional", description: "Apply to join the elite verified talent network." },
      { label: "Professional Membership", href: "/professional-membership", description: "Tiers, benefits and global marketplace access." },
      { label: "Verification Process", href: "/verification", description: "Identity, credential and reputation vetting." },
      { label: "Trust Profile", href: "/trust-profile", description: "Showcase credentials and client ratings." },
      { label: "Professional Tiers", href: "/professional-tiers", description: "Verification and trust tiers explained." },
    ],
  },
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { label: "X", href: "https://x.com", icon: "x" },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
] as const;

export const footerCtas = [
  { label: "Find Professionals", href: "/find-professionals", primary: true },
  { label: "Join as a Professional", href: "/become-a-professional", primary: false },
  { label: "Enterprise Access", href: "/enterprises", primary: false },
] as const;

export const footerRow1Columns = [
  {
    title: "Marketplace",
    links: [
      { label: "Browse Professionals", href: "/find-professionals" },
      { label: "Browse Firms", href: "/browse-firms" },
      { label: "Browse Services", href: "/browse-services" },
      { label: "Post a Requirement", href: "/post-a-requirement" },
      { label: "Saved Searches", href: "/saved-searches" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Legal", href: "/legal-compliance" },
      { label: "Finance & Accounting", href: "/finance-accounting" },
      { label: "Technology", href: "/technology" },
      { label: "Consulting", href: "/consulting" },
      { label: "Marketing & Creative", href: "/solutions/marketing" },
      { label: "Other Professional Services", href: "/solutions/other" },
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
    title: "For Buyers",
    links: [
      { label: "Find Expertise", href: "/find-professionals" },
      { label: "Compare Professionals", href: "/compare-professionals" },
      { label: "Request Proposals", href: "/request-proposals" },
      { label: "Payment Protection", href: "/how-payment-protection-works" },
      { label: "Buyer Guides", href: "/resources/guides" },
    ],
  },
  {
    title: "Professionals",
    links: [
      { label: "Become a Professional", href: "/become-a-professional" },
      { label: "Professional Membership", href: "/professional-membership" },
      { label: "Verification", href: "/verification" },
      { label: "Trust Profile", href: "/trust-profile" },
      { label: "Availability & Services", href: "/availability-services" },
    ],
  },
  {
    title: "Enterprise",
    links: [
      { label: "Enterprise Procurement", href: "/procurement-teams" },
      { label: "Policy Controls", href: "/policy-engine" },
      { label: "Approvals & Authority", href: "/approvals" },
      { label: "SSO & Integrations", href: "/sso-integrations" },
      { label: "Reporting & Exports", href: "/records-and-exports" },
      { label: "Request Demo", href: "/request-demo" },
    ],
  },
  {
    title: "Payment Protection",
    links: [
      { label: "How Payment Protection Works", href: "/how-payment-protection-works" },
      { label: "Milestone Funding", href: "/milestone-funding" },
      { label: "Releases", href: "/releases" },
      { label: "Refunds", href: "/refunds" },
      { label: "Fees & Billing", href: "/fees-and-billing" },
      { label: "Payment Support", href: "/payment-support" },
    ],
  },
] as const;

export const footerRow2Columns = [
  {
    title: "Security & Privacy",
    links: [
      { label: "Security Overview", href: "/security-overview" },
      { label: "Data Protection", href: "/data-protection" },
      { label: "Privacy Center", href: "/privacy-center" },
      { label: "Responsible Disclosure", href: "/responsible-disclosure" },
      { label: "Service Status", href: "/service-status" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "API Documentation", href: "/api-documentation" },
      { label: "Webhooks", href: "/api-documentation" },
      { label: "Integrations", href: "/developers/guides" },
      { label: "Developer Status", href: "/service-status" },
      { label: "Changelog", href: "/developers/changelog" },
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
    title: "Company",
    links: [
      { label: "About ZoikoRum", href: "/about-us" },
      { label: "Leadership", href: "/leadership" },
      { label: "Careers", href: "/careers" },
      { label: "Press & Media", href: "/press" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "/resources/help" },
      { label: "Payment Support", href: "/payment-support" },
      { label: "System Status", href: "/service-status" },
      { label: "Report an Issue", href: "/report-a-concern" },
      { label: "Contact Sales", href: "/request-demo" },
    ],
  },
  {
    title: "Trust & Safety",
    links: [
      { label: "Trust Framework", href: "/trust-framework" },
      { label: "Professional Verification", href: "/professional-verification" },
      { label: "Reviews & Reputation", href: "/reviews-reputation" },
      { label: "Dispute Resolution", href: "/disputes" },
      { label: "Report a Concern", href: "/report-a-concern" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy Notice", href: "/privacy" },
      { label: "Legal", href: "/legal-notices" },
      { label: "Cookie Notice", href: "/cookies" },
      { label: "Dispute Terms", href: "/dispute-resolution" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
] as const;

export const headquarters = [
  {
    label: "U.S. Headquarters",
    lines: [
      "1401 21st Street, Suite R",
      "Sacramento, CA 95811",
      "United States",
    ],
    mapHref:
      "https://maps.google.com/?q=1401+21st+Street+Suite+R+Sacramento+CA+95811",
    image: "/images/footer/1.png",
  },
  {
    label: "European Headquarters",
    lines: [
      "167–169 Great Portland Street, 5th Floor",
      "London W1W 5PF",
      "United Kingdom",
    ],
    mapHref:
      "https://maps.google.com/?q=167+Great+Portland+Street+London+W1W+5PF",
    image: "/images/footer/2.png",
  },
  {
    label: "India Office",
    lines: [
      "No. 17, 2nd Floor, 7th Main Road",
      "Hoysala Nagar, Indiranagar",
      "Bengaluru, Karnataka 560038",
      "India",
    ],
    mapHref:
      "https://maps.google.com/?q=Indiranagar+Bengaluru+Karnataka+560038",
    image: "/images/footer/3.png",
  },
] as const;

export const bottomLegalLinks = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Legal & Regulatory Notices", href: "/legal-notices" },
  { label: "Dispute Resolution", href: "/dispute-resolution" },
  { label: "Security", href: "/security-compliance" },
] as const;