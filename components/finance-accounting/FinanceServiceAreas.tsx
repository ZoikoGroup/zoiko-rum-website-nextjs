"use client";

const SERVICE_AREAS = [
  {
    id: "cfo-advisory",
    title: "CFO advisory",
    tag: "REPRESENTATIVE DATA",
    description:
      "Finance leadership support, where live-approved taxonomy and live inventory support it.",
    guardrail:
      "Not implied: Officer appointment, fiduciary duty, funding transfer or direct investment advice.",
    image: "/images/finance/2.png",
    colSpan: "lg:col-span-6",
  },
  {
    id: "fpa",
    title: "FP&A",
    tag: "REPRESENTATIVE DATA",
    description:
      "Planning and analysis profiles with approved current inventory.",
    guardrail: "Not implied: Forward securities or guaranteed performance.",
    image: "/images/finance/3.png",
    colSpan: "lg:col-span-6",
  },
  {
    id: "accounting",
    title: "Accounting",
    tag: "REPRESENTATIVE AREA",
    description:
      "Approved accounting services/tax prep within current inventory where source-backed.",
    guardrail:
      "Not implied: Tax filing or audit authority, or jurisdictional authorization.",
    image: "/images/finance/4.png",
    colSpan: "lg:col-span-4",
  },
  {
    id: "audit-support",
    title: "Audit support",
    tag: "REPRESENTATIVE AREA",
    description: "Source-approved support and readiness scope.",
    guardrail:
      "Not implied: An independent or statutory audit, or assurance opinion.",
    image: "/images/finance/5.png",
    colSpan: "lg:col-span-4",
  },
  {
    id: "transactions",
    title: "Transactions",
    tag: "REPRESENTATIVE AREA",
    description:
      "Transaction-related finance work within the approved taxonomy.",
    guardrail:
      "Not implied: Investment banking, securities, broker-dealer or capital raising authority.",
    image: "/images/finance/6.png",
    colSpan: "lg:col-span-4",
  },
] as const;

export default function FinanceServiceAreas() {
  return (
    <section className="bg-[#f8f6f0] px-6 py-12 text-[#121826] font-sans antialiased sm:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-[11px] font-mono tracking-widest uppercase text-[#738071]">
              — SERVICE AREAS
            </p>
            <h2 className="text-[36px] font-bold max-w-xl tracking-tight text-[#111827] leading-[1.1] sm:text-[44px]">
              Browse live Finance &amp; Accounting{" "}
              <span className="text-[#0e5c46]">service areas.</span>
            </h2>
          </div>

          <p className="max-w-[360px] text-[12.5px] leading-relaxed text-[#525866]">
            Category availability, professional standing and engagement features
            can vary by market and current marketplace inventory. These are
            representative examples, not a complete taxonomy.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {SERVICE_AREAS.map((area) => (
            <div
              key={area.id}
              className={`relative overflow-hidden rounded-2xl border border-[#e2decb] bg-[#0f172a] text-white shadow-md ${area.colSpan} flex flex-col justify-end min-h-[380px] p-6 sm:p-8 transition-transform hover:border-[#0e5c46]/60`}
            >
              {/* Background Image with Dark Gradient Overlay */}
              <div className="absolute inset-0 z-0">
                <img
                  src={area.image}
                  alt={area.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F151BF0] to-[#0F151B40]" />
              </div>

              {/* Card Content */}
              <div className="relative z-10 flex flex-col justify-end h-full">
                <p className="mb-2 text-[9px] font-mono tracking-widest uppercase text-[#9ED6CF]">
                  {area.tag}
                </p>

                <h3 className="text-[24px] font-bold tracking-tight text-white sm:text-[28px]">
                  {area.title}
                </h3>

                <p className="mt-2 text-[13px] leading-relaxed text-slate-300">
                  {area.description}
                </p>

                <div className="mt-4 border-t border-slate-800 pt-3">
                  <p className="text-[11px] font-mono leading-relaxed text-[#E6C98F]">
                    {area.guardrail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
