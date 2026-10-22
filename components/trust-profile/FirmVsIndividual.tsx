import Image from "next/image";
import SectionKicker from "./SectionKicker";

export default function FirmVsIndividual() {
  return (
    <section
      id="firms"
      className="mt-14 w-full border-y border-[#E2DDD3] bg-white py-24 lg:py-32"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-16 px-4 sm:px-8">
        <div className="max-w-[737px]">
          <SectionKicker label="Firm vs individual" className="mb-5" />
          <h2 className="text-[32px] font-semibold leading-[1.04] tracking-[-0.035em] text-[#141A21] sm:text-[44px] lg:text-[54px] lg:leading-[56.16px]">
            Affiliation is shown.
            <br />
            <span className="text-[#0A6660]">Trust is never inherited.</span>
          </h2>
        </div>

        <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
          <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-[28px] bg-[#D9D3C8] lg:min-h-[381px]">
            <Image
              src="/images/trust-profile/example-firm.png"
              alt="An example firm"
              fill
              sizes="(max-width: 1024px) 100vw, 596px"
              className="object-cover"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-[22px] border border-white/70 bg-white/93 p-[18px] shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.4)] backdrop-blur-[9px]">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6B717A]">
                Firm Trust Profile · example
              </p>
              <p className="mt-1.5 text-[18px] font-semibold leading-[27.9px] text-[#141A21]">
                Example Advisory Firm
              </p>
              <div className="mt-1.5 flex items-center justify-between gap-2.5 rounded-[14px] border border-[#E2DDD3] bg-white px-3.5 py-3">
                <div>
                  <p className="text-[14px] leading-[21.7px] text-[#141A21]">Firm registration</p>
                  <p className="text-[12px] leading-[18.6px] text-[#565D67]">
                    Firm scope · [jurisdiction]
                  </p>
                </div>
                <span className="rounded-full border border-[#B9D7D2] bg-[#E1EEEB] px-2.5 py-0.5 text-[12px] font-semibold leading-[18.6px] text-[#0A6660]">
                  Current
                </span>
              </div>
            </div>
          </div>

          <div className="flex w-full flex-row items-center justify-center gap-2 py-2 lg:w-[120px] lg:flex-col">
            <span
              aria-hidden="true"
              className="hidden h-[70px] w-[18px] rounded-lg border border-[#D3CCBF] lg:block"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(180deg, #D3CCBF 0 6px, transparent 6px 12px)",
              }}
            />
            <span className="rounded-lg border border-[#D3CCBF] bg-white px-5 py-1.5 text-center font-mono text-[10.5px] uppercase leading-[16.27px] tracking-[0.08em] text-[#565D67]">
              Affiliation
              <br className="hidden lg:block" /> only
            </span>
            <span
              aria-hidden="true"
              className="hidden h-[70px] w-[18px] rounded-lg border border-[#D3CCBF] lg:block"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(180deg, #D3CCBF 0 6px, transparent 6px 12px)",
              }}
            />
          </div>

          <div className="flex flex-1 flex-col gap-3">
            <article className="flex items-center gap-3.5 rounded-[20px] border border-[rgba(20,26,33,0.08)] bg-white p-3">
              <div className="relative h-[88px] w-[88px] overflow-hidden rounded-2xl bg-[#D9D3C8]">
                <Image
                  src="/images/trust-profile/professional-a-56586a.png"
                  alt="Example professional A"
                  fill
                  sizes="88px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[15px] font-semibold text-[#141A21]">Example professional A</p>
                <p className="mb-1.5 text-[12.5px] leading-[17.5px] text-[#565D67]">
                  Affiliated · own signals only
                </p>
                <span className="inline-flex rounded-full border border-[#B9D7D2] bg-[#E1EEEB] px-2 py-0.5 text-[11px] font-semibold text-[#0A6660]">
                  Licence checked · individual
                </span>
              </div>
            </article>

            <article className="flex items-center gap-3.5 rounded-[20px] border border-[rgba(20,26,33,0.08)] bg-white p-3">
              <div className="relative h-[88px] w-[88px] overflow-hidden rounded-2xl bg-[#D9D3C8]">
                <Image
                  src="/images/trust-profile/professional-b-56586a.png"
                  alt="Example professional B"
                  fill
                  sizes="88px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[15px] font-semibold text-[#141A21]">Example professional B</p>
                <p className="mb-1.5 text-[12.5px] leading-[17.5px] text-[#565D67]">
                  Affiliated · no individual credential signal yet
                </p>
                <span className="inline-flex rounded-full border border-[#E2DDD3] px-2 py-0.5 text-[11px] font-semibold text-[#565D67]">
                  Not established
                </span>
              </div>
            </article>

            <p className="text-[13px] leading-[19.5px] text-[#565D67]">
              Ending an affiliation updates the relationship; internal lineage is preserved.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
