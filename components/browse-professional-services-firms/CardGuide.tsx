import { cardParts } from "./data";
import { heading, lead, wrap } from "@/components/directory";

export default function CardGuide() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className={wrap}>
        <h2 className={heading}>How to read a firm card</h2>
        <p className={`${lead} max-w-[680px] text-[#4A5560]`}>
          Each card is a readable summary, not a substitute for the firm profile. Details always appear in this order.
        </p>
        <ol className="mt-[47px] grid gap-7 sm:grid-cols-2 lg:grid-cols-5">
          {cardParts.map((part) => (
            <li key={part.title} className="border-t-2 border-[#0B6E69]/60 pt-6">
              <h3 className="text-[19px] font-bold leading-7">{part.title}</h3>
              <p className="mt-1.5 text-[15px] leading-6 text-[#4A5560]">{part.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
