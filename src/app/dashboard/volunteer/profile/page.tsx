"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import ProfilePage from "@/components/dashboard/ProfilePage";

export default function VolunteerProfilePage() {
  return (
    <DashboardLayout role="volunteer">
      <ProfilePage />
    </DashboardLayout>
  );
}
