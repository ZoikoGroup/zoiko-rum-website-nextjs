import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

type Route = { tag: string; label: string; href: string };

// Closing banner shared by the developer pages: photo, three glass route
// cards, then a white "Boundary" note.
export default function SourceCta({
  eyebrow,
  heading,
  routes,
  boundary,
  image,
}: {
  eyebrow: string;
  heading: ReactNode;
  routes: readonly Route[];
  boundary: string;
  image: { src: string; alt: string };
}) {
  return (
    <section className="bg-[#0B1419] px-3 py-6 sm:px-8 lg:px-8">
      <div className="mx-auto max-w-[1376px]">
        <div className="relative overflow-hidden rounded-[28px]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B1419]/85 via-[#0B1419]/45 to-[#0B1419]/10"
          />

          <div className="relative px-6 py-20 sm:px-14 lg:py-[150px]">
            <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#9ED6CF]">
              <span aria-hidden="true" className="block h-px w-4 bg-[#9ED6CF]" />
              {eyebrow}
            </p>
            <h2 className="mt-5 text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-[54px]">
              {heading}
            </h2>

            <ul className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              {routes.map((r) => (
                <li key={r.label} className="sm:w-[196px]">
                  <Link
                    href={r.href}
                    className="flex h-full min-h-[98px] flex-col rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9ED6CF]">
                      {r.tag}
                    </span>
                    <span className="mt-2 text-base font-medium leading-6">
                      {r.label} →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[#E7E4DA] bg-white px-5 py-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280]">
            Boundary
          </p>
          <p className="mt-2 text-sm leading-6 text-[#2B3338]">{boundary}</p>
        </div>
      </div>
    </section>
  );
}
