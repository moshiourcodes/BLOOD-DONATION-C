"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import RequestsWorkspace from "@/components/dashboard/RequestsWorkspace";

export default function AdminRequestsPage() {
  return (
    <DashboardLayout role="admin">
      <RequestsWorkspace role="admin" />
    </DashboardLayout>
  );
}
