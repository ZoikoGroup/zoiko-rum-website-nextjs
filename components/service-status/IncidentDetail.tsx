import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  correctionText?: string;
  statusType?: "monitoring" | "update" | "investigating" | "created";
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    time: "[time]",
    title: "Monitoring",
    description:
      "A fix has been applied and we're monitoring results. The incident stays open until the authority confirms resolution.",
    statusType: "monitoring",
  },
  {
    time: "[time]",
    title: "Update · corrected",
    description: "Scope updated: [Approved component B] is also affected.",
    correctionText: "Correction: an earlier update listed only component A.",
    statusType: "update",
  },
  {
    time: "[time]",
    title: "Investigating",
    description:
      "Some users may experience [approved user-facing impact]. No cause is stated until approved for public disclosure.",
    statusType: "investigating",
  },
  {
    time: "[time]",
    title: "Incident created",
    description:
      "Creation doesn't imply the root cause is known. No ETA unless the incident record provides one.",
    statusType: "created",
  },
] as const;

const PRINCIPLES = [
  "No guessed severity, cause or ETA.",
  "Resolved means the public incident closed — component state re-resolves independently.",
  "Prior statements are amended in the open, never silently rewritten.",
] as const;

export default function IncidentDetail() {
  return (
    <section
      id="incident-detail"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              INCIDENT DETAIL · EXAMPLE
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
            Chronological, authoritative <br />
            <span className="text-[#0E5A44]">— corrections visible.</span>
          </h2>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Detailed Incident Timeline Card */}
          <div className="lg:col-span-7 bg-white rounded-[28px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden">
            {/* Incident Header Banner */}
            <div className="bg-[#F5ECE0]/60 p-6 sm:p-8 border-b border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-lg sm:text-xl font-bold text-[#111827]">
                  [Approved public incident title]
                </h3>
                <p className="text-[11px] font-mono text-[#6B7280]">
                  Started [time] · Last updated [time] · Affects [Approved
                  component A], [Approved component B] · Ref INC-***** (example)
                </p>
              </div>

              <span className="self-start sm:self-center bg-[#F5ECE0] text-[#855B14] border border-black/10 text-xs font-mono font-semibold px-3 py-1 rounded-full shrink-0">
                Monitoring
              </span>
            </div>

            {/* Incident Timeline Stem */}
            <div className="p-6 sm:p-8 relative">
              <div className="flex flex-col gap-8 relative">
                {/* Continuous Vertical Timeline Line */}
                <div className="absolute left-[59px] top-2 bottom-2 w-[1px] bg-[#D1C9BF] z-0" />

                {TIMELINE_EVENTS.map((event, index) => {
                  const isUpdate = event.statusType === "update";

                  return (
                    <div
                      key={index}
                      className="relative z-10 flex items-start gap-4"
                    >
                      {/* Timestamp */}
                      <span className="w-10 text-xs font-mono text-[#9CA3AF] shrink-0 pt-0.5">
                        {event.time}
                      </span>

                      {/* Hollow Timeline Circle */}
                      <div
                        className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center mt-0.5 bg-white ${
                          isUpdate ? "border-[#D97706]" : "border-[#0E5A44]"
                        }`}
                      />

                      {/* Event Details */}
                      <div className="flex flex-col pl-2 items-start">
                        <h4 className="text-sm sm:text-base font-bold text-[#111827] mb-1">
                          {event.title}
                        </h4>

                        <p className="text-xs text-[#4B5563] leading-relaxed font-normal mb-2">
                          {event.description}
                        </p>

                        {/* Highlighted Correction Tag */}
                        {event.correctionText && (
                          <div className="bg-[#F5ECE0] border border-black/10 rounded-lg px-3 py-1.5 text-[11px] font-mono text-[#855B14]">
                            {event.correctionText}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Image and Key Principles Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Image Card */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
              <Image
                src="/images/service/2.png"
                alt="Engineering team analyzing incident data on laptops"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Principles Checklist Card */}
            <div className="bg-white rounded-[24px] p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-3.5">
              {PRINCIPLES.map((text, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#E1EDE8] border border-black/5 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#0E5A44] stroke-[3]" />
                  </div>
                  <p className="text-xs sm:text-[12.5px] text-[#374151] font-medium leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
