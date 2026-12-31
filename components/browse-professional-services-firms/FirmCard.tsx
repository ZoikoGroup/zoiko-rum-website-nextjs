"use client";

import { useState } from "react";
import FirmArtwork from "./FirmArtwork";
import { checkColors, type Firm } from "./data";

export default function FirmCard({ firm }: { firm: Firm }) {
  const [open, setOpen] = useState(false);
  const panelId = `firm-${firm.id}-details`;

  return (
    <li className="rounded-[20px] border border-[#14202B]/10 bg-white p-5">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
        <FirmArtwork variant={firm.art} />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <h3 className="text-[21px] font-bold leading-7 tracking-tight">{firm.name}</h3>
            <span className="rounded-full border border-dashed border-[#14202B]/25 px-2.5 py-0.5 text-[13px] text-[#4A5560]">
              Synthetic example
            </span>
          </div>
          <span className="mt-2 inline-block rounded-lg border border-[#14202B]/10 bg-[#F5F5F2] px-2.5 py-0.5 text-sm">
            {firm.category}
          </span>
          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-[1fr_1fr_204px]">
            <div>
              <dt className="text-[13px] text-[#4A5560]">Office location</dt>
              <dd className="text-[15px] font-semibold">{firm.office}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-[#4A5560]">Delivery mode</dt>
              <dd className="text-[15px] font-semibold">{firm.delivery.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-[#4A5560]">Firm check</dt>
              <dd className="flex items-baseline gap-2 text-[15px] font-semibold">
                <span aria-hidden className={`h-2 w-2 shrink-0 -translate-y-px rounded-full ${checkColors[firm.check]}`} />
                {firm.check}
              </dd>
            </div>
          </dl>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${open ? "Hide" : "View"} ${firm.name}`}
          onClick={() => setOpen((v) => !v)}
          className="h-11 shrink-0 cursor-pointer rounded-full bg-[#14202B] px-[18px] text-[15px] font-semibold text-white transition-colors hover:bg-[#0B6E69]"
        >
          {open ? "Hide firm" : "View firm"}
        </button>
      </div>

      <p id={panelId} hidden={!open} className="mt-5 border-t border-[#14202B]/10 pt-4 text-[15px] leading-6 text-[#4A5560]">
        {firm.name} is a synthetic example, so it has no public profile. For a real firm, this opens the
        profile that holds the authoritative detail.
      </p>
    </li>
  );
}
