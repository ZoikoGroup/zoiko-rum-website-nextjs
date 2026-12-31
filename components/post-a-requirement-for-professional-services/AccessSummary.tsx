import Image from "next/image";
import { heading, lead, wrap } from "@/components/directory";
import { accessRows } from "./data";

export default function AccessSummary() {
  return (
    <section className="py-16 lg:py-24">
      <div className={`${wrap} grid grid-cols-1 items-center gap-10 lg:grid-cols-[43.75%_minmax(0,1fr)] xl:gap-[72px]`}>
        <Image
          src="/images/post-a-requirement-for-professional-services/who-can-see-colleagues.webp"
          alt="Two colleagues examining a printed document"
          width={560}
          height={460}
          className="h-auto w-full max-w-[560px] rounded-[28px]"
        />
        <div>
          <h2 className={heading}>Who can see what</h2>
          <p className={`${lead} text-[#4A5560]`}>Access depends on role and workspace, and is checked each time.</p>
          <dl className="mt-[26px]">
            {accessRows.map(([role, access]) => (
              <div key={role} className="grid gap-x-4 border-t border-[#14202B]/15 py-[15px] text-base leading-6 sm:grid-cols-[214px_1fr]">
                <dt className="font-semibold">{role}</dt>
                <dd className="text-[#4A5560]">{access}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
