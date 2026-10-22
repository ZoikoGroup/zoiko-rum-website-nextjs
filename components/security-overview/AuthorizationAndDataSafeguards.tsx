import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

interface RolePermissionRow {
  role: string;
  mayView: string;
  mayAct: string;
  mustNotSilentlyGain: string;
}

const ROLE_PERMISSIONS: RolePermissionRow[] = [
  {
    role: "Public visitor",
    mayView:
      "Public security claims, scope, currentness, public evidence links",
    mayAct: "Navigate specialist pages / enterprise route",
    mustNotSilentlyGain: "Restricted evidence",
  },
  {
    role: "Buyer / professional",
    mayView: "Own permitted account and engagement security context",
    mayAct: "Source-approved account/security actions",
    mustNotSilentlyGain: "Admin or security-review rights",
  },
  {
    role: "Enterprise admin",
    mayView: "Organization-scoped security/config where supported",
    mayAct: "Source-approved admin actions",
    mustNotSilentlyGain: "Unrelated organization data or evidence",
  },
  {
    role: "Security / platform admin",
    mayView: "Restricted operational security scope",
    mayAct: "Approved actions with traceability",
    mustNotSilentlyGain: "Commercial, payment or dispute authority",
  },
  {
    role: "Auditor / reviewer",
    mayView: "Permissioned read-only evidence",
    mayAct: "Review/export where authorized",
    mustNotSilentlyGain: "Mutation",
  },
  {
    role: "Support",
    mayView: "Safe diagnostic context",
    mayAct: "Approved support actions",
    mustNotSilentlyGain: "Secrets, security-ops notes, privilege override",
  },
] as const;

export default function AuthorizationAndDataSafeguards() {
  return (
    <section
      id="authorization"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Top Section: Authorization & Separation of Duties Table */}
        <div>
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
                <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                  AUTHORIZATION & SEPARATION OF DUTIES
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[50px] font-semibold tracking-tight text-[#111827] leading-[1.1]">
                No role{" "}
                <span className="text-[#0E5A44]">silently gains more.</span>
              </h2>
            </div>

            <span className="bg-[#111827] text-white text-xs font-semibold px-4 py-2 rounded-xl self-start sm:self-auto font-mono shadow-xs">
              Enterprise Access
            </span>
          </div>

          {/* Table Container (#FCFBF9) */}
          <div className="bg-[#FFFFFF] rounded-3xl overflow-hidden border border-black/10 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                {/* Table Header Bar (#F6F4EF) */}
                <thead>
                  <tr className="bg-[#F6F4EF] border-b border-black/10 text-[10px] font-bold tracking-widest text-[#6B7280] uppercase font-mono">
                    <th className="py-4 px-6 w-1/5">ROLE</th>
                    <th className="py-4 px-6 w-1/4">MAY VIEW</th>
                    <th className="py-4 px-6 w-1/4">MAY ACT</th>
                    <th className="py-4 px-6 w-1/4">MUST NOT SILENTLY GAIN</th>
                  </tr>
                </thead>

                {/* Table Rows */}
                <tbody className="divide-y divide-black/5 text-xs text-[#374151]">
                  {ROLE_PERMISSIONS.map((row, index) => (
                    <tr
                      key={index}
                      className="hover:bg-black/[0.01] transition-colors"
                    >
                      <td className="py-4 px-6 font-bold text-[#111827]">
                        {row.role}
                      </td>
                      <td className="py-4 px-6 text-[#4B5563] leading-relaxed">
                        {row.mayView}
                      </td>
                      <td className="py-4 px-6 text-[#4B5563] leading-relaxed">
                        {row.mayAct}
                      </td>
                      <td className="py-4 px-6 font-semibold text-[#855B14] leading-relaxed">
                        {row.mustNotSilentlyGain}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Bottom Section: Data Safeguards Hero Card with Background Image */}
        <div className="relative w-full rounded-[32px] overflow-hidden min-h-[460px] sm:min-h-[500px] lg:min-h-[520px] flex flex-col justify-end p-6 sm:p-10 lg:p-14 shadow-lg border border-black/5 bg-gray-900">
          {/* Background Image */}
          <Image
            src="/images/sec/3.png"
            alt="Person taking notes at desk near window"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />

          {/* Content Layout Grid */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end w-full">
            {/* Left Content Column */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                <span className="text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase font-mono">
                  DATA SAFEGUARDS
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-white leading-[1.1] mb-4 max-w-lg">
                Protect the data <br />
                <span className="text-[#9ED6CF]">
                  — and keep the privacy rules distinct.
                </span>
              </h2>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal mb-8 max-w-md">
                Security safeguards can limit access, exposure and misuse of
                sensitive information. Data Protection and Privacy Center
                provide the authoritative detail on data handling, privacy
                notices and applicable rights.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/data-protection"
                  className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#111827] text-xs font-bold px-5 py-3 rounded-xl transition-colors shadow-xs"
                >
                  See Data Protection
                </Link>

                <Link
                  href="/privacy-center"
                  className="inline-flex items-center justify-center bg-black/40 hover:bg-black/60 backdrop-blur-md text-white border border-white/20 text-xs font-bold px-5 py-3 rounded-xl transition-colors"
                >
                  Privacy Center
                </Link>
              </div>
            </div>

            {/* Right Bullet Cards Column */}
            <div className="lg:col-span-6 flex flex-col gap-3">
              <div className="bg-[#0F151B80] backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-start gap-3">
                <Check className="w-4 h-4 text-[#9ED6CF] shrink-0 mt-0.5" />
                <span className="text-xs text-white font-medium leading-relaxed">
                  Data minimization and role-aware access are design principles.
                </span>
              </div>

              <div className="bg-[#0F151B80] backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-start gap-3">
                <Check className="w-4 h-4 text-[#9ED6CF] shrink-0 mt-0.5" />
                <span className="text-xs text-white font-medium leading-relaxed">
                  Operational records stay separate from public marketplace
                  information.
                </span>
              </div>

              <div className="bg-[#0F151B80] backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-start gap-3">
                <Check className="w-4 h-4 text-[#9ED6CF] shrink-0 mt-0.5" />
                <span className="text-xs text-white font-medium leading-relaxed">
                  Encryption, retention and residency claims appear only where a
                  current source confirms them.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
