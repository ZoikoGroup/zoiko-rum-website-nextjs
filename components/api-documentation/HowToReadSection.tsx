import Image from "next/image";
import { Eyebrow, SectionHeading, sectionX } from "@/components/developers/shared";
import { API_IMG } from "./shared";

const STEPS = [
  {
    title: "Confirm the version",
    body: "Check the version and lifecycle badge before you implement.",
    img: "read-version.webp",
    alt: "A developer working on a laptop in a quiet office booth",
  },
  {
    title: "Read the operation",
    body: "Purpose, request, response and errors in one stable structure.",
    img: "read-operation.webp",
    alt: "A person typing on a laptop at a wooden table",
  },
  {
    title: "Check the schemas",
    body: "Field types and constraints are implementation truth.",
    img: "read-schemas.webp",
    alt: "Overhead view of a person working at a laptop beside a notebook",
  },
  {
    title: "Follow a guide",
    body: "Integration Guides show patterns; Webhooks own events.",
    img: "read-guide.webp",
    alt: "Two people talking across a table with laptops outdoors",
  },
] as const;

export default function HowToReadSection() {
  return (
    <section className="bg-[#F6F4EE] py-20 lg:py-28">
      <div className={sectionX}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Getting started</Eyebrow>
            <SectionHeading
              lead="How to read"
              accent={
                <>
                  the
                  <br className="hidden sm:block" /> documentation.
                </>
              }
            />
          </div>
          <p className="max-w-[400px] text-base leading-6 text-[#4B5650]">
            Orientation only — auth and environment mechanics come from the
            source.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="overflow-hidden rounded-3xl border border-[#12181D]/[0.07] bg-white"
            >
              <div className="relative h-48">
                <Image
                  src={`${API_IMG}/${s.img}`}
                  alt={s.alt}
                  fill
                  sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative p-5">
                <span
                  aria-hidden="true"
                  className="absolute -top-7 right-5 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#0F6B5E] text-xl font-semibold text-white"
                >
                  {i + 1}
                </span>
                <h3 className="text-lg font-semibold text-[#12181D]">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-5 text-[#2B3338]">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
