import Image from "next/image";
import Link from "next/link";
import { wrap } from "@/components/directory";

export default function RequirementCta() {
  return (
    <section className={`${wrap} pb-16 pt-14 lg:pb-[104px] lg:pt-16`}>
      <div className="grid overflow-hidden rounded-[28px] bg-[#0B6E69] text-white md:grid-cols-[1fr_36%]">
        <div className="p-7 sm:p-12">
          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-[39px]">Can’t find a suitable firm?</h2>
          <p className="mt-3 max-w-[560px] text-lg leading-7 text-[#DCEBE8]">
            Post a Requirement to describe what you need. You’ll preview and confirm it there, and nothing is
            submitted automatically.
          </p>
          <Link href="/post-a-requirement-for-professional-services" className="mt-7 inline-flex h-12 items-center rounded-full bg-white px-6 text-[17px] font-semibold text-[#14202B] transition-colors hover:bg-[#DCEBE8]">
            Post a Requirement
          </Link>
        </div>
        <div className="relative min-h-60">
          <Image
            src="/images/browse-professional-services-firms/post-requirement-whiteboard.webp"
            alt="A woman mapping out ideas on a whiteboard"
            fill
            sizes="(min-width: 768px) 460px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
