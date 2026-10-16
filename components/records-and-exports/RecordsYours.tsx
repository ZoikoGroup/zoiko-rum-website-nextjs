import Image from "next/image";
import Link from "next/link";
import Lines from "@/components/request-demo/Lines";

const avatars = [1, 2, 3, 4];

function Check() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden className="size-[13px] shrink-0">
      <path
        d="M2.70833 6.77083L5.14583 9.20833L10.2917 4.0625"
        stroke="#0A6660"
        strokeWidth="1.19167"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RecordCard() {
  return (
    <div className="relative flex w-[342.23px] flex-col items-start gap-[10px] rounded-[22px] border border-white/70 bg-white/[0.93] p-5 backdrop-blur-[9px] lg:absolute lg:bottom-[8%] lg:right-0 lg:top-[48.37%] lg:w-[340px]">
      <span className="pointer-events-none absolute -inset-px rounded-[22px] shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.4)]" />
      <div className="w-full font-[family-name:var(--font-geist-mono)] text-[10.5px] uppercase leading-[16.27px] tracking-[1.05px] text-[#6b717a]">
        Your records · example
      </div>
      {[
        ["Shared SOW v4", "Viewable"],
        ["Milestone 2 acceptance", "Exportable"],
      ].map(([name, chip]) => (
        <div
          key={name}
          className="flex w-full items-center justify-between gap-[10px] border-b border-dashed border-[#e2ddd3] py-[9px]"
        >
          <span className="whitespace-nowrap text-[13.5px] font-semibold leading-[20.93px] text-[#141a21]">{name}</span>
          <span className="flex shrink-0 items-center gap-[6px] rounded-full border border-[#b9d7d2] bg-[#e1eeeb] py-[3px] pl-[6px] pr-[9px] text-[12px] font-semibold leading-[18.6px] text-[#0a6660]">
            <Check />
            {chip}
          </span>
        </div>
      ))}
      <div className="grid h-[64.86px] w-full grid-cols-[minmax(0,1fr)_95.62px] grid-rows-[26.59px_16.27px] gap-x-[10px] gap-y-1 py-[9px]">
        <span className="self-center whitespace-nowrap text-[13.5px] font-semibold leading-[20.93px] text-[#141a21]">
          Approval outcome
        </span>
        <span className="flex h-[26.59px] items-center self-center rounded-full border border-[#e2ddd3] py-[3px] pl-[6px] pr-[9px] text-[12px] font-semibold leading-[18.6px] text-[#565d67]">
          Outcome only
        </span>
        <span className="col-span-2 self-center whitespace-nowrap font-[family-name:var(--font-geist-mono)] text-[10.5px] leading-[16.27px] text-[#565d67]">
          Buyer-private rationale stays internal
        </span>
      </div>
    </div>
  );
}

const panelLabel =
  "font-[family-name:var(--font-geist-mono)] text-[10.5px] font-medium uppercase leading-[15.75px] tracking-[1.26px]";

export default function RecordsYours() {
  return (
    <section
      id="yours"
      className="mx-auto mt-[64px] w-full max-w-[1344px] scroll-mt-40 px-5 lg:mt-[94px] lg:grid lg:h-[629.22px] lg:grid-cols-12 lg:gap-x-6 lg:px-8"
    >
      <div className="flex flex-col gap-3 lg:relative lg:col-span-6 lg:h-[560px] lg:self-center">
        <div className="relative h-[280px] w-full overflow-clip rounded-[32px] bg-[#d9d3c8] lg:absolute lg:inset-[0_18%_0_0] lg:h-auto lg:w-auto">
          <Image
            src="/images/records-and-exports/yours-mobile-photo.webp"
            alt=""
            width={372}
            height={496}
            sizes="372px"
            className="absolute left-0 top-[-38.54%] h-[177.08%] w-full max-w-none object-cover lg:hidden"
          />
          <Image
            src="/images/records-and-exports/yours-desktop-photo.webp"
            alt=""
            width={515}
            height={560}
            sizes="515px"
            className="hidden size-full max-w-none object-cover lg:block"
          />
        </div>
        <RecordCard />
      </div>

      <div className="mt-6 flex flex-col items-start gap-[18px] lg:col-span-5 lg:col-start-8 lg:mt-0 lg:self-center">
        <div className="flex w-full flex-col gap-[14.86px] lg:gap-[16.01px]">
          <div className="flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660]">
            <span className="h-px w-[18px] shrink-0 bg-[#0a6660]" />
            <span>For professionals &amp; firms</span>
          </div>
          <h2 className="text-[34px] font-semibold leading-[35.36px] tracking-[-1.088px] text-[#141a21] lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.728px]">
            Your participant
            <br />
            <span className="lg:hidden">
              records — <span className="text-[#0a6660]">without</span>
              <br />
              <span className="text-[#0a6660]">buyer-private leakage.</span>
            </span>
            <span className="hidden lg:inline">
              records —
              <br />
              <span className="text-[#0a6660]">
                without buyer-
                <br />
                private leakage.
              </span>
            </span>
          </h2>
        </div>

        <div className="flex w-full flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-[11.99px]">
          <div className="flex flex-col gap-[7.625px] rounded-[18px] border border-[#b9d7d2] bg-[#e1eeeb] px-[18px] pb-[18.375px] pt-[17px] lg:min-w-px lg:flex-1 lg:gap-[7.25px] lg:pb-[18px]">
            <div className={`pb-[0.75px] text-[#0d3f3b] ${panelLabel}`}>You can see &amp; export</div>
            <p className="text-[14.5px] leading-[21.75px] text-[#0d3f3b]">
              <Lines
                d={[
                  "Agreement versions you’re",
                  "entitled to, your deliverables and",
                  "acceptance records, approval",
                  "outcomes needed to operate,",
                  "and payout/release state",
                  "through the payment domain’s",
                  "rules.",
                ]}
                m={[
                  "Agreement versions you’re entitled to, your",
                  "deliverables and acceptance records, approval",
                  "outcomes needed to operate, and payout/release",
                  "state through the payment domain’s rules.",
                ]}
              />
            </p>
          </div>
          <div className="flex flex-col gap-[7.25px] rounded-[18px] border border-[#e2ddd3] bg-white px-[18px] pb-[18px] pt-[17px] lg:min-w-px lg:flex-1 lg:gap-[7.5px] lg:pb-[61.75px]">
            <div className={`pb-[0.75px] text-[#141a21] ${panelLabel}`}>Stays protected</div>
            <p className="text-[14.5px] leading-[21.75px] text-[#141a21]">
              <Lines
                d={[
                  "Buyer-private policy logic,",
                  "internal approvals, approver",
                  "rationale and other",
                  "professionals’ restricted",
                  "evidence.",
                ]}
                m={[
                  "Buyer-private policy logic, internal approvals,",
                  "approver rationale and other professionals’",
                  "restricted evidence.",
                ]}
              />
            </p>
          </div>
        </div>

        <div className="flex w-full items-center gap-[14px] pt-1">
          <div className="flex shrink-0">
            {avatars.map((n, i) => (
              <span
                key={n}
                className={`relative size-[52px] shrink-0 overflow-clip rounded-[26px] border-[3px] border-[#f6f4ef] bg-[#d9d3c8] ${
                  i < 3 ? "mr-[-12px]" : ""
                }`}
              >
                <Image
                  src={`/images/records-and-exports/yours-avatar-${n}.webp`}
                  alt=""
                  width={52}
                  height={52}
                  className="size-full object-cover"
                />
              </span>
            ))}
          </div>
          <p className="whitespace-nowrap text-[13.5px] leading-[20.93px] text-[#565d67]">
            <Lines
              d={["Professionals and firms · illustrative photography"]}
              m={["Professionals and firms ·", "illustrative photography"]}
            />
          </p>
        </div>

        <div className="flex w-full flex-col items-start gap-[10px] lg:h-[46px] lg:flex-row lg:flex-wrap">
          <Link
            href="/become-a-professional"
            className="flex h-[46px] min-h-[46px] items-center justify-center rounded-[10px] bg-[#141a21] px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-white"
          >
            Become a Professional
          </Link>
          <Link
            href="#"
            className="flex h-[46px] min-h-[46px] items-center justify-center rounded-[10px] border border-[#d3ccbf] bg-white px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-[#141a21]"
          >
            Explore Verification
          </Link>
        </div>
      </div>
    </section>
  );
}
