import type { Metadata } from "next";
import { geist, geistMono } from "@/components/request-demo/fonts";
import {
  RecordsHero,
  RecordsContext,
  RecordsNav,
  RecordsWhy,
  RecordsFamilies,
  RecordsLineage,
  RecordsWorkspace,
  RecordsBuilder,
  RecordsManifest,
  RecordsPrivacy,
  RecordsChanges,
  RecordsAssurance,
  RecordsYours,
  RecordsPractice,
  RecordsFaq,
  RecordsCta,
} from "@/components/records-and-exports";

export const metadata: Metadata = {
  title: "Records & Exports — Contracts & Controls | ZoikoRum",
  description:
    "ZoikoRum brings permitted contracts, approvals, delivery evidence, control decisions and other engagement records together — export only what you’re authorized to use.",
};

export default function RecordsAndExportsPage() {
  return (
    <div
      className={`${geist.variable} ${geistMono.variable} flex flex-col overflow-x-clip bg-[#f6f4ef] pb-[126px] font-[family-name:var(--font-geist)] text-[#141a21] lg:pb-[94px]`}
    >
      <RecordsHero />
      <RecordsContext />
      <RecordsNav />
      <RecordsWhy />
      <RecordsFamilies />
      <RecordsLineage />
      <RecordsWorkspace />
      <RecordsBuilder />
      <RecordsManifest />
      <RecordsPrivacy />
      <RecordsChanges />
      <RecordsAssurance />
      <RecordsYours />
      <RecordsPractice />
      <RecordsFaq />
      <RecordsCta />
    </div>
  );
}
