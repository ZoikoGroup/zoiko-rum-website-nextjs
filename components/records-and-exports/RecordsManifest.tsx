import type { ReactNode } from "react";
import Lines from "@/components/request-demo/Lines";

const mono105 = "font-[family-name:var(--font-geist-mono)] text-[10.5px] uppercase";

type Row = { label: string; labelD?: string[]; value: ReactNode };

const rows: Row[] = [
  {
    label: "Scope",
    value: (
      <>
        Example engagement ·{" "}
        <span className={`${mono105} tracking-[0.84px] text-[#a7b0b8]`}>2</span> selected record(s) · current
        <br />
        versions
      </>
    ),
  },
  {
    label: "Source coverage",
    value: (
      <Lines
        d={["Contracts · Approval Workflows · Milestones · Audit —", "current"]}
        m={["Contracts · Approval Workflows · Milestones · Audit", "— current"]}
      />
    ),
  },
  { label: "Included data", value: "Human-readable categories and fields" },
  {
    label: "Excluded / redacted",
    labelD: ["Excluded /", "redacted"],
    value: "1 record excluded by policy · reason class only",
  },
  { label: "Export profile", value: "[Runtime-provided approved profile]" },
  { label: "Requested by", value: "You · Compliance reviewer · purpose recorded" },
  { label: "Snapshot", value: "[Request time] · validated source state" },
  {
    label: "Limitations",
    value: (
      <Lines
        d={["A scoped export of authorized ZoikoRum records; it", "does not establish universal legal sufficiency."]}
      />
    ),
  },
];

const states = [
  "DRAFT",
  "VALIDATING",
  "BLOCKED",
  "READY",
  "GENERATING",
  "AVAILABLE",
  "PARTIAL",
  "FAILED",
  "EXPIRED / UNAVAILABLE",
  "SUPERSEDED",
  "CANCELED",
];

const cell = "flex items-center border-b border-[#e2ddd3] px-4 py-3";
const headCell =
  "border-b border-[#e2ddd3] px-4 pb-[11.27px] pt-[11.5px] font-[family-name:var(--font-geist-mono)] text-[10.5px] font-medium uppercase leading-[16.27px] tracking-[0.84px] text-[#6b717a]";
const text = "whitespace-nowrap text-[13.5px] leading-[20.93px] text-[#141a21]";
const link = "text-[13px] font-[540] leading-[20.15px] text-[#0a6660]";
const pill = "flex items-center rounded-full border py-[3px] pl-[6px] pr-[9px] text-[12px] font-semibold leading-[18.6px]";
const infoCard =
  "flex flex-col gap-[2.875px] rounded-[14px] border border-[#e2ddd3] bg-[#f6f4ef] px-[14px] pb-[18px] pt-[13px] lg:min-w-px lg:flex-1";
const infoText = "font-[family-name:var(--font-geist-mono)] text-[10.5px] uppercase leading-[15.75px] tracking-[1.05px] text-[#6b717a]";

export default function RecordsManifest() {
  return (
    <section
      id="manifest"
      className="mx-auto mt-[62px] flex w-full max-w-[1344px] scroll-mt-40 flex-col gap-16 px-5 lg:mt-[64px] lg:gap-[63.99px] lg:px-8"
    >
      <div className="flex flex-col gap-[19.18px] lg:w-[736.66px] lg:gap-5">
        <div className="flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660]">
          <span className="h-px w-[18px] shrink-0 bg-[#0a6660]" />
          <span className="whitespace-nowrap">Export manifest &amp; history</span>
        </div>
        <h2 className="pb-[0.54px] text-[34px] font-semibold leading-[35.36px] tracking-[-1.19px] text-[#141a21] lg:pb-0 lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.89px]">
          Prove what was
          <br />
          generated — <span className="text-[#0a6660]">and why.</span>
        </h2>
      </div>

      <div className="flex flex-col gap-6 lg:grid lg:h-[521.69px] lg:grid-cols-12 lg:items-start">
        {/* Manifest preview */}
        <div className="flex flex-col gap-[2px] rounded-[26px] bg-[#0f151b] p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-[10px] pb-[10px]">
            <span className="whitespace-nowrap text-[17px] font-semibold leading-[26.35px] text-white">
              Manifest preview
            </span>
            <span className="rounded-[5px] border border-[#e6c98f]/30 bg-[#e6c98f]/[0.08] px-[6px] py-[2px] font-[family-name:var(--font-geist-mono)] text-[10px] font-[570] uppercase leading-[15.5px] tracking-[0.8px] text-[#e6c98f]">
              Example
            </span>
          </div>
          {rows.map((r, i) => (
            <div
              key={r.label}
              className={`flex flex-col gap-[1px] py-[9px] lg:flex-row lg:gap-3 ${
                i < rows.length - 1 ? "border-b border-[#2b3640]" : ""
              }`}
            >
              <div
                className={`${mono105} pb-[0.22px] pt-px leading-[15.23px] tracking-[0.84px] text-[#a7b0b8] lg:w-[130px] lg:shrink-0 lg:pb-0`}
              >
                {r.labelD ? <Lines d={r.labelD} m={[r.label]} /> : r.label}
              </div>
              <div className="min-w-px flex-1 text-[13.5px] leading-[19.58px] text-[#e7ecf0]">{r.value}</div>
            </div>
          ))}
        </div>

        {/* Export Center */}
        <div className="flex flex-col items-center overflow-clip rounded-[26px] border border-[#141a21]/[0.07] bg-white pb-[18px] shadow-[0px_18px_40px_-28px_rgba(15,21,27,0.22)] lg:col-span-7">
          <div className="flex w-full items-center justify-between border-b border-[#e2ddd3] bg-[#f6f4ef] px-5 py-4">
            <span className="text-[16px] font-semibold leading-[24.8px] text-[#141a21]">Export Center</span>
            <span className="rounded-[5px] border border-[#e7d5b3] bg-[#f4ead7] px-[6px] py-[2px] font-[family-name:var(--font-geist-mono)] text-[10px] uppercase leading-[15.5px] tracking-[0.8px] text-[#8a5a12]">
              Demo
            </span>
          </div>

          <div className="w-full overflow-x-auto">
            <div className="flex w-[444.88px] flex-col gap-[0.5px] lg:w-full">
              <div className="grid grid-cols-[110.81px_119.8px_111.53px_102.73px] lg:grid-cols-[201.64fr_137.17fr_225.23fr_170.61fr]">
                <div className={headCell}>Export</div>
                <div className={headCell}>Status</div>
                <div className={headCell}>Requested</div>
                <div className={headCell}>Actions</div>
              </div>

              {/* Row 1 */}
              <div className="grid grid-cols-[110.81px_119.8px_111.53px_102.73px] lg:grid-cols-[201.64fr_137.17fr_225.23fr_170.61fr]">
                <div className={cell}>
                  <p className={text}>
                    <Lines d={["Q3 procurement review"]} m={["Q3", "procurement", "review"]} />
                  </p>
                </div>
                <div className={cell}>
                  <span className={`${pill} gap-[6px] border-[#b9d7d2] bg-[#e1eeeb] text-[#0a6660]`}>
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden className="shrink-0">
                      <path
                        d="M2.70898 6.77083L5.14648 9.20833L10.2923 4.0625"
                        stroke="#0A6660"
                        strokeWidth="1.19167"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Available
                  </span>
                </div>
                <div className={cell}>
                  <p className={text}>
                    <Lines d={["[timestamp] · Procurement"]} m={["[timestamp]", "·", "Procurement"]} />
                  </p>
                </div>
                <div className={cell}>
                  <p className={`${text} whitespace-nowrap`}>
                    <span className={link}>Manifest</span>
                    <span> ·</span>
                    <span className="max-lg:hidden"> </span>
                    <br className="lg:hidden" />
                    <span className={link}>Retrieve</span>
                  </p>
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-[110.81px_119.8px_111.53px_102.73px] lg:grid-cols-[201.64fr_137.17fr_225.23fr_170.61fr]">
                <div className={cell}>
                  <p className={text}>
                    <Lines d={["Milestone 2 evidence"]} m={["Milestone 2", "evidence"]} />
                  </p>
                </div>
                <div className={cell}>
                  <span className={`${pill} border-[#e7d5b3] bg-[#f4ead7] text-[#8a5a12]`}>Generating</span>
                </div>
                <div className={cell}>
                  <p className={text}>
                    <Lines d={["[timestamp] · Legal"]} m={["[timestamp]", "· Legal"]} />
                  </p>
                </div>
                <div className={cell}>
                  <span className={link}>Manifest</span>
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-[110.81px_119.8px_111.53px_102.73px] lg:grid-cols-[201.64fr_137.17fr_225.23fr_170.61fr]">
                <div className={cell}>
                  <p className={text}>
                    <Lines d={["Approval history pack"]} m={["Approval", "history pack"]} />
                  </p>
                </div>
                <div className={cell}>
                  <span className={`${pill} border-[#ebc9c2] bg-[#f8e9e6] text-[#9a2f22]`}>Blocked</span>
                </div>
                <div className={cell}>
                  <p className={text}>
                    <Lines d={["[timestamp] · Finance"]} m={["[timestamp]", "· Finance"]} />
                  </p>
                </div>
                <div className={cell}>
                  <span className={`${link} whitespace-nowrap`}>
                    <Lines d={["Why blocked?"]} m={["Why", "blocked?"]} />
                  </span>
                </div>
              </div>

              {/* Row 4 */}
              <div className="grid grid-cols-[110.81px_119.8px_111.53px_102.73px] lg:grid-cols-[201.64fr_137.17fr_225.23fr_170.61fr]">
                <div className={cell}>
                  <p className={text}>
                    <Lines d={["Earlier evidence pack"]} m={["Earlier", "evidence", "pack"]} />
                  </p>
                </div>
                <div className={cell}>
                  <span className={`${pill} border-[#e2ddd3] text-[#565d67]`}>Expired</span>
                </div>
                <div className={cell}>
                  <p className={text}>
                    <Lines d={["[timestamp] · Procurement"]} m={["[timestamp]", "·", "Procurement"]} />
                  </p>
                </div>
                <div className={cell}>
                  <span className={`${link} whitespace-nowrap`}>
                    <Lines d={["Regenerate as new"]} m={["Regenerate", "as new"]} />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Job states */}
          <div className="flex w-full flex-wrap items-center gap-x-2 gap-y-[6px] border-t border-[#e2ddd3] px-[18px] pb-[14.5px] pt-[13.5px]">
            <span className="w-[77.5px] shrink-0 whitespace-nowrap font-[family-name:var(--font-geist-mono)] text-[10.5px] uppercase leading-[16.27px] tracking-[1.05px] text-[#6b717a]">
              Job states
            </span>
            {states.map((s) => (
              <span
                key={s}
                className={`flex min-h-[38px] items-center justify-center whitespace-nowrap rounded-[10px] border px-3 py-[7px] text-[13px] leading-[20.15px] ${
                  s === "READY"
                    ? "border-[#141a21] bg-[#141a21] text-white"
                    : "border-[#d3ccbf] bg-white text-[#2a313a]"
                }`}
              >
                {s}
              </span>
            ))}
          </div>

          <div className="flex w-full flex-col gap-[10px] px-[18px] lg:flex-row">
            <div className={infoCard}>
              <p className={`${infoText} pb-[0.75px]`}>Meaning</p>
              <p className={`${infoText} pb-[0.625px]`}>
                Validation passed; confirmation is
                <br />
                required.
              </p>
            </div>
            <div className={infoCard}>
              <p className={`${infoText} pb-[0.75px]`}>What you see</p>
              <p className={`${infoText} pb-[0.625px]`}>
                Manifest preview and a final confirm
                <br />
                action.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
