"use client";

import { LoaderCircle } from "lucide-react";

import CreateDonationRequestForm from "@/components/dashboard/CreateDonationRequestForm";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useDashboardUser } from "@/lib/use-dashboard-user";

export default function DonorCreateRequestPage() {
  const { user, loading, error } = useDashboardUser();
  return (
    <DashboardLayout role="donor">
      {loading && (
        <div className="flex items-center gap-3 rounded-xl border border-[#EEEEEE] bg-white px-6 py-10 text-sm text-gray-500">
          <LoaderCircle size={20} className="animate-spin text-[#C90019]" />
          Loading your details...
        </div>
      )}
      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {user && <CreateDonationRequestForm user={user} />}
    </DashboardLayout>
  );
}
