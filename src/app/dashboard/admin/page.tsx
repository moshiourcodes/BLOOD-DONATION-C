"use client";

import AdminOverview from "@/components/dashboard/AdminOverview";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useDashboardUser } from "@/lib/use-dashboard-user";

export default function AdminDashboardPage() {
  const { user } = useDashboardUser();
  return (
    <DashboardLayout role="admin">
      <AdminOverview user={user} />
    </DashboardLayout>
  );
}
