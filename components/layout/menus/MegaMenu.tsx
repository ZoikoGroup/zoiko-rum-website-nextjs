import Link from "next/link";
import type { NavGroup } from "@/lib/navigation";
import { Icon } from "./icons";

export default function MegaMenu({ group }: { group: NavGroup }) {
  const { columns, promo } = group;
  return (
    <div className="grid max-h-[calc(100vh-10rem)] w-[min(1040px,calc(100vw-2rem))] grid-cols-[1fr_1fr_1fr_222px] overflow-y-auto rounded-2xl bg-white p-2.5 text-[#0F1D2B] shadow-2xl">
      {columns.map((column) => (
        <div
          key={column.title}
          className="border-r border-gray-100 px-3 py-1 last-of-type:border-r-0"
        >
          <div className="mb-2 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D9F7EA] text-[#0F6B63]">
              <Icon name={column.icon} className="h-[18px] w-[18px]" />
            </span>
            <h3 className="text-sm font-bold">{column.title}</h3>
          </div>
          <ul>
            {column.items.map((item) => (
              <li
                key={item.label}
                className="border-b border-gray-100 last:border-0"
              >
                <Link
                  href={item.href}
                  className="group flex items-center gap-2.5 rounded-md px-1 py-2 text-[13px] font-medium hover:bg-emerald-50"
                >
                  <Icon name={item.icon} className="h-4 w-4 text-[#0F6B63]" />
                  <span className="flex-1">{item.label}</span>
                  <Icon
                    name="chevronRight"
                    className="h-3.5 w-3.5 text-gray-400 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="flex flex-col rounded-xl bg-gradient-to-br from-[#123A4C] to-[#167A73] p-3.5 text-white">
        <Icon name="brand" className="h-8 w-8 text-[#A7F0CB]" />
        <p className="mt-3 text-[17px] font-bold leading-snug">{promo.title}</p>
        <div className="mt-auto flex flex-col gap-2 pt-6 text-center text-xs font-semibold">
          <Link
            href={promo.primary[1]}
            className="rounded-full bg-[#A7F0CB] px-2 py-2.5 text-[#0F1D2B] hover:bg-white"
          >
            {promo.primary[0]}
          </Link>
          <Link
            href={promo.secondary[1]}
            className="rounded-full border border-white/40 px-2 py-2.5 hover:bg-white/10"
          >
            {promo.secondary[0]}
          </Link>
        </div>
      </div>
    </div>
  );
}
