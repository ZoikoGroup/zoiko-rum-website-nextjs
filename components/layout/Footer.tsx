import Link from "next/link";
import Image from "next/image";
import type { ReactElement, SVGProps } from "react";
import { ArrowUpRight, Globe, MapPin } from "lucide-react";
import { Container, Logo } from "@/components/shared";
import {
  footerRow1Columns,
  footerRow2Columns,
  headquarters,
  bottomLegalLinks,
  socialLinks,
  footerCtas,
} from "@/lib/navigation";

type IconProps = SVGProps<SVGSVGElement>;

function LinkedInIcon(props: IconProps): ReactElement {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function XIcon(props: IconProps): ReactElement {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z" />
    </svg>
  );
}

function YouTubeIcon(props: IconProps): ReactElement {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.5 6.2a3.02 3.02 0 00-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 00.5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 002.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 002.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.8zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
    </svg>
  );
}

function InstagramIcon(props: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

const SOCIAL_ICONS = {
  linkedin: LinkedInIcon,
  x: XIcon,
  youtube: YouTubeIcon,
  instagram: InstagramIcon,
} as const;

interface FooterColumn {
  title: string;
  links: readonly { label: string; href: string }[];
}

function LinkColumns({ columns }: { columns: readonly FooterColumn[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
      {columns.map((col) => (
        <div key={col.title} className="flex flex-col">
          <h3 className="font-mono text-xs font-bold uppercase leading-5 tracking-[0.18em] text-white">
            {col.title}
          </h3>
          <ul className="mt-5 flex flex-col gap-3.5">
            {col.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm leading-snug text-neutral-300 transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0F151B] text-white">
      <Container className="pb-10 pt-16 sm:pt-20">
        {/* Brand + CTAs */}
        <div className="flex flex-col gap-10 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <Logo size="lg" />
            <h2 className="mt-3 text-2xl font-normal leading-snug text-white sm:text-3xl">
              The global marketplace for governed professional services.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {footerCtas.map((cta) => (
              <Link
                key={cta.label}
                href={cta.href}
                className={
                  cta.primary
                    ? "inline-flex items-center justify-center rounded-lg bg-[#0E7C86] px-6 py-4 text-base font-medium text-white transition-colors hover:bg-[#119AA6]"
                    : "inline-flex items-center justify-center rounded-lg border border-white/15 bg-transparent px-6 py-4 text-base font-medium text-white transition-colors hover:bg-white/5"
                }
              >
                {cta.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Link rows */}
        <div className="border-b border-white/10">
          <LinkColumns columns={footerRow1Columns} />
        </div>
        <div className="border-b border-white/10">
          <LinkColumns columns={footerRow2Columns} />
        </div>

        {/* Global presence */}
        <div className="border-b border-white/10 py-14">
          <h3 className="text-2xl font-semibold uppercase tracking-[0.2em] text-white sm:text-3xl">
            Global presence
          </h3>
          <p className="mt-4 text-base text-neutral-300">
            Strategic locations. A global team. Local expertise.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {headquarters.map((hq) => (
              <div
                key={hq.label}
                className="group relative flex min-h-[290px] overflow-hidden rounded-3xl border border-white/10 bg-[#111A22]"
              >
                {/* Image starts from the center, blended on the left */}
                <div
                  className="pointer-events-none absolute inset-y-0 left-1/2 right-0"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 30%, #000 70%)",
                    maskImage:
                      "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 30%, #000 70%)",
                  }}
                  aria-hidden="true"
                >
                  <Image
                    src={hq.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="object-cover object-center opacity-60"
                  />
                </div>

                <div className="relative flex w-full flex-col justify-between gap-6 p-7">
                  <div className="flex items-start gap-5">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#133A3C]">
                      <MapPin
                        className="h-6 w-6 text-[#34D1BF]"
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <h4 className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-neutral-300">
                        {hq.label}
                      </h4>
                      <address className="mt-4 text-lg not-italic leading-relaxed text-white">
                        {hq.lines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    </div>
                  </div>

                  <a
                    href={hq.mapHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 pl-[76px] text-base font-medium text-white transition-colors hover:text-[#34D1BF]"
                  >
                    <span>View on map</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal bar + socials */}
        <div className="flex flex-col gap-6 border-b border-white/10 py-8 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap items-center gap-y-2 text-sm text-neutral-200">
            {bottomLegalLinks.map((item, index) => (
              <li key={item.label} className="flex items-center">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="mx-4 h-3.5 w-px bg-white/25"
                  />
                )}
                <Link
                  href={item.href}
                  className="transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-6">
            {socialLinks.map((social) => {
              const Icon = SOCIAL_ICONS[social.icon];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="text-white transition-colors hover:text-[#34D1BF]"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              );
            })}
            <span aria-hidden="true" className="h-6 w-px bg-white/20" />
            <a
              href="#"
              aria-label="Language and region"
              className="text-white transition-colors hover:text-[#34D1BF]"
            >
              <Globe className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 max-w-5xl space-y-4 text-sm leading-relaxed text-neutral-400">
          <p>
            © {currentYear} Zoiko Tech Inc. All rights reserved. Zoikorum® is a
            governed professional engagement and marketplace infrastructure
            platform operated by Zoiko Tech Inc., a subsidiary of Zoiko Group
            Inc.
          </p>
          <p>
            Zoikorum provides verification, contracting, governance, and
            engagement infrastructure only. Professional services are delivered
            by independent, verified third parties under platform-enforced
            contractual and compliance frameworks. Zoikorum does not provide
            legal, accounting, advisory, or other regulated professional
            services.
          </p>
        </div>
      </Container>
    </footer>
  );
}
