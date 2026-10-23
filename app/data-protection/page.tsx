import {
  DataProtectionLifecycle,
  DataQuestionsLifecycle,
  AccessAndMinimization,
  ProtectionStorageLocation,
  SharingRecipientsTransfers,
  RetentionDeletionIntents,
  SensitiveDataAndIssueRouter,
  DataProtectionFaq,
} from "@/components/data-protection";

export default function DataProtectionPage() {
  return (
    <main>
      <DataProtectionLifecycle />
      <DataQuestionsLifecycle />
      <AccessAndMinimization />
      <ProtectionStorageLocation />
      <SharingRecipientsTransfers />
      <RetentionDeletionIntents />
      <SensitiveDataAndIssueRouter />
      <DataProtectionFaq />
    </main>
  );
}
