"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import UsersWorkspace from "@/components/dashboard/UsersWorkspace";
import { useDashboardUser } from "@/lib/use-dashboard-user";

export default function AdminUsersPage() {
  const { user } = useDashboardUser();
  return (
    <DashboardLayout role="admin">
      <UsersWorkspace currentUserId={user?.id ?? ""} />
    </DashboardLayout>
  );
}
