"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import FundingPage from "@/components/dashboard/FundingPage";

export default function VolunteerFundingPage() {
  return (
    <DashboardLayout role="volunteer">
      <FundingPage />
    </DashboardLayout>
  );
}
