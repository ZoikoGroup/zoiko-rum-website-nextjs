import React from "react";

const ROLE_PERMISSIONS = [
  {
    role: "Viewer",
    may: "See the report summaries they’re authorized for",
    shouldnt: "See anything beyond those",
  },
  {
    role: "Analyst",
    may: "Filter, and export allowed fields if given that right",
    shouldnt: "Assume that viewing includes exporting",
  },
  {
    role: "Manager",
    may: "See their approved part of the organization",
    shouldnt: "See other units by default",
  },
  {
    role: "Auditor",
    may: "Read evidence for a stated purpose, with access logged",
    shouldnt: "Change records",
  },
  {
    role: "Administrator",
    may: "Manage access within their own organization",
    shouldnt: "Bypass legal restrictions",
  },
  {
    role: "Guest",
    may: "Read public pages like this one",
    shouldnt: "See any reporting data",
  },
];

export default function ReportingRolesTable() {
  return (
    <section id="roles-and-limits" className="w-full pt-16 pb-16 lg:pt-[96px] lg:pb-[88px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
          Who should see what
        </h2>

        <p className="mt-[14px] max-w-[760px] text-[18px] sm:text-[21px] font-normal leading-[32px] text-[#4B5763]">
          Give each person the least access their job needs. An export should
          never include more than they can see on screen.
        </p>

        <div className="mt-[40px] w-full overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="w-[220px] pb-[14px] pr-[36px] text-[16px] font-semibold leading-[27px] text-[#4B5763] align-top"
                >
                  Role
                </th>
                <th
                  scope="col"
                  className="pb-[14px] pr-[36px] text-[16px] font-semibold leading-[27px] text-[#4B5763] align-top"
                >
                  May
                </th>
                <th
                  scope="col"
                  className="pb-[14px] pr-[36px] text-[16px] font-semibold leading-[27px] text-[#4B5763] align-top"
                >
                  Shouldn’t
                </th>
              </tr>
            </thead>
            <tbody>
              {ROLE_PERMISSIONS.map((row) => (
                <tr key={row.role} className="border-t-[0.8px] border-[#C6CCC7]">
                  <th
                    scope="row"
                    className="py-[22px] pr-[36px] text-[21px] font-bold leading-[28px] text-[#14202B] align-top"
                  >
                    {row.role}
                  </th>
                  <td className="py-[22px] pr-[36px] text-[17.5px] font-normal leading-[27px] text-[#2F3E4A] align-top">
                    {row.may}
                  </td>
                  <td className="py-[22px] pr-[36px] text-[17.5px] font-normal leading-[27px] text-[#2F3E4A] align-top">
                    {row.shouldnt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Highlight Cards */}
        <div className="mt-[32px] grid grid-cols-1 md:grid-cols-2 gap-[20px]">
          <div className="bg-[#DCEBE8] rounded-[18px] px-[28px] py-[24px]">
            <p className="text-[19px] font-bold leading-[27px] text-[#14202B]">
              Leave out what you don’t need.
            </p>
            <p className="mt-[2px] text-[17px] font-normal leading-[27px] text-[#2F3E4A]">
              Hide sensitive fields by default, and include them only with a
              good reason.
            </p>
          </div>

          <div className="bg-[#DCEBE8] rounded-[18px] px-[28px] py-[24px]">
            <p className="text-[19px] font-bold leading-[27px] text-[#14202B]">
              Watch for small groups.
            </p>
            <p className="mt-[2px] text-[17px] font-normal leading-[27px] text-[#2F3E4A]">
              A total covering only a few people can still identify someone.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
