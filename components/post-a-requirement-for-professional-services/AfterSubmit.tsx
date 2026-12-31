import { heading, lead, wrap } from "@/components/directory";
import { statuses } from "./data";

export default function AfterSubmit() {
  return (
    <section className="bg-[#102029] py-16 text-[#F5F5F2] lg:py-24">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px] xl:gap-[72px]`}>
        <div>
          <h2 className={heading}>What happens after you submit</h2>
          <p className={`${lead} max-w-[780px] text-[#AEBCBD]`}>You’ll see the confirmed status, never an assumed one. Not every requirement goes through every status.</p>
          <dl className="mt-10 grid gap-x-10 gap-y-[26px] sm:grid-cols-2">
            {statuses.map((status) => (
              <div key={status.title} className="border-t border-white/20 pt-[18px]">
                <dt className="text-[19px] font-bold leading-7">{status.title}</dt>
                <dd className="mt-[3px] text-[15.5px] leading-6 text-[#AEBCBD]">{status.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-[28px] bg-white p-[30px] text-[#14202B]">
          <span className="inline-block rounded-full border border-dashed border-[#14202B]/25 px-2.5 py-0.5 text-[13px] text-[#4A5560]">Example receipt</span>
          <h3 className="mt-3 text-[26px] font-bold leading-9 tracking-tight">Requirement received</h3>
          <dl className="mt-3 border-b border-[#14202B]/10 text-base leading-6">
            {[["Reference", "Shown once confirmed"], ["Status", "Received"]].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[102px_1fr] gap-4 border-t border-[#14202B]/10 py-[10.5px]">
                <dt className="text-[#4A5560]">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-base leading-6">This is not an award, contract or payment.</p>
        </div>
      </div>
    </section>
  );
}
