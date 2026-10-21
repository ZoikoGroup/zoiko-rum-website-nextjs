import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

const MONO = "font-[family-name:var(--font-geist-mono)]";

// Same heading with the slightly looser tracking Figma uses on the
// "For professionals" and "Questions" sections.
const H2_LOOSE =
  "text-[34px] leading-[35.36px] tracking-[-1.088px] lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.728px] font-semibold text-[#141a21]";

const TEAL = "text-[#0a6660]";

const BrD = () => <br className="hidden lg:inline" />;

type EyebrowTone = "teal" | "mint" | "monte";

const EYEBROW_TONES: Record<EyebrowTone, { line: string; text: string }> = {
  teal: { line: "bg-[#0a6660]", text: "text-[#0a6660]" },
  mint: { line: "bg-[#9ed6cf]", text: "text-[#9ed6cf]" },
  monte: { line: "bg-[#7cc9c0]", text: "text-[#7cc9c0]" },
};

function Eyebrow({
  children,
  tone = "teal",
}: {
  children: ReactNode;
  tone?: EyebrowTone;
}) {
  const t = EYEBROW_TONES[tone];
  return (
    <div className="flex w-full items-center gap-[10px]">
      <span className={`block h-px w-[18px] shrink-0 ${t.line}`} />
      <p
        className={`${MONO} text-[12px] font-normal uppercase leading-[18.6px] tracking-[1.68px] ${t.text}`}
      >
        {children}
      </p>
    </div>
  );
}

const CONTAINER = "mx-auto w-full max-w-[1344px] px-5 lg:px-8";

type IconProps = { className?: string };

function ArrowRightIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" className={`shrink-0 ${className}`}>
      <path
        d="M3.33333 8H12.6667M8.66667 12L12.6667 8L8.66667 4"
        stroke="currentColor"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlusIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" className={`shrink-0 ${className}`}>
      <path
        d="M8 3.33333V8M8 8V12.6667M8 8H3.33333M8 8H12.6667"
        stroke="currentColor"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// The Figma frames only show the questions (all collapsed). Answers are
// composed strictly from copy that already appears elsewhere on this page.
const FAQS = [
  {
    q: "What is a release on ZoikoRum?",
    a: "A release is the command that moves funded value forward once the right work, authority and payment conditions are current. An authorized user submits it, and the payment source confirms it — it is separate from acceptance and from professional payout.",
  },
  {
    q: "Does accepting a milestone automatically release payment?",
    a: "No. A milestone can be funded and accepted without a release command. Acceptance records that the exact milestone version was accepted — no money moves.",
  },
  {
    q: "Who can release payment?",
    a: "Only a user with release authority can submit the reviewed, revalidated release command. Requesters, acceptance authorities and approvers have separate roles, and support never silently gains release authority.",
  },
  {
    q: "How do I know a release is complete?",
    a: "A release is complete when the authoritative payment source confirms it. Submitted and Processing are not Released — each stage is shown with its source and time.",
  },
  {
    q: "Is release the same as professional payout?",
    a: "No. Funded, accepted, released and paid out are different states. A release can be confirmed while payout is still processing.",
  },
  {
    q: "What happens if there is a dispute or hold?",
    a: "Release is blocked or delayed, and the source-backed state and owner are shown. No fault is assigned, no hold cleared and no refund promised before the authoritative process resolves.",
  },
  {
    q: "Can a released payment always be reversed?",
    a: "No. Refund, cancellation or adjustment depends on terms and current state — there is no universal reversibility.",
  },
  {
    q: "Does ZoikoRum guarantee release or payout timing?",
    a: "No. Release methods, provider role, fees, settlement timing and availability vary by market/program and engagement configuration, and milestone acceptance does not itself guarantee or execute payment release.",
  },
] as const;

export default function ReleasesFaq() {
  return (
    <section
      id="faq"
      className="scroll-mt-[118px] border-t border-[#e2ddd3] bg-white py-16 lg:px-12 lg:py-32"
    >
      <div className={`${CONTAINER} flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6`}>
        <div className="flex flex-col gap-[18px] lg:sticky lg:top-28 lg:col-span-4">
          <div className="flex flex-col gap-[15px] lg:gap-[18px]">
            <Eyebrow>Questions</Eyebrow>
            <h2 className={H2_LOOSE}>
              Releases,<BrD /> <span className={TEAL}>answered.</span>
            </h2>
          </div>

          <div className="relative h-[300px] overflow-hidden rounded-[24px] bg-[#d9d3c8] lg:hidden">
            <Image
              src="/images/releases/faq-two-people-in-lounge.webp"
              alt="A professional reading about releases"
              fill
              sizes="(max-width: 1023px) 100vw, 0px"
              className="object-cover"
            />
          </div>

          <Link
            href="/payment-protection/support"
            className="flex min-h-[44px] w-full items-center gap-2 text-[15px] font-[520] leading-[23.25px] text-[#141a21]"
          >
            Payment Support
            <ArrowRightIcon className="h-4 w-4 text-[#0a6660]" />
          </Link>
        </div>

        <div className="border-t border-[#d3ccbf] lg:col-[6/span_7]">
          {FAQS.map((item) => (
            <details key={item.q} className="group border-b border-[#e2ddd3]">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-[16.5px] font-semibold leading-[25.58px] tracking-[-0.165px] text-[#141a21] marker:hidden lg:py-4 lg:text-[18px] lg:leading-[27.9px] lg:tracking-[-0.18px] [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-2xl border border-[#d3ccbf] text-[#141a21]">
                  <PlusIcon className="h-4 w-4 transition-transform duration-200 group-open:rotate-45" />
                </span>
              </summary>
              <p className="max-w-[620px] pb-5 pr-12 text-[15px] leading-[23.25px] text-[#565d67]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
