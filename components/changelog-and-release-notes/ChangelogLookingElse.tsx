import React from "react";
import Image from "next/image";
import Link from "next/link";

const OTHER_RESOURCES = [
  {
    title: "API Documentation",
    description: "How to use the API, with its versions and contracts.",
    href: "/api-documentation",
  },
  {
    title: "Webhooks",
    description: "Events, delivery and how to receive them.",
    href: "/webhooks",
  },
  {
    title: "Integrations",
    description: "Verified integration options and how to set them up.",
    href: "/integration-guides",
  },
  {
    title: "Developer Status",
    description: "Current availability and incidents.",
    href: "/service-status",
  },
];

export default function ChangelogLookingElse() {
  return (
    <section className="w-full py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-12 lg:gap-[80px] items-start">
          {/* Left Column */}
          <div>
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
              Looking for something else?
            </h2>
            <p className="mt-[14px] text-[18px] sm:text-[21px] font-normal leading-[32px] text-[#4B5763]">
              The changelog covers changes. These pages cover the rest.
            </p>
          </div>

          {/* Right Column: Link Rows */}
          <ul className="w-full">
            {OTHER_RESOURCES.map((item, idx) => (
              <li
                key={item.title}
                className={`border-t-[0.8px] border-[#C6CCC7] ${
                  idx === OTHER_RESOURCES.length - 1
                    ? "border-b-[0.8px]"
                    : ""
                }`}
              >
                <Link
                  href={item.href}
                  className="group grid grid-cols-[1fr_auto] gap-x-[28px] gap-y-[2px] py-[20px] items-center"
                >
                  <div>
                    <p className="text-[19px] font-bold leading-[27px] text-[#14202B] group-hover:text-[#085651] transition-colors">
                      {item.title}
                    </p>
                    <p className="text-[16.5px] font-normal leading-[25px] text-[#4B5763]">
                      {item.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-[9px] min-h-[44px] px-[18px] rounded-[22px] bg-white border-[0.8px] border-[#C6CCC7] text-[15.5px] font-semibold leading-[23.25px] text-[#14202B] transition-colors group-hover:border-[#085651] group-hover:text-[#085651]">
                    <span>View</span>
                    <Image
                      src="/images/changelog-and-release-notes/icon-arrow-feed.svg"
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
