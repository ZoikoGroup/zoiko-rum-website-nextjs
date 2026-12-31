import Link from "next/link";
import { checkRows, statuses } from "./data";
import { heading, lead, wrap } from "@/components/directory";

export default function CheckCoverage() {
  return (
    <section className="bg-[#0F1F27] py-16 text-[#F5F5F2] lg:py-24">
      <div className={wrap}>
        <h2 className={heading}>What a check covers,<br />and what it doesn’t</h2>
        <p className={`${lead} max-w-[680px] text-[#AEBCBD]`}>
          A firm is not a proxy for the identity or qualifications of its individual professionals. Each fact
          below is checked on its own.
        </p>

        <div tabIndex={0} role="region" aria-label="What each check covers" className="mt-[43px] overflow-x-auto rounded-3xl bg-white text-[#14202B]">
          <table className="w-full min-w-[720px] text-left text-base">
            <thead className="bg-[#DCEBE8] text-[15px] text-[#0A5A52]">
              <tr className="h-[61px]">
                <th scope="col" className="w-[15%] pl-[26px] pr-4 font-semibold">Subject</th>
                <th scope="col" className="w-[43.6%] pr-4 font-semibold">What it tells you</th>
                <th scope="col" className="pr-4 font-semibold">What it doesn’t</th>
              </tr>
            </thead>
            <tbody>
              {checkRows.map((row) => (
                <tr key={row.subject} className="h-[61px] border-t border-[#14202B]/10">
                  <th scope="row" className="pl-[26px] pr-4 font-bold">{row.subject}</th>
                  <td className="pr-4">{row.tells}</td>
                  <td className="pr-4">{row.doesnt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-[52px] text-2xl font-bold tracking-tight">Statuses you may see</h3>
        <dl className="mt-6 grid gap-x-9 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {statuses.map((status) => (
            <div key={status.title}>
              <dt className="text-[17px] font-semibold">{status.title}</dt>
              <dd className="mt-0.5 text-[15px] leading-[23px] text-[#AEBCBD]">{status.text}</dd>
            </div>
          ))}
        </dl>
        <Link href="/professional-verification" className="mt-9 inline-flex h-12 items-center rounded-full bg-[#5FD6AE] px-6 text-[17px] font-semibold text-[#0F1D26] transition-colors hover:bg-[#8AE5C6]">
          Professional Verification
        </Link>
      </div>
    </section>
  );
}
