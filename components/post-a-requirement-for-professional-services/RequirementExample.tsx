import { heading, lead, wrap } from "@/components/directory";
import { exampleRows } from "./data";

export default function RequirementExample() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_60.16%]`}>
        <div className="lg:pt-11">
          <h2 className={`${heading} max-w-[360px]`}>See what a clear requirement <br className="hidden sm:block" />looks like</h2>
          <p className={`${lead} max-w-[430px] text-[#4A5560]`}>It names the work, the deliverable and the limits, without identifying anyone.</p>
        </div>
        <div className="rounded-[28px] border border-[#14202B]/10 bg-[#F5F5F2] p-5 sm:px-8 sm:pb-[30px] sm:pt-[31px]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
            <h3 className="text-2xl font-bold leading-7 tracking-tight">Internal process review</h3>
            <span className="rounded-full border border-dashed border-[#14202B]/25 px-2.5 py-0.5 text-[13px] text-[#4A5560]">Synthetic example</span>
          </div>
          <dl>
            {exampleRows.map(([label, value]) => (
              <div key={label} className="grid gap-x-4 border-t border-[#14202B]/10 py-[10.5px] text-base leading-6 sm:grid-cols-[172px_1fr]">
                <dt className="text-[#4A5560]">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
