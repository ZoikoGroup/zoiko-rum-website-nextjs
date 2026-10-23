import {
  ServiceStatus,
  ServiceHealth,
  IncidentDetail,
  ServiceMaintenanceFreshness,
  IncidentHistory,
  ServiceSupportAndRoutes,
  ServiceStatusFaq,
  ServiceStatusNextStep,
} from "@/components/service-status";

export default function ServiceStatusPage() {
  return (
    <main>
      <ServiceStatus />
      <ServiceHealth />
      <IncidentDetail />
      <ServiceMaintenanceFreshness />
      <IncidentHistory />
      <ServiceSupportAndRoutes />
      <ServiceStatusFaq />
      <ServiceStatusNextStep />
    </main>
  );
}
