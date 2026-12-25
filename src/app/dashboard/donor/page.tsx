"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DonorOverview from "@/components/dashboard/DonorOverview";
import { useDashboardUser } from "@/lib/use-dashboard-user";

export default function DonorDashboardPage() {
  const { user } = useDashboardUser();
  return (
    <DashboardLayout role="donor">
      <DonorOverview user={user} />
    </DashboardLayout>
  );
}
