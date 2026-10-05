import Link from "next/link";
import { Container, Logo } from "@/components/shared";
import {
  footerRow1Columns,
  footerRow2Columns,
  headquarters,
  bottomLegalLinks,
} from "@/lib/navigation";
import { SocialPillGrid } from "./shared";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#080E17] text-white">
      <Container className="py-16 sm:py-20">
        {/* Top Section: Brand & Tagline + Social Pill Buttons */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between border-b border-white/10 pb-14">
          <div className="max-w-md">
            <Logo size="lg" />
            <h2 className="mt-5 text-2xl font-semibold leading-snug text-white sm:text-3xl">
              Professional services, governed from discovery to completion.
            </h2>
          </div>

          <div className="w-full lg:w-auto">
            <SocialPillGrid />
          </div>
        </div>

        {/* Link Columns Row 1 (7 columns) */}
        <div className="grid grid-cols-2 gap-8 border-b border-white/10 py-12 sm:grid-cols-4 lg:grid-cols-7">
          {footerRow1Columns.map((col) => (
            <div key={col.title} className="flex flex-col">
              <h3 className="text-sm font-bold text-white leading-5">
                {col.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-300 transition-colors duration-200 hover:text-emerald-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Link Columns Row 2 (7 columns) */}
        <div className="grid grid-cols-2 gap-8 border-b border-white/10 py-12 sm:grid-cols-4 lg:grid-cols-7">
          {footerRow2Columns.map((col) => (
            <div key={col.title} className="flex flex-col">
              <h3 className="text-sm font-bold text-white leading-5">
                {col.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-300 transition-colors duration-200 hover:text-emerald-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Global Presence Section */}
        <div className="border-b border-white/10 py-12">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Global presence
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 max-w-4xl">
            {headquarters.map((hq) => (
              <div
                key={hq.label}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-emerald-400/40 hover:bg-white/[0.04]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{hq.label}</h4>
                    <address className="mt-1.5 text-sm not-italic text-neutral-300 leading-relaxed">
                      {hq.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>

                <div className="mt-5 pl-15">
                  <a
                    href={hq.mapHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-400 transition-colors hover:text-emerald-300"
                  >
                    <span>View on map</span>
                    <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Links Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-8 border-b border-white/10">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-gray-200">
            {bottomLegalLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="transition-colors duration-200 hover:text-emerald-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Privacy Choices Toggle */}
          <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-gray-200">
            <span>Your Privacy Choices</span>
            <span
              aria-hidden
              className="relative inline-flex h-4 w-7 shrink-0 cursor-pointer rounded-full bg-emerald-400 p-0.5 transition-colors"
            >
              <span className="h-3 w-3 rounded-full bg-[#080E17] shadow-sm ml-auto" />
            </span>
          </div>
        </div>

        {/* Copyright and Regulated Services Disclaimer */}
        <div className="mt-8 space-y-4 text-xs text-gray-400 leading-relaxed">
          <p className="text-gray-300">
            © {currentYear} Zoikorum. All rights reserved. Zoikorum™ is operated by Zoiko Tech Inc., a Zoiko Group company.
          </p>
          <p className="max-w-5xl">
            Professionals and service providers on Zoikorum are independent third parties. Zoikorum provides
            marketplace, verification, contracting, governance, payment-protection and engagement infrastructure;
            it does not itself provide legal, accounting, tax, investment, medical or other regulated professional
            advice or services. Availability of features, payment arrangements and protections may vary by
            jurisdiction and engagement.
          </p>
        </div>
      </Container>
    </footer>
  );
}
