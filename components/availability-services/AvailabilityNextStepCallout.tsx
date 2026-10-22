import Image from "next/image";
import Link from "next/link";

const ACTIONS = [
  {
    tag: "OFFERINGS",
    label: "Manage services →",
    href: "/services",
  },
  {
    tag: "TIMING",
    label: "Update availability →",
    href: "/availability",
  },
  {
    tag: "BUYER VIEW",
    label: "Preview public profile →",
    href: "/preview",
  },
] as const;

export default function AvailabilityNextStepCallout() {
  return (
    <section className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        {/* Main Banner Container */}
        <div className="relative overflow-hidden rounded-[32px] bg-gray-900 border border-black/5 shadow-lg">
          <div className="relative min-h-[440px] sm:min-h-[500px] lg:min-h-[540px]">
            {/* Background Image */}
            <Image
              src="/images/avail/17.png"
              alt="Team collaborating around desk"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              priority
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent" />

            {/* Bottom-Anchored Content Container */}
            <div className="relative z-10 flex min-h-[440px] sm:min-h-[500px] lg:min-h-[540px] flex-col justify-end p-6 sm:p-12 lg:p-14">
              {/* Kicker Header */}
              <div className="flex items-center gap-2 mb-3">
                <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                <span className="font-mono text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase">
                  NEXT STEP
                </span>
              </div>

              {/* Headline */}
              <h2 className="max-w-2xl text-3xl sm:text-4xl lg:text-[50px] font-semibold leading-[1.1] tracking-tight text-white mb-8">
                Keep your marketplace <br />
                presence <span className="text-[#9ED6CF]">accurate.</span>
              </h2>

              {/* Action Links Grid */}
              <div className="grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
                {ACTIONS.map((action) => (
                  <Link
                    key={action.tag}
                    href={action.href}
                    className="group flex flex-col justify-between gap-1 rounded-2xl border border-white/15 bg-[#0F151B99] p-4 backdrop-blur-md transition-all duration-200 hover:bg-black/80"
                  >
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-gray-400">
                      {action.tag}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#9ED6CF] transition-colors">
                      {action.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Jurisdiction & Commercial Note Card */}
        <div className="rounded-2xl border border-black/10 bg-white p-5 sm:p-6 shadow-2xs">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#6B7280]">
            JURISDICTION & COMMERCIAL NOTE
          </p>
          <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#374151]">
            Where and how you work does not by itself establish eligibility to
            provide every service in every jurisdiction. Applicable
            verification, eligibility, buyer-policy and market requirements
            still apply. Where supported, your public profile may show an
            approved rate, starting price or contact-for-quote state; final
            scope, price and terms are established through the applicable
            engagement workflow.
          </p>
        </div>
      </div>
    </section>
  );
}
