export type NavItem = { label: string; icon: string; href: string };
export type NavColumn = { title: string; icon: string; items: NavItem[] };
export type NavGroup = {
  label: string;
  href: string;
  columns: NavColumn[];
  promo: {
    title: string;
    primary: [string, string];
    secondary: [string, string];
  };
};

const col = (
  title: string,
  icon: string,
  rows: [string, string, string][],
): NavColumn => ({
  title,
  icon,
  items: rows.map(([label, icon, href]) => ({ label, icon, href })),
});

export const primaryNav: NavGroup[] = [
  {
    label: "Platform",
    href: "/how-it-works",
    columns: [
      col("Explore the Platform", "compass", [
        ["Platform Overview", "grid", "/how-it-works"],
        ["How Zoikorum Works", "flow", "/how-it-works"],
        ["Professional Marketplace", "store", "/find-professionals"],
        ["Engagement Lifecycle", "refresh", "/engagement-lifecycle"],
        ["Enterprise Workspace", "building", "/enterprises"],
      ]),
      col("Key Capabilities", "layers", [
        ["Professional Verification", "badge", "/verification"],
        ["Smart Discovery & Matching", "search", "/key-features"],
        ["Proposals & Quotations", "file", "/request-proposals"],
        ["Project & Milestone Management", "flag", "/milestones"],
        ["Messaging & Collaboration", "chat", "/messaging"],
        ["Records & Audit Exports", "download", "/records-and-exports"],
      ]),
      col("Enterprise Governance", "bank", [
        ["Policy Profiles", "sliders", "/policy-engine"],
        ["Role-Based Access & Permissions", "key", "/access-permissions"],
        ["Cross-Border Eligibility", "globe", "/cross-border"],
        ["Compliance & Reporting", "chart", "/security-compliance"],
        ["API & Integrations", "code", "/api-documentation"],
      ]),
    ],
    promo: {
      title: "One connected engagement platform.",
      primary: ["Explore the Platform", "/how-it-works"],
      secondary: ["See How It Works", "/how-it-works"],
    },
  },
  {
    label: "Contracts & Controls",
    href: "/contracts-and-controls",
    columns: [
      col("Contract Management", "file", [
        ["Contract Overview", "fileSearch", "/contracts-and-controls"],
        ["Agreement Templates", "template", "/agreement-templates"],
        ["Statements of Work", "clipboard", "/statements-of-work"],
        ["Digital Signatures", "pen", "/digital-signatures"],
        ["Amendments & Change Orders", "edit", "/change-orders"],
      ]),
      col("Engagement Controls", "sliders", [
        ["Milestones & Deliverables", "flag", "/milestones"],
        ["Acceptance Criteria", "checks", "/acceptance-criteria"],
        ["Approval Workflows", "flow", "/approvals"],
        ["Authority & Delegation", "userCheck", "/authority-delegation"],
        ["Contract Version History", "history", "/version-history"],
      ]),
      col("Governance & Records", "folderLock", [
        ["Enterprise Policy Controls", "building", "/policy-engine"],
        ["Compliance Documentation", "fileCheck", "/security-compliance"],
        ["Engagement Dossiers", "folder", "/engagement-dossiers"],
        ["Audit Logs & Exports", "download", "/records-and-exports"],
        ["Contract FAQs", "help", "/resources/faqs"],
      ]),
    ],
    promo: {
      title: "Scope, approval and contractual evidence.",
      primary: ["Explore Contracts & Controls", "/contracts-and-controls"],
      secondary: ["View Governance Model", "/engagement-controls"],
    },
  },
  {
    label: "Payment Protection",
    href: "/escrow-protection",
    columns: [
      col("Payment Lifecycle", "wallet", [
        ["Payment Protection Overview", "shield", "/payment-protection"],
        ["How Funding Works", "cash", "/how-payment-protection-works"],
        ["Milestone Funding", "flag", "/milestone-funding"],
        ["Release Conditions", "checks", "/releases"],
        ["Payment Status & Tracking", "activity", "/payment-status"],
      ]),
      col("Safeguards & Resolution", "shield", [
        ["Payment Holds", "pause", "/payment-holds"],
        ["Refunds & Cancellations", "undo", "/refunds"],
        ["Dispute Resolution", "scale", "/dispute-resolution"],
        ["Evidence & Reconciliation", "fileCheck", "/reconciliation"],
        ["Jurisdictional Availability", "globe", "/availability"],
      ]),
      col("Financial Information", "dollar", [
        ["Fees & Billing", "card", "/fees-and-billing"],
        ["Invoices & Receipts", "receipt", "/invoices"],
        ["Payout Information", "coins", "/payments-payouts"],
        ["Supported Currencies & Methods", "coins", "/currencies"],
        ["Payment Support", "headset", "/payment-support"],
      ]),
    ],
    promo: {
      title: "Supported funding, release and resolution workflows.",
      primary: [
        "Understand Payment Protection",
        "/how-payment-protection-works",
      ],
      secondary: ["Explore Fees & Billing", "/fees-and-billing"],
    },
  },
  {
    label: "Solutions",
    href: "/enterprises",
    columns: [
      col("By Customer", "users", [
        ["Enterprise Organizations", "building", "/enterprises"],
        ["Small & Midsize Businesses", "store", "/small-business"],
        ["Startups & Growth Companies", "rocket", "/startups"],
        ["Professional Services Firms", "briefcase", "/browse-professional-services-firms"],
        [
          "Procurement & Compliance Teams",
          "clipboardCheck",
          "/procurement-teams",
        ],
      ]),
      col("By Service", "layers", [
        ["Strategy & Consulting", "target", "/consulting"],
        ["Technology & AI", "chip", "/technology"],
        ["Finance & Accounting", "calculator", "/finance-accounting"],
        ["Legal & Compliance", "scale", "/legal-compliance"],
        ["Marketing & Growth", "megaphone", "/solutions/marketing"],
        ["Design & Creative", "palette", "/solutions/design"],
        ["People & HR", "users", "/solutions/people-hr"],
        ["Engineering & Architecture", "ruler", "/solutions/engineering"],
      ]),
      col("By Use Case", "flow", [
        ["Find Verified Expertise", "search", "/find-professionals"],
        [
          "Manage Professional Engagements",
          "briefcase",
          "/engagement-controls",
        ],
        ["Cross-Border Services", "globe", "/cross-border"],
        ["Contract & Policy Governance", "file", "/contracts-and-controls"],
        ["Milestone-Based Projects", "flag", "/milestones"],
        [
          "Procurement & Audit Readiness",
          "clipboardCheck",
          "/procurement-teams",
        ],
      ]),
    ],
    promo: {
      title: "Routes by buyer, service, and use case.",
      primary: ["Explore All Solutions", "/enterprises"],
      secondary: ["Request Enterprise Demo", "/request-demo"],
    },
  },
  {
    label: "Professionals",
    href: "/become-a-professional",
    columns: [
      col("Find Expertise", "users", [
        ["Browse Professionals", "userSearch", "/find-professionals"],
        ["Browse Professional Firms", "building", "/browse-professional-services-firms"],
        ["Browse Services", "grid", "/browse-services"],
        ["Search by Specialty", "search", "/find-professionals"],
        ["Compare Professionals", "columns", "/compare-professionals"],
        ["Post a Requirement", "edit", "/post-a-requirement"],
      ]),
      col("For Professionals", "briefcase", [
        ["Join as a Professional", "userPlus", "/become-a-professional"],
        ["Create Your Profile", "idCard", "/trust-profile"],
        ["Professional Verification", "badge", "/professional-verification"],
        ["Membership & Plans", "card", "/professional-membership"],
        ["Publish Your Services", "megaphone", "/availability-services"],
        ["Manage Availability", "calendar", "/availability-services"],
      ]),
      col("Build Your Business", "trend", [
        ["Proposals & Quotations", "file", "/request-proposals"],
        ["Contracts & Milestones", "flag", "/contracts-and-controls"],
        ["Professional Earnings & Payouts", "coins", "/payments-payouts"],
        ["Reviews & Reputation", "star", "/reviews-reputation"],
        ["Professional Help Center", "lifebuoy", "/resources/help"],
      ]),
    ],
    promo: {
      title: "Find expertise or join the marketplace.",
      primary: ["Browse Verified Professionals", "/find-professionals"],
      secondary: ["Join as a Professional", "/become-a-professional"],
    },
  },
];

export const topNav = [
  {
    label: "For Enterprises",
    links: [
      ["Enterprise Overview", "/enterprises"],
      ["Request Demo", "/request-demo"],
    ],
  },
  {
    label: "Pricing & Fees",
    links: [
      ["Pricing Plans", "/pricing-plans"],
      ["Fees & Billing", "/fees-and-billing"],
    ],
  },
  {
    label: "Resources",
    links: [
      ["Guides", "/resources/guides"],
      ["Documentation", "/resources/docs"],
      ["FAQs", "/resources/faqs"],
    ],
  },
  {
    label: "Trust & Security",
    links: [
      ["Trust Framework", "/trust-framework"],
      ["Security Overview", "/security-overview"],
    ],
  },
  {
    label: "Support",
    links: [
      ["Help Center", "/resources/help"],
      ["Contact", "/contact"],
    ],
  },
];
