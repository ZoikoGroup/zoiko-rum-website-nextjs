import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { heading, lead, wrap } from "./styles";

export interface RouteLink {
  need: string;
  label: string;
  href: string;
}

export default function RouteList({ title, intro, links }: { title: string; intro: string; links: RouteLink[] }) {
  return (
    <section className="py-16 lg:py-24">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_60.16%]`}>
        <div>
          <h2 className={`${heading} max-w-[380px]`}>{title}</h2>
          <p className={`${lead} max-w-[430px] text-[#4A5560]`}>{intro}</p>
        </div>
        <ul className="border-t border-[#14202B]/15">
          {links.map((item) => (
            <li key={item.label} className="border-b border-[#14202B]/15">
              <Link href={item.href} className="group grid min-h-[61.75px] grid-cols-[1fr_auto] items-center gap-x-4 py-3 sm:grid-cols-[49%_1fr_auto] sm:gap-x-0">
                <span className="col-start-1 text-base text-[#4A5560]">{item.need}</span>
                <span className="col-start-1 text-[17px] font-semibold group-hover:text-[#0B6E69] sm:col-start-2">{item.label}</span>
                <ArrowRight aria-hidden className="col-start-2 row-span-2 row-start-1 h-[18px] w-[18px] transition-transform group-hover:translate-x-1 sm:col-start-3 sm:row-span-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
