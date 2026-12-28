"use client";

import AdminDonorRequestsWorkspace from "@/components/dashboard/AdminDonorRequestsWorkspace";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function AdminRequestsPage() {
  return (
    <DashboardLayout role="admin">
      <AdminDonorRequestsWorkspace />
    </DashboardLayout>
  );
}
