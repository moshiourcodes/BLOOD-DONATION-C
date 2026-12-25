"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import ProfilePage from "@/components/dashboard/ProfilePage";

export default function AdminProfilePage() {
  return (
    <DashboardLayout role="admin">
      <ProfilePage />
    </DashboardLayout>
  );
}
