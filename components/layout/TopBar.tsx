import Link from "next/link";
import { topNav } from "@/lib/navigation";
import { Container } from "@/components/shared";
import { Icon } from "./menus/icons";

export default function TopBar({ onMouseEnter }: { onMouseEnter: () => void }) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      className="hidden border-b border-white/5 bg-[#0F1D2B] text-xs font-medium text-gray-200 xl:block"
    >
      <Container className="flex h-9 items-center justify-between">
        <ul className="flex items-center gap-6">
          {topNav.map((menu) => (
            <li key={menu.label} className="group relative">
              <button
                type="button"
                className="flex h-9 items-center gap-1.5 hover:text-white"
              >
                {menu.label}
                <Icon name="chevronDown" className="h-3 w-3" />
              </button>
              <div className="invisible absolute left-0 top-full z-[60] min-w-48 rounded-lg bg-white p-1.5 text-[#0F1D2B] shadow-xl group-focus-within:visible group-hover:visible">
                {menu.links.map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={(e) => e.currentTarget.blur()}
                    className="block rounded-md px-3 py-2 hover:bg-emerald-50"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="flex items-center gap-1.5 hover:text-white"
        >
          <Icon name="globe" className="h-3.5 w-3.5 text-[#A7F0CB]" />
          EN · US · USD
          <Icon name="chevronDown" className="h-3 w-3" />
        </button>
      </Container>
    </div>
  );
}
