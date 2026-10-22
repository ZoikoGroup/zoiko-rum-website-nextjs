import Image from "next/image";

const steps = [
  {
    src: "/images/verify/7.png",
    alt: "Person working at a desk in a modern office",
    title: "See what applies",
    body: "Your workspace resolves applicable checks from your subject type, services, market and approved rules.",
  },
  {
    src: "/images/verify/8.png",
    alt: "Laptop and cup of tea on a wooden table",
    title: "Provide information securely",
    body: "Complete the required fields or evidence requests \u2014 with purpose and visibility explained before you upload.",
  },
  {
    src: "/images/verify/9.png",
    alt: "Two people reviewing work at an outdoor table",
    title: "Review and resolve",
    body: "An authorized process reviews the submitted version. If more is needed, the next action is explicit.",
  },
  {
    src: "/images/verify/10.png",
    alt: "Modern house with a large tree and lit interior",
    title: "Maintain current status",
    body: "Completed checks become dimension-level status; time-sensitive evidence can require refresh.",
  },
] as const;

export default function HowItWorks() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10">
          <div>
            <div className="flex items-center gap-3">
              <span className="block h-px w-[18px] bg-[#0B6B5E]" />
              <a
                href="#"
                className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0B6B5E]"
              >
                How verification works
              </a>
            </div>
            <h2 className="mt-6 max-w-[520px] text-[40px] font-semibold leading-[1.02] tracking-[-0.035em] text-[#14181F] sm:text-[54px]">
              Four steps.{" "}
              <span className="text-[#0B6B5E]">No invented timelines.</span>
            </h2>
          </div>
          <p className="max-w-[380px] pb-2 text-base leading-[24px] text-[#5A616B] lg:ml-auto">
            No processing-time promise appears unless a formally approved
            service level exists.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[14px]">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="relative overflow-hidden rounded-[24px] border border-[#EEF0F0] bg-white shadow-[0_8px_24px_-16px_rgba(20,24,31,0.12)]"
            >
              <div className="relative h-[177px] w-full">
                <Image
                  src={step.src}
                  alt={step.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              <span className="absolute right-[18px] top-[151px] z-10 flex h-[48px] w-[48px] items-center justify-center rounded-full border-[3px] border-white bg-[#0B6B5E] text-base font-semibold text-white">
                {index + 1}
              </span>

              <div className="px-[19px] pb-[26px] pt-[19px]">
                <h3 className="text-sm font-semibold leading-[22px] text-[#14181F] sm:text-base">
                  {step.title}
                </h3>
                <p className="mt-[14px] text-sm leading-[20px] text-[#4B525C]">
                  {step.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
