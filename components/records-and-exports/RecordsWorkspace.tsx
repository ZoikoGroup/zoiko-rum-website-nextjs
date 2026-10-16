import type { ReactNode } from "react";

const MONO = "font-[family-name:var(--font-geist-mono)]";

type Tone = "ok" | "warn" | "bad" | "neutral";

const PILL: Record<Tone, string> = {
  ok: "border-[#b9d7d2] bg-[#e1eeeb] text-[#0a6660]",
  warn: "border-[#e7d5b3] bg-[#f4ead7] text-[#8a5a12]",
  bad: "border-[#ebc9c2] bg-[#f8e9e6] text-[#9a2f22]",
  neutral: "border-[#e2ddd3] text-[#565d67]",
};

type Row = {
  h: number;
  name: string[];
  sub: string;
  source: string[];
  object: string[];
  currentness: [string, Tone];
  export: [string, Tone];
  action: [string[], "teal" | "muted"];
  tint?: boolean;
};

const ROWS: Row[] = [
  {
    h: 86.28,
    name: ["Executed", "agreement"],
    sub: "Agreement",
    source: ["Contracts"],
    object: ["SOW v4"],
    currentness: ["Current", "ok"],
    export: ["Eligible", "ok"],
    action: [["Remove"], "teal"],
    tint: true,
  },
  {
    h: 86.29,
    name: ["Budget approval", "decision"],
    sub: "Decision",
    source: ["Approval", "Workflows"],
    object: ["Decision request", "· v4"],
    currentness: ["Current", "ok"],
    export: ["Eligible", "ok"],
    action: [["Remove"], "teal"],
    tint: true,
  },
  {
    h: 86.29,
    name: ["Milestone 2", "acceptance"],
    sub: "Delivery",
    source: ["Milestones"],
    object: ["Submission v2"],
    currentness: ["Current", "ok"],
    export: ["Eligible", "ok"],
    action: [["Add to", "package"], "teal"],
  },
  {
    h: 78,
    name: ["Statement of work"],
    sub: "Agreement",
    source: ["Contracts"],
    object: ["SOW v3"],
    currentness: ["Superseded", "warn"],
    export: ["View-only", "neutral"],
    action: [["View-only"], "muted"],
  },
  {
    h: 86.29,
    name: ["Release-state", "reference"],
    sub: "Payment ref",
    source: ["Payment", "Protection"],
    object: ["Milestone 1", "reference"],
    currentness: ["Current", "ok"],
    export: ["Eligible", "ok"],
    action: [["Add to", "package"], "teal"],
  },
  {
    h: 86.29,
    name: ["Dispute case", "evidence"],
    sub: "Dispute",
    source: ["Dispute", "Resolution"],
    object: ["Case reference"],
    currentness: ["Current", "ok"],
    export: ["Excluded", "bad"],
    action: [["Excluded"], "muted"],
  },
  {
    h: 86.29,
    name: ["Control decision", "history"],
    sub: "Audit",
    source: ["Audit &", "Reporting"],
    object: ["Event stream"],
    currentness: ["Source unavailable", "neutral"],
    export: ["View-only", "neutral"],
    action: [["View-only"], "muted"],
  },
];

const COLS =
  "grid-cols-[150.31px_128.44px_134.61px_64.69px_152.8px_120.83px_108.33px]";

const HEADERS: ReactNode[] = [
  "Record",
  "Source",
  <>
    Object /<br />
    version
  </>,
  "Date",
  "Currentness",
  "Exportability",
  "Action",
];

const DETAIL: [string, string[]][] = [
  ["Source", ["Contracts"]],
  ["Object", ["SOW v4 · Current"]],
  ["Event", ["Contract executed by authorized", "signatories"]],
  ["Projection", ["Confirmed [timestamp]"]],
  ["Export", ["Eligible for selected profiles"]],
];

const META: [string, string][] = [
  ["Firm", "Example Advisory LLC"],
  ["Service", "Regulated advisory"],
  ["Jurisdiction", "[Jurisdiction]"],
  ["Agreement", "SOW v4 (current)"],
  ["Context changed", "[timestamp]"],
];

const RELATED: [string, string, string][] = [
  ["Audit & Reporting", "144.25px", "calc(50% - 60.21px)"],
  ["Contracts / SOW", "22px", "calc(50% - 20.07px)"],
  ["Milestones", "158.25px", "calc(50% - 20.07px)"],
  ["Approval Workflows", "22px", "calc(50% + 20.07px)"],
  ["Payment Protection", "177.38px", "calc(50% + 20.07px)"],
  ["Dispute", "22px", "calc(50% + 60.21px)"],
  ["Trust", "101.47px", "calc(50% + 60.21px)"],
];

function Br({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i}>
          {i > 0 && <br />}
          {l}
        </span>
      ))}
    </>
  );
}

function Pill({ label, tone }: { label: string; tone: Tone }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border py-[3px] pr-[9px] pl-[6px] text-[12px] leading-[18.6px] font-semibold whitespace-nowrap ${PILL[tone]}`}
    >
      {label}
    </span>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M7.33333 11.6667C9.72657 11.6667 11.6667 9.72657 11.6667 7.33333C11.6667 4.9401 9.72657 3 7.33333 3C4.9401 3 3 4.9401 3 7.33333C3 9.72657 4.9401 11.6667 7.33333 11.6667Z"
        stroke="#6B717A"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M13.3333 13.3333L10.5333 10.5333" stroke="#6B717A" strokeWidth="1.06667" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const FILTER =
  "absolute -translate-y-1/2 flex min-h-[42px] items-center rounded-[10px] border border-[#d3ccbf] bg-white py-[10px] pr-[26px] pl-[14px] text-[13.5px] leading-[18px] whitespace-nowrap text-black";

export default function RecordsWorkspace() {
  return (
    <section id="workspace" className="mt-[64px] flex flex-col gap-16 px-5 lg:hidden">
      <div className="flex flex-col gap-[19.06px]">
        <div className="flex flex-col gap-[19.18px]">
          <div className="flex items-center gap-[10px]">
            <span className="h-px w-[18px] bg-[#0a6660]" aria-hidden="true" />
            <p className={`${MONO} text-[12px] leading-[18.6px] tracking-[1.68px] text-[#0a6660] uppercase`}>
              Product proof · records workspace
            </p>
          </div>
          <h2 className="pb-[0.54px] text-[34px] leading-[35.36px] font-semibold tracking-[-1.19px] whitespace-nowrap text-[#141a21]">
            Find the right record,
            <br />
            <span className="text-[#0a6660]">see where it came from.</span>
          </h2>
        </div>
        <p className="pr-[20.92px] pb-[0.63px] text-[16.5px] leading-[25.58px] whitespace-nowrap text-[#565d67]">
          Filter, inspect provenance and add records to a
          <br />
          package. Restricted items stay view-only.
          <br />
          Synthetic data.
        </p>
      </div>

      <div className="overflow-hidden rounded-[28px] border border-[rgba(20,26,33,0.07)] bg-white shadow-[0px_60px_100px_-60px_rgba(15,21,27,0.4)]">
        {/* Engagement header */}
        <div className="flex flex-col gap-[13.99px] border-b border-[#e2ddd3] bg-[#f6f4ef] px-[22px] py-[18px]">
          <div className="flex flex-col gap-[3.99px]">
            <h3 className="text-[17px] leading-[26.35px] font-[580] whitespace-nowrap text-[#141a21]">
              Example engagement · Advisory
              <br />
              program
            </h3>
            <div className="relative h-[89.5px] w-[326px] text-[12.5px] whitespace-nowrap">
              {META.map(([k, v], i) => (
                <p
                  key={k}
                  className="absolute leading-[19.38px] text-[#565d67]"
                  style={{
                    top: ["0px", "23.38px", "23.38px", "46.75px", "70.13px"][i],
                    left: i === 2 ? "175.73px" : "0px",
                  }}
                >
                  {k} <span className="font-semibold text-[#141a21]">{v}</span>
                </p>
              ))}
            </div>
          </div>
          <span className={`${MONO} w-fit rounded-[5px] border border-[#e7d5b3] bg-[#f4ead7] px-[6px] py-[2px] text-[10px] leading-[15.5px] tracking-[0.8px] text-[#8a5a12] uppercase`}>
            Illustrative
          </span>
        </div>

        {/* Filters (static) */}
        <div className="relative h-[123px] border-b border-[#e2ddd3]">
          <div className="absolute top-[calc(50%-25px)] right-[147px] left-[22px] flex min-h-[44px] min-w-[200px] -translate-y-1/2 items-center gap-[10px] rounded-xl border border-[#d3ccbf] bg-white px-3">
            <SearchIcon />
            <span className="px-[2px] text-[15px] text-[#757575]">Search safe labels…</span>
          </div>
          <span className={`${FILTER} top-[calc(50%-25px)] left-[231px]`}>
            <span className="py-px pr-[7.45px]">All families</span>
          </span>
          <span className={`${FILTER} top-[calc(50%+26px)] left-[22px]`}>
            <span className="py-px pr-[16.95px]">Any currentness</span>
          </span>
          <span className={`${FILTER} top-[calc(50%+26px)] left-[189px]`}>
            <span className="py-px pr-[0.86px]">Any exportability</span>
          </span>
        </div>

        {/* Table (860px wide, scrolls horizontally like Figma) */}
        <div className="overflow-x-auto border-b border-[#e2ddd3]">
          <div role="table" aria-label="Records" className="flex w-[860px] flex-col gap-[0.51px]">
            <div role="row" className={`grid h-[57.03px] ${COLS}`}>
              {HEADERS.map((h, i) => (
                <div
                  key={i}
                  role="columnheader"
                  className={`${MONO} flex items-center border-b border-[#e2ddd3] px-[14px] text-[10.5px] leading-[16.27px] font-medium tracking-[0.84px] whitespace-nowrap text-[#6b717a] uppercase`}
                >
                  <span>{h}</span>
                </div>
              ))}
            </div>
            <div>
              {ROWS.map((r, i) => (
                <div
                  key={i}
                  role="row"
                  className={`grid ${COLS} ${r.tint ? "bg-[#e1eeeb]" : ""}`}
                  style={{ height: r.h }}
                >
                  <div role="cell" className="flex flex-col items-start gap-[2px] border-b border-[#e2ddd3] px-[14px] py-[12px]">
                    <span className="flex min-h-[32px] items-center text-[13px] leading-[20.15px] font-semibold whitespace-nowrap text-[#141a21]">
                      <span>
                        <Br lines={r.name} />
                      </span>
                    </span>
                    <span className="text-[12px] leading-[18.6px] text-[#565d67]">{r.sub}</span>
                  </div>
                  <div role="cell" className="flex items-center border-b border-[#e2ddd3] px-[14px] text-[13.5px] leading-[20.93px] whitespace-nowrap text-[#141a21]">
                    <span>
                      <Br lines={r.source} />
                    </span>
                  </div>
                  <div role="cell" className="flex items-center border-b border-[#e2ddd3] px-[14px] text-[13.5px] leading-[20.93px] whitespace-nowrap text-[#141a21]">
                    <span>
                      <Br lines={r.object} />
                    </span>
                  </div>
                  <div role="cell" className="flex items-center border-b border-[#e2ddd3] px-[14px] text-[13.5px] leading-[20.93px] whitespace-nowrap text-[#141a21]">
                    [date]
                  </div>
                  <div role="cell" className="flex items-center border-b border-[#e2ddd3] px-[14px]">
                    <Pill label={r.currentness[0]} tone={r.currentness[1]} />
                  </div>
                  <div role="cell" className="flex items-center border-b border-[#e2ddd3] px-[14px]">
                    <Pill label={r.export[0]} tone={r.export[1]} />
                  </div>
                  <div
                    role="cell"
                    className={`flex items-center border-b border-[#e2ddd3] px-[14px] text-[13px] leading-[20.15px] font-[540] whitespace-nowrap ${
                      r.action[1] === "teal" ? "text-[#0a6660]" : "text-[#6b717a]"
                    }`}
                  >
                    <span>
                      <Br lines={r.action[0]} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detail + tray */}
        <div className="flex flex-col gap-3 bg-[#fcfbf9] p-[18px]">
          <h4 className={`${MONO} h-[17px] text-[10.5px] leading-[16.27px] font-medium tracking-[1.05px] text-[#6b717a] uppercase`}>
            Record detail · provenance
          </h4>
          <div className="flex min-h-[360px] flex-col items-end gap-[6px] overflow-hidden rounded-[14px] border border-[#e2ddd3] bg-white px-[14px] pt-[14px] pb-[157.75px]">
            <p className="text-[15px] leading-[23.25px] font-[570] whitespace-nowrap text-[#141a21]">
              Executed agreement
            </p>
            {DETAIL.map(([k, v]) => (
              <div key={k} className={`${MONO} flex items-start gap-[6px] py-[3px] text-[10px] leading-[15.5px] tracking-[0.6px] whitespace-nowrap text-[#6b717a] uppercase`}>
                <span className="w-[92px] pt-[2px]">{k}</span>
                <span className="pt-[2px]">
                  <Br lines={v} />
                </span>
              </div>
            ))}
          </div>
          <div className={`${MONO} flex h-[17px] items-start justify-between text-[10.5px] leading-[16.27px] font-medium tracking-[1.05px] text-[#6b717a] uppercase`}>
            <h4>Package tray</h4>
            <span>2</span>
          </div>
          <div className="flex flex-col gap-[6px] rounded-[14px] border border-[#e2ddd3] bg-white p-3">
            {["Executed agreement", "Budget approval decision"].map((t, i) => (
              <div
                key={t}
                className={`flex items-center justify-between py-[6px] ${i === 0 ? "border-b border-dashed border-[#e2ddd3]" : ""}`}
              >
                <span className="text-[13px] leading-[20.15px] text-[#141a21]">{t}</span>
                <span className="flex min-h-[30px] items-center text-[12px] leading-[18.6px] text-[#7a2418]">
                  Remove
                </span>
              </div>
            ))}
          </div>
          <span className="flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#141a21] px-5 pt-[10.16px] pb-[11.84px] text-[14px] leading-[21.7px] font-semibold tracking-[-0.07px] text-white">
            Open Package Builder
          </span>
        </div>

        {/* Related context */}
        <div className="relative h-[183.56px] border-t border-[#e2ddd3]">
          <p className={`${MONO} absolute top-[22.94px] left-[22px] pr-[6px] text-[10.5px] leading-[16.27px] tracking-[1.05px] text-[#6b717a] uppercase`}>
            Related context
          </p>
          {RELATED.map(([t, left, top]) => (
            <span
              key={t}
              className="absolute flex min-h-[34px] -translate-y-1/2 items-center rounded-full border border-[#d3ccbf] px-3 pt-[5px] pb-[6.14px] text-[13px] leading-[20.15px] font-[540] whitespace-nowrap text-[#141a21]"
              style={{ left, top }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
