"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import VolunteerCreateRequestForm from "@/components/dashboard/VolunteerCreateRequestForm";

export default function VolunteerCreateRequestPage() {
  return (
    <DashboardLayout role="volunteer">
      <VolunteerCreateRequestForm />
    </DashboardLayout>
  );
}
