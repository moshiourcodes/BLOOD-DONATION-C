"use client";

import CommunityOverview from "@/components/dashboard/CommunityOverview";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useDashboardUser } from "@/lib/use-dashboard-user";

export default function AdminDashboardPage() {
  const { user } = useDashboardUser();
  return (
    <DashboardLayout role="admin">
      <CommunityOverview role="admin" user={user} />
    </DashboardLayout>
  );
}
