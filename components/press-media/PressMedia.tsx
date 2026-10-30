import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

const POLAROIDS = [
  {
    // Company facts: big, left, tilted left
    src: "/images/press/1.png",
    alt: "Man working on a laptop in a navy blue lounge",
    label: "Company facts",
    tag: "VERIFIED",
    cls: "left-[0px] top-[40px] h-[470px] w-[330px] -rotate-[3deg] z-10",
    imgH: "h-[390px]",
    pin: "left-[60%] -top-[7px]",
  },
  {
    // Official updates: top right, tilted right
    src: "/images/press/2.png",
    alt: "Hands typing on a laptop at a wooden desk",
    label: "Official updates",
    tag: "REGISTRY",
    cls: "left-[320px] top-[0px] h-[300px] w-[290px] rotate-[3deg] z-20",
    imgH: "h-[230px]",
    pin: "left-[45%] -top-[7px]",
  },
  {
    // Media enquiries: right, below Official updates (desk photo from above)
    src: "/images/press/4.png",
    alt: "Person working at a desk seen from above on a striped rug",
    label: "Media enquiries",
    tag: "ROUTED",
    cls: "left-[330px] top-[300px] h-[320px] w-[300px] rotate-[2deg] z-20",
    imgH: "h-[255px]",
    pin: "left-[-2%] -top-[7px]",
  },
  {
    // Media resources: small, overlaps the bottom of Company facts
    src: "/images/press/3.png",
    alt: "Colleagues talking in a bright lounge area",
    label: "Media resources",
    tag: "RIGHTS-CHECKED",
    cls: "left-[110px] top-[395px] h-[260px] w-[270px] -rotate-[3deg] z-30",
    imgH: "h-[190px]",
    pin: "left-[45%] -top-[7px]",
  },
] as const;

export default function PressMedia() {
  return (
    <section className="w-full bg-[#F7F5F0] font-sans text-[#14201C]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-10 sm:px-10 md:grid-cols-[1fr_auto] lg:gap-6 lg:px-[44px]">
        <div>
          <div className="border-t-2 border-[#14201C] pt-2">
            <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#0B5E55]">
              <span>Company · Press &amp; media</span>
              <span className="hidden sm:inline">
                Official · Verified · Current
              </span>
            </p>
          </div>

          <h1 className="mt-5 text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-[56px] lg:text-[64px]">
            Official information and media resources{" "}
            <span className="text-[#0B5E55]">from ZoikoRum.</span>
          </h1>

          <p className="mt-6 max-w-[520px] text-base leading-[1.7] text-[#4B5650]">
            Find verified company facts, source-approved announcements, media
            resources and the correct route for journalist enquiries.
            Availability depends on approved public records.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#"
              className="inline-flex items-center gap-3 rounded-lg bg-[#0B5E55] px-6 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90"
            >
              Browse official updates
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#"
              className="inline-flex items-center rounded-lg border border-[#DAD6CA] bg-white px-6 py-3.5 text-base font-semibold transition-colors hover:bg-[#F0EEE7]"
            >
              Media resources
            </Link>
          </div>

          <p className="mt-5 flex w-fit items-center gap-2 rounded-full border border-[#CFE3DF] bg-[#E3F1EE] px-4 py-2 text-sm text-[#2F4A44]">
            <ShieldCheck
              className="h-4 w-4 text-[#0B5E55]"
              aria-hidden="true"
            />
            Only source-approved, current public information is shown.
          </p>
        </div>

        <div className="relative mx-auto hidden h-[680px] w-[640px] shrink-0 md:block">
          {POLAROIDS.map((p) => (
            <figure
              key={p.src}
              className={`absolute rounded-lg bg-white p-3 shadow-[0_18px_40px_rgba(20,32,28,0.2)] ${p.cls}`}
            >
              <span
                className={`absolute h-4 w-4 rounded-full bg-[#0B5E55] ${p.pin}`}
                aria-hidden="true"
              />
              <div className={`relative w-full overflow-hidden ${p.imgH}`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="300px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-start justify-between gap-3 px-1 text-base font-semibold leading-tight">
                <span>{p.label}</span>
                <span className="font-mono text-[11px] font-medium uppercase leading-snug tracking-[0.1em] text-[#0B5E55]">
                  {p.tag}
                </span>
              </figcaption>
            </figure>
          ))}

          <span className="absolute left-[270px] top-[290px] z-40 rounded-md border border-[#0B5E55] bg-white px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#0B5E55]">
            Source-approved
          </span>
        </div>

        <ul className="grid grid-cols-2 gap-3 md:hidden">
          {POLAROIDS.map((p) => (
            <li
              key={p.src}
              className="relative aspect-[4/5] overflow-hidden rounded-xl"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="50vw"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
