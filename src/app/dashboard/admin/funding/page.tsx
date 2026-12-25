"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import FundingPage from "@/components/dashboard/FundingPage";

export default function AdminFundingPage() {
  return (
    <DashboardLayout role="admin">
      <FundingPage />
    </DashboardLayout>
  );
}
