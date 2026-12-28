"use client";

import { primaryNav } from "@/lib/navigation";
import MegaMenu from "./MegaMenu";

export function NavDropdown({ label }: { label: string }) {
  const group = primaryNav.find((item) => item.label === label);
  return group ? <MegaMenu group={group} /> : null;
}

export default NavDropdown;
