"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import ProfilePage from "@/components/dashboard/ProfilePage";

export default function DonorProfilePage() {
  return (
    <DashboardLayout role="donor">
      <ProfilePage />
    </DashboardLayout>
  );
}
