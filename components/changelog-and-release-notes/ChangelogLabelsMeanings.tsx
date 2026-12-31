import React from "react";

const LABEL_GROUPS = [
  {
    title: "Impact",
    entries: [
      {
        term: "Action required",
        description:
          "You need to do something. The update says what, and by when if a date is confirmed.",
      },
      {
        term: "Review recommended",
        description: "Check whether the change touches your integration.",
      },
      {
        term: "No action expected",
        description: "Nothing to do, based on a reviewed assessment.",
      },
    ],
  },
  {
    title: "Change type",
    entries: [
      {
        term: "Added",
        description: "Something new.",
      },
      {
        term: "Changed",
        description: "Existing behavior is different.",
      },
      {
        term: "Fixed",
        description: "A fault has been corrected.",
      },
      {
        term: "Deprecated",
        description: "Still there, but planned for removal.",
      },
      {
        term: "Removed",
        description: "No longer available.",
      },
    ],
  },
  {
    title: "Availability",
    entries: [
      {
        term: "Released",
        description: "Confirmed as available.",
      },
      {
        term: "Rolling out",
        description: "Available to some, not everyone yet.",
      },
      {
        term: "Preview",
        description: "Open for early use, and may change.",
      },
      {
        term: "Planned",
        description: "Announced, but not released.",
      },
    ],
  },
];

export default function ChangelogLabelsMeanings() {
  return (
    <section className="w-full bg-[#DCEBE8] py-16 lg:py-[88px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
          What the labels mean
        </h2>

        <p className="mt-[14px] max-w-[820px] text-[18px] sm:text-[21px] font-normal leading-[32px] text-[#3B4953]">
          A breaking change is always named in words. You never have to guess
          from a color or a version number.
        </p>

        <div className="mt-[40px] grid grid-cols-1 lg:grid-cols-3 gap-[20px] items-start">
          {LABEL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="bg-white rounded-[22px] px-[30px] pt-[28px] pb-[16px]"
            >
              <h3 className="text-[24px] font-bold leading-[31px] tracking-[-0.24px] text-[#14202B]">
                {group.title}
              </h3>

              <dl className="mt-[12px]">
                {group.entries.map((entry) => (
                  <div
                    key={entry.term}
                    className="border-t-[0.8px] border-[#D9DDD8] py-[13px]"
                  >
                    <dt className="text-[17.5px] font-bold leading-[26px] text-[#14202B]">
                      {entry.term}
                    </dt>
                    <dd className="text-[16.5px] font-normal leading-[25px] text-[#4B5763]">
                      {entry.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
