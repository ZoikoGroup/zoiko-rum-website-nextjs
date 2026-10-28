"use client";

import {
  Archive,
  CalendarClock,
  Check,
  CircleQuestionMark,
  FlaskConical,
  Link2,
  TriangleAlert,
} from "lucide-react";
import { Eyebrow, SectionHeading, sectionX } from "@/components/developers/shared";
import LifecyclePicker, {
  TONE,
  type LifecycleState,
} from "@/components/developers/LifecyclePicker";
import { API_IMG } from "./shared";

const STATES: LifecycleState[] = [
  {
    label: "Current",
    icon: Check,
    body: "Default only when the source designates it current. Indexable and public when approved.",
    tone: TONE.teal,
  },
  {
    label: "Preview / beta",
    icon: FlaskConical,
    body: "Labelled as preview with its limits. Never presented as generally available.",
    tone: TONE.blue,
  },
  {
    label: "Deprecated",
    icon: TriangleAlert,
    body: "Stays readable with a deprecation notice and the replacement, where the source names one.",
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
    body: "Kept only as a labelled historical reference — not offered for new implementations.",
    tone: TONE.grey,
  },
  {
    label: "Version unknown",
    icon: CircleQuestionMark,
    body: "Withheld from implementation guidance until the source confirms which version it belongs to.",
    tone: TONE.red,
  },
  {
    label: "Cross-version link",
    icon: Link2,
    body: "Opens the other version with your context preserved and the destination version clearly labelled.",
    tone: TONE.blue,
  },
];

export default function ApiLifecycleSection() {
  return (
    <section className="border-y border-[#E7E4DA] bg-white py-20 lg:py-28">
      <div className={sectionX}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Version &amp; lifecycle</Eyebrow>
            <SectionHeading
              lead={
                <>
                  Know what you
                  <br />
                  are
                </>
              }
              accent="implementing."
            />
          </div>
          <p className="max-w-[420px] text-base leading-6 text-[#4B5650]">
            Version and lifecycle information stays visible wherever the source
            defines it.
          </p>
        </div>

        <LifecyclePicker
          states={STATES}
          note={
            <>
              <span className="font-semibold">Never silently switch versions</span>{" "}
              · Cross-version links preserve context and label the destination
              version clearly.
            </>
          }
          image={{
            src: `${API_IMG}/events-workspace.webp`,
            alt: "A laptop and mouse on a dark wooden desk beside a white chair",
          }}
        />
      </div>
    </section>
  );
}
