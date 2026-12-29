"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, LoaderCircle } from "lucide-react";

import {
  apiRequest,
  fetchOwnDonationRequests,
  runInEffect,
  type DonationRequest,
  type PaginatedRequests,
  type UserRole,
} from "@/lib/dashboard-api";
import RequestTable from "./RequestTable";

/**
 * Shared "YOUR ACTIVITY / Your recent requests" Overview table for both
 * Donor and Admin dashboards, backed by real `donationrequests` data.
 */
export default function OverviewRequestsTable({
  role,
  onChanged,
}: {
  role: "donor" | "admin";
  onChanged?: () => void;
}) {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      if (role === "donor") {
        const result = await fetchOwnDonationRequests(1, 3);
        setRequests(result.requests.slice(0, 3));
        return;
      }
      const result = await apiRequest<PaginatedRequests<DonationRequest>>(
        "/api/v1/donation-requests?page=1&limit=3",
      );
      setRequests(result.requests.slice(0, 3));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your recent requests.",
      );
    } finally {
      setLoading(false);
    }
  }, [role]);

  useEffect(() => {
    runInEffect(load);
  }, [load]);

  // Donor dashboard hides the recent-requests section when there are no requests.
  if (role === "donor" && !loading && !error && requests.length === 0) {
    return null;
  }

  if (loading) {
    return (
      <section className="rounded-xl border border-[#EEEEEE] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.025)] sm:p-7">
        <div className="mb-6">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[2px] text-gray-400">
            YOUR ACTIVITY
          </p>
          <h2 className="text-xl font-medium text-[#252525]">
            Your recent requests
          </h2>
        </div>
        <div className="flex min-h-48 items-center justify-center gap-3 text-sm text-gray-500">
          <LoaderCircle size={20} className="animate-spin text-[#C90019]" />
          Loading recent requests...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-xl border border-[#EEEEEE] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.025)] sm:p-7">
        <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-center">
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
          <button
            type="button"
            onClick={() => void load()}
            className="rounded-lg bg-[#FFF0F1] px-4 py-2 text-sm font-semibold text-[#B90019]"
          >
            Try again
          </button>
        </div>
      </section>
    );
  }

  return (
    <RequestTable
      requests={requests}
      role={role as UserRole}
      onChanged={() => {
        void load();
        onChanged?.();
      }}
      eyebrow="YOUR ACTIVITY"
      title="Your recent requests"
      headerAction={
        <Link
          href={
            role === "donor"
              ? "/dashboard/my-donation-requests"
              : "/dashboard/admin/requests"
          }
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-gray-500 transition hover:text-[#C90019]"
        >
          View all <ArrowRight size={14} />
        </Link>
      }
      showHeader
      showHospital={role === "donor"}
      actionStyle="text"
      emptyText="No donation requests have been created yet."
    />
  );
}
