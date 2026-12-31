import { Red_Hat_Display } from "next/font/google";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building,
  Building2,
  ChevronDown,
  CircleCheck,
  CodeXml,
  FileText,
  Globe,
  Headphones,
  Layers,
  MapPin,
  Scale,
  Search,
  ShieldCheck,
  ShieldEllipsis,
  ShoppingCart,
  Target,
  UserPlus,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const font = Red_Hat_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// [label, href]. A link without a route falls back to "#".
type FooterLink = readonly [label: string, href?: string];
type Column = { title: string; icon: LucideIcon; links: readonly FooterLink[] };

const rows: readonly (readonly Column[])[] = [
  [
    {
      title: "Marketplace",
      icon: Layers,
      links: [
        ["Browse Professionals", "/find-professionals"],
        ["Browse Firms", "/browse-professional-services-firms"],
        ["Browse Services", "/browse-services"],
        ["Post a Requirement", "/post-a-requirement"],
        ["Saved Searches","/saved-searches"],
        ["Platform Overview", "/platform-overview"],
      ],
    },
    {
      title: "Solutions",
      icon: Target,
      links: [
        ["Legal", "/legal-compliance"],
        ["Finance & Accounting", "/finance-accounting"],
        ["Technology & AI", "/technology"],
        ["Strategy & Consulting", "/consulting"],
        ["Marketing & Creative", "/solutions/marketing"],
        ["Other Professional Services", "/browse-services"],
      ],
    },
    {
      title: "Contracts & Controls",
      icon: FileText,
      links: [
        ["Contracts", "/contracts-and-controls"],
        ["Statements of Work", "/statements-of-work"],
        ["Milestones & Deliverables", "/milestones"],
        ["Approvals & Authority", "/approvals"],
        ["Engagement Controls", "/engagement-controls"],
        ["Records & Exports", "/records-and-exports"],
      ],
    },
    {
      title: "For Buyers",
      icon: ShoppingCart,
      links: [
        ["Find Expertise", "/find-expertise"],
        ["Compare Professionals", "/compare-professionals"],
        ["Request Proposals", "/request-proposals"],
        ["Payment Protection", "/payment-protection"],
        ["Buyer Guides", "/buyer-guides"],
      ],
    },
    {
      title: "Professionals",
      icon: UsersRound,
      links: [
        ["Become a Professional", "/become-a-professional"],
        ["Professional Membership", "/professional-membership"],
        ["Verification", "/professional-verification"],
        ["Trust Profile", "/trust-profile"],
        ["Availability & Services", "/availability-services"],
        ["Earnings & Payouts", "/payments-payouts"],
      ],
    },
    {
      title: "Enterprise",
      icon: Building2,
      links: [
        ["Enterprise Procurement", "/enterprise-procurement"],
        ["Policy Controls", "/policy-controls"],
        ["Approvals & Authority", "/enterprise-approvals-and-authority"],
        ["SSO & Integrations", "/api-documentation"],
        ["Reporting & Exports", "/records-and-exports"],
        ["Request Demo", "/request-demo"],
      ],
    },
    {
      title: "Payment Protection",
      icon: ShieldCheck,
      links: [
        ["How Payment Protection Works", "/how-payment-protection-works"],
        ["Milestone Funding", "/milestone-funding"],
        ["Payment Releases", "/releases"],
        ["Refunds", "/refunds"],
        ["Fees & Billing", "/fees-and-billing"],
        ["Payment Support", "/payment-support"],
      ],
    },
  ],
  [
    {
      title: "Security & Privacy",
      icon: ShieldEllipsis,
      links: [
        ["Security Overview", "/security-overview"],
        ["Data Protection", "/data-protection"],
        ["Privacy Center", "/privacy-center"],
        ["Responsible Disclosure", "/responsible-disclosure"],
        ["Service Status", "/service-status"],
      ],
    },
    {
      title: "Developers",
      icon: CodeXml,
      links: [
        ["API Documentation", "/api-documentation"],
        ["Webhooks", "/webhooks"],
        ["Integrations", "/api-documentation"],
        ["Developer Status", "/service-status"],
        ["Changelog"],
      ],
    },
    {
      title: "Resources",
      icon: BookOpen,
      links: [
        ["Help Center", "/resources/help"],
        ["Documentation", "/resources/docs"],
        ["Guides & Tutorials", "/resources/guides"],
        ["Policy & Template Library", "/agreement-templates"],
        ["FAQs", "/resources/faqs"],
        ["Marketplace Insights"],
      ],
    },
    {
      title: "Company",
      icon: Building,
      links: [
        ["About Zoikorum", "/about-us"],
        ["Leadership"],
        ["Careers", "/careers"],
        ["Press & Media", "/press-media"],
        ["Contact", "/contact"],
      ],
    },
    {
      title: "Support",
      icon: Headphones,
      links: [
        ["Help Center", "/resources/help"],
        ["Payment Support", "/payment-support"],
        ["System Status", "/service-status"],
        ["Report an Issue", "/report-a-concern"],
        ["Contact Sales", "/contact"],
        ["Accessibility Support"],
      ],
    },
    {
      title: "Trust & Safety",
      icon: CircleCheck,
      links: [
        ["Trust Framework", "/trust-framework"],
        ["Professional Verification", "/professional-verification"],
        ["Reviews & Reputation", "/reviews-reputation"],
        ["Dispute Resolution", "/dispute-resolution"],
        ["Report a Concern", "/report-a-concern"],
      ],
    },
    {
      title: "Legal",
      icon: Scale,
      links: [
        ["Terms of Service", "/terms-of-service"],
        ["Privacy Notice"],
        ["Legal & Regulatory Notices"],
        ["Cookie Notice", "/cookie-policy"],
        ["Dispute Terms"],
        ["Accessibility"],
      ],
    },
  ],
];

const offices = [
  {
    title: "US Headquarters",
    image: "/images/footer/4.png",
    lines: [
      "1401 21st Street, Suite R",
      "Sacramento, CA 95811",
      "United States",
    ],
  },
  {
    title: "European Headquarters",
    image: "/images/footer/5.png",
    lines: [
      "167–169 Great Portland Street",
      "5th Floor",
      "London W1W 5PF",
      "United Kingdom",
    ],
  },
  {
    title: "Pan-Asian Headquarters",
    image: "/images/footer/6.png",
    lines: [
      "No. 17, 2nd Floor, 7th Main Road",
      "Hoysala Nagar, Indiranagar",
      "Bengaluru, Karnataka 560038",
      "India",
    ],
  },
  {
    title: "Pan-African Headquarters",
    image: "/images/footer/7.png",
    lines: [
      "5th Floor, Atrium on 5th",
      "5th Street (Corner of Maude Street)",
      "Sandton, Johannesburg 2196",
      "South Africa",
    ],
  },
] as const;

const legal: readonly FooterLink[] = [
  ["Terms of Service", "/terms-of-service"],
  ["Privacy Policy"],
  ["Cookie Policy", "/cookie-policy"],
  ["Privacy Choices", "/privacy-center"],
  ["Accessibility"],
  ["Legal & Regulatory Notices"],
  ["Dispute Resolution", "/dispute-resolution"],
  ["Security", "/security-overview"],
];

const socials = [
  { label: "LinkedIn", icon: FaLinkedin },
  { label: "X", icon: FaXTwitter },
  { label: "Facebook", icon: FaFacebook },
  { label: "Instagram", icon: FaInstagram },
  { label: "YouTube", icon: FaYoutube },
  { label: "TikTok", icon: FaTiktok },
] as const;

const selects = [
  {
    label: "Language",
    options: ["English (US)"],
    width: "w-[146px]",
    globe: true,
  },
  { label: "Currency", options: ["USD ($)"], width: "w-[96px]", globe: false },
] as const;

const wrap = "mx-auto w-full max-w-[1506px] px-5 md:px-10";
const outline =
  "flex h-12 items-center justify-center gap-3 rounded-full border border-white/40 text-sm font-semibold text-white transition hover:bg-white/10";

export default function Footer() {
  return (
    <footer
      className={`${font.className} overflow-hidden bg-[#101d2d] text-white antialiased`}
    >
      {/* Header */}
      <div className="relative bg-[#0d2030]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1506 148"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient
              id="glow"
              x1="380"
              x2="850"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#1d5a5e" stopOpacity="0" />
              <stop offset="1" stopColor="#1d5a5e" />
            </linearGradient>
            <linearGradient
              id="wave"
              x1="1000"
              x2="1506"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#1b4a57" />
              <stop offset="1" stopColor="#3fbcae" />
            </linearGradient>
          </defs>
          <path d="M380 0H758C830 60 860 146 1040 146H380Z" fill="url(#glow)" />
          <path
            d="M1506 62C1380 135 1250 146 1000 148H1506Z"
            fill="url(#wave)"
          />
          <g fill="none" stroke="#4fb8ae" strokeOpacity=".75">
            <path d="M758 0C830 60 860 146 1040 146C1240 146 1420 100 1506 34" />
            <path d="M0 137C200 150 500 146 1506 147.5" />
          </g>
        </svg>

        <div
          className={`${wrap} relative flex min-h-[148px] flex-wrap items-center justify-between gap-6 py-6`}
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-0">
            <Link href="/" aria-label="Zoikorum home" className="shrink-0">
              <img
                src="/images/Group%2038.png"
                alt="Zoikorum"
                className="h-auto w-[270px] object-contain"
              />
            </Link>
            <span className="ml-[38px] mr-[31px] hidden h-[66px] w-px bg-white/25 md:block" />
            <div>
              <p className="text-[23px] font-semibold leading-[26px]">
                The global marketplace for
                <br />
                governed professional services
              </p>
              <p className="mt-[10px] text-sm leading-[18px] text-[#9fb0ba]">
                Find expertise. Govern engagements. Build confidence.
              </p>
            </div>
          </div>

          <nav
            aria-label="Primary actions"
            className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap md:w-auto"
          >
            <a
              href="/find-professionals"
              className="flex h-12 items-center justify-center gap-3 rounded-full bg-[#a4efc9] text-sm font-semibold text-[#0b2030] transition hover:brightness-105 sm:w-[228px]"
            >
              <Search size={18} />
              Find Professionals
              <ArrowRight size={17} className="ml-1" />
            </a>
            <a
              href="/become-a-professional"
              className={`${outline} sm:w-[222px]`}
            >
              <UserPlus size={19} className="text-[#55c7ba]" />
              Join as a Professional
            </a>
            <a href="/enterprises" className={`${outline} sm:w-[198px]`}>
              <Building2 size={19} className="text-[#55c7ba]" />
              Enterprise Access
            </a>
          </nav>
        </div>
      </div>

      {/* Link columns */}
      <div className={`${wrap} pt-12`}>
        {rows.map((row, r) => (
          <nav
            key={r}
            aria-label={r === 0 ? "Platform" : "Company and support"}
            className={`grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4 xl:grid-cols-[186fr_210fr_224fr_184fr_202fr_192fr_224fr] xl:gap-0 ${
              r === 1 ? "mt-[30px] border-t border-white/10 pt-8" : ""
            }`}
          >
            {row.map(({ title, icon: Icon, links }, i) => (
              <div
                key={title}
                className={`min-w-0 ${i > 0 ? "xl:border-l xl:border-white/10 xl:pl-[21px]" : ""}`}
              >
                <h3 className="flex items-center gap-[11px] text-[15px] font-semibold leading-6 min-[1440px]:text-base">
                  <Icon
                    size={22}
                    strokeWidth={1.7}
                    className="shrink-0 text-[#55c7ba]"
                  />
                  {title}
                </h3>
                <ul className="mt-3">
                  {links.map(([label, href = "#"]) => (
                    <li
                      key={label}
                      className="text-[13px] leading-7 min-[1440px]:text-sm min-[1440px]:leading-7"
                    >
                      <a
                        href={href}
                        className="text-[#b4c0c9] transition-colors hover:text-[#a4efc9]"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        ))}
      </div>

      {/* Global presence and bottom */}
      <div className="relative mt-9 bg-gradient-to-b from-[#0d2130] to-[#0a1927]">
        <svg
          aria-hidden="true"
          viewBox="0 0 546 172"
          className="pointer-events-none absolute bottom-0 right-0 w-[546px] max-w-full"
        >
          <defs>
            <linearGradient id="bottomWave" x1="0" x2="1">
              <stop stopColor="#1c5359" stopOpacity="0" />
              <stop offset="1" stopColor="#37ab9f" />
            </linearGradient>
          </defs>
          <path
            d="M0 172C200 150 260 120 340 80S480 10 546 2V172Z"
            fill="url(#bottomWave)"
            opacity=".55"
          />
          <path
            d="M150 172C300 140 420 80 546 63V172Z"
            fill="url(#bottomWave)"
            opacity=".65"
          />
          <g fill="none" stroke="#5ed0c0" strokeOpacity=".55">
            <path d="M280 172C370 115 440 82 546 63" />
            <path d="M40 165C220 115 390 115 546 172" />
          </g>
        </svg>

        <div className={`${wrap} relative border-t border-white/10`}>
          <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2 pt-[35px]">
            <h2 className="flex items-center gap-[15px] text-[32px] font-semibold leading-10">
              <Globe size={36} strokeWidth={1.5} className="text-[#55c7ba]" />
              Global Presence
            </h2>
            <p className="text-sm text-[#9fb0ba]">
              Strategic locations. A global team. Local expertise.
            </p>
          </div>

          <div className="mt-[23px] grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {offices.map((office) => (
              <article
                key={office.title}
                className="relative flex min-h-[240px] flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#0e2334] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
              >
                <img
                  src={office.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover object-right"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0d2233] via-[#0d2233]/80 to-transparent" />
                <div className="relative flex flex-1 flex-col">
                  <h3 className="flex items-center gap-2 text-base font-semibold leading-6">
                    <MapPin size={21} className="shrink-0 text-[#8fe8cf]" />
                    {office.title}
                  </h3>
                  <address className="mt-[10px] text-[13px] not-italic leading-[21px] text-[#d5dde3]">
                    {office.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <a
                    href="#"
                    aria-label={`View ${office.title} on map`}
                    className="mt-auto flex h-11 w-[140px] items-center justify-center gap-2 rounded-full border border-white/40 bg-[#0d2233]/70 text-[13px] font-semibold transition hover:bg-white/10"
                  >
                    View on Map
                    <ArrowUpRight size={16} className="text-[#55c7ba]" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-11 flex flex-wrap items-center justify-between gap-5 border-y border-white/10 py-[17px]">
            <nav
              aria-label="Legal"
              className="flex min-h-9 flex-wrap items-center gap-y-2 border-l-4 border-[#8fe8b9] pl-3"
            >
              {legal.map(([label, href = "#"], i) => (
                <span key={label} className="flex items-center">
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="mx-2 h-4 w-px bg-white/25"
                    />
                  )}
                  <a
                    href={href}
                    className="text-[13px] underline underline-offset-2 transition-colors hover:text-[#a4efc9]"
                  >
                    {label}
                  </a>
                </span>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex gap-2">
                {selects.map((s) => (
                  <label
                    key={s.label}
                    className={`relative flex h-10 items-center rounded-full border border-white/35 ${s.width}`}
                  >
                    <span className="sr-only">{s.label}</span>
                    {s.globe && (
                      <Globe
                        size={18}
                        className="pointer-events-none absolute left-3 text-[#55c7ba]"
                      />
                    )}
                    <select
                      className={`h-full w-full cursor-pointer appearance-none rounded-full bg-transparent pr-7 text-[13px] ${s.globe ? "pl-10" : "pl-3"}`}
                    >
                      {s.options.map((o) => (
                        <option key={o} className="bg-[#0d2030]">
                          {o}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={15}
                      className="pointer-events-none absolute right-3"
                    />
                  </label>
                ))}
              </div>
              <ul className="flex gap-[5px]">
                {socials.map(({ label, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href="#"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition hover:bg-white/15"
                    >
                      <Icon size={19} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-[25px] text-[13px] leading-5 lg:flex-row lg:items-center lg:gap-0">
            <p className="font-bold">
              © 2026 Zoiko Tech Inc. All rights reserved.
            </p>
            <span
              aria-hidden="true"
              className="mx-5 hidden h-5 w-px bg-white/25 lg:block"
            />
            <p className="text-[#c3ced5]">
              Zoikorum® is a professional engagement and marketplace
              infrastructure platform operated by Zoiko Tech Inc., a subsidiary
              of Zoiko Group Inc.
            </p>
          </div>

          <div className="grid gap-6 pb-8 pt-5 md:grid-cols-2 xl:grid-cols-[559px_1fr] xl:gap-0">
            <div>
              <h4 className="text-[13px] font-bold leading-5">
                Professional services disclaimer
              </h4>
              <p className="mt-1 text-[12.5px] leading-5 text-[#98a9b4]">
                Zoikorum provides verification, contracting, governance, and
                engagement infrastructure <br className="hidden xl:block" />
                only. Professional services are delivered by independent
                third-party professionals and firms,{" "}
                <br className="hidden xl:block" />
                subject to applicable verification, contractual, and compliance
                requirements. Zoikorum does <br className="hidden xl:block" />
                not itself provide legal, accounting, advisory, or other
                regulated professional services.
              </p>
            </div>
            <div>
              <h4 className="text-[13px] font-bold leading-5">
                Payment and verification limitations
              </h4>
              <p className="mt-1 text-[12.5px] leading-5 text-[#98a9b4]">
                Payment protection, escrow arrangements, verification outcomes,
                and professional eligibility <br className="hidden xl:block" />
                depend on program terms, designated service providers,
                jurisdictional requirements and{" "}
                <br className="hidden xl:block" />
                engagement-specific policies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
