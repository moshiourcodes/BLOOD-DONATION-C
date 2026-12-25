"use client";

import CommunityOverview from "@/components/dashboard/CommunityOverview";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useDashboardUser } from "@/lib/use-dashboard-user";

export default function VolunteerDashboardPage() {
  const { user } = useDashboardUser();
  return (
    <DashboardLayout role="volunteer">
      <CommunityOverview role="volunteer" user={user} />
    </DashboardLayout>
  );
}
