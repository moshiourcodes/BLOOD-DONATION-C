"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import RequestsWorkspace from "@/components/dashboard/RequestsWorkspace";

export default function DonorRequestsPage() {
  return (
    <DashboardLayout role="donor">
      <RequestsWorkspace role="donor" />
    </DashboardLayout>
  );
}
