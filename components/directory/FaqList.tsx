import { ChevronDown } from "lucide-react";
import { heading, wrap } from "./styles";

export default function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className={`${wrap} grid gap-8 lg:grid-cols-[minmax(0,1fr)_60.16%]`}>
        <h2 className={heading}>Common questions</h2>
        <div>
          {faqs.map((item, i) => (
            <details key={item.q} open={i === 0} className="group border-b border-[#14202B]/15">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold hover:text-[#0B6E69] [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown aria-hidden className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="max-w-[720px] pb-6 text-[17px] leading-[26px] text-[#4A5560]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
