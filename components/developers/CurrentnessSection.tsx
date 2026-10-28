"use client";

import {
  Archive,
  CalendarClock,
  Check,
  CircleOff,
  FlaskConical,
  TriangleAlert,
} from "lucide-react";
import { Eyebrow, IMG, SectionHeading, sectionX } from "./shared";
import LifecyclePicker, { TONE, type LifecycleState } from "./LifecyclePicker";

const STATES: LifecycleState[] = [
  {
    label: "Current",
    icon: Check,
    body: "Published, owned and within its review window — the default state for technical content.",
    tone: TONE.teal,
  },
  {
    label: "Preview / beta",
    icon: FlaskConical,
    body: "Clearly labelled as preview. Behavior may change and is never presented as generally available.",
    tone: TONE.blue,
  },
  {
    label: "Deprecated",
    icon: TriangleAlert,
    body: "Still documented, marked deprecated, with the replacement route where the source names one.",
    tone: TONE.amber,
  },
  {
    label: "Sunset scheduled",
    icon: CalendarClock,
    body: "Shows a sunset date only when the authoritative source publishes one.",
    tone: TONE.amber,
  },
  {
    label: "Retired",
    icon: Archive,
    body: "Removed from active guidance and kept only as a historical reference where needed.",
    tone: TONE.grey,
  },
  {
    label: "Source unavailable",
    icon: CircleOff,
    body: "Content is withheld rather than guessed when its owning source can’t be confirmed.",
    tone: TONE.red,
  },
];

export default function CurrentnessSection() {
  return (
    <section id="currentness" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className={sectionX}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Technical truth &amp; currentness</Eyebrow>
            <SectionHeading
              lead={
                <>
                  Every technical claim carries
                  <br className="hidden sm:block" />
                </>
              }
              accent="its source and lifecycle."
            />
          </div>
          <p className="max-w-[400px] text-base leading-6 text-[#4B5650]">
            Select a lifecycle state to see how developer content presents it.
          </p>
        </div>

        <LifecyclePicker
          states={STATES}
          note={
            <>
              <span className="font-semibold">No invented environments</span> ·
              Sandbox, test data, rate limits and versions are named only when
              the approved developer source defines them.
            </>
          }
          image={{
            src: `${IMG}/currentness.webp`,
            alt: "A developer working on a laptop in a quiet office booth",
          }}
        />
      </div>
    </section>
  );
}
