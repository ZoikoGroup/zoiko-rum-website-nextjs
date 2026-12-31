import React from "react";
import Image from "next/image";
import Link from "next/link";

const CONTACT_ROUTES = [
  {
    situation: "You’re evaluating for an organization",
    description: "Ask about enterprise needs and due diligence.",
    ctaLabel: "Enterprise Access",
    href: "/enterprises",
  },
  {
    situation: "You need a professional",
    description: "Look for independent professionals and firms.",
    ctaLabel: "Find Professionals",
    href: "/find-professionals",
  },
  {
    situation: "You want to offer your services",
    description: "See how professionals join the marketplace.",
    ctaLabel: "Become a Professional",
    href: "/become-a-professional",
  },
  {
    situation: "You need help with an account or engagement",
    description:
      "Support can help. Leaders’ profiles aren’t a support channel.",
    ctaLabel: "Customer Support",
    href: "/contact",
  },
  {
    situation: "You’re from the media",
    description: "Use the approved press contact.",
    ctaLabel: "Press & Media",
    href: "/press-media",
  },
];

export default function LeadershipContactRoutes() {
  return (
    <section className="w-full py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-12 lg:gap-[80px] items-start">
          {/* Left Column */}
          <div>
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
              Find the right contact
            </h2>
            <p className="mt-[14px] text-[18px] sm:text-[21px] font-normal leading-[32px] text-[#4B5763]">
              For enterprise inquiries, use Enterprise Access. For marketplace
              or account assistance, use the appropriate support channel.
            </p>
          </div>

          {/* Right Column: Contact Route Rows */}
          <ul className="w-full">
            {CONTACT_ROUTES.map((route, idx) => (
              <li
                key={route.situation}
                className={`border-t-[0.8px] border-[#C6CCC7] ${
                  idx === CONTACT_ROUTES.length - 1
                    ? "border-b-[0.8px]"
                    : ""
                }`}
              >
                <Link
                  href={route.href}
                  className="group grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4 sm:gap-[28px] py-[20px] items-center"
                >
                  <div>
                    <p className="text-[19px] font-bold leading-[27px] text-[#14202B] group-hover:text-[#085651] transition-colors">
                      {route.situation}
                    </p>
                    <p className="text-[16.5px] font-normal leading-[25px] text-[#4B5763]">
                      {route.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center justify-center sm:justify-start gap-[9px] min-h-[44px] px-[18px] rounded-[22px] bg-white border-[0.8px] border-[#C6CCC7] text-[15.5px] font-semibold leading-[23.25px] text-[#14202B] whitespace-nowrap transition-colors group-hover:border-[#085651] group-hover:text-[#085651]">
                    <span>{route.ctaLabel}</span>
                    <Image
                      src="/images/leadership-and-company-information/icon-arrow-contact.svg"
                      alt=""
                      width={14}
                      height={14}
                      className="w-[14px] h-[14px] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
