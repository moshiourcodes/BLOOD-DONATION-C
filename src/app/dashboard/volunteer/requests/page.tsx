"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import RequestsWorkspace from "@/components/dashboard/RequestsWorkspace";

export default function VolunteerRequestsPage() {
  return (
    <DashboardLayout role="volunteer">
      <RequestsWorkspace role="volunteer" />
    </DashboardLayout>
  );
}
