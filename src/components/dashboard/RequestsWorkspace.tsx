"use client";

import { useCallback, useEffect, useState } from "react";
import {
  apiRequest,
  runInEffect,
  type DonationRequest,
  type DonationStatus,
  type PaginatedRequests,
  type UserRole,
} from "@/lib/dashboard-api";
import RequestTable from "./RequestTable";

const STATUS_OPTIONS: Array<"all" | DonationStatus> = [
  "all",
  "pending",
  "inprogress",
  "done",
  "canceled",
];

/** All requests (Admin/Volunteer) or own requests (Donor) with status filter. */
export default function RequestsWorkspace({ role }: { role: UserRole }) {
  const [status, setStatus] = useState<"all" | DonationStatus>("all");
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const endpoint =
    role === "donor"
      ? "/api/v1/donation-requests/my-requests"
      : "/api/v1/donation-requests";

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const query = new URLSearchParams({ limit: "100" });
      if (status !== "all") query.set("status", status);
      const data = await apiRequest<PaginatedRequests<DonationRequest>>(
        `${endpoint}?${query.toString()}`,
      );
      setRequests(data.requests);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load requests.");
    } finally {
      setLoading(false);
    }
  }, [endpoint, status]);

  useEffect(() => {
    runInEffect(load);
  }, [load]);

  return (
    <div>
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-400">
            {role === "donor" ? "Your activity" : "Community activity"}
          </p>
          <h1 className="text-[32px] font-medium tracking-tight text-[#222222] sm:text-[38px]">
            {role === "donor" ? "My requests" : "All donation requests"}
          </h1>
          <p className="mt-3 text-[14px] text-gray-500 sm:text-[15px]">
            {role === "volunteer"
              ? "View and filter all requests; update the status of in-progress donations."
              : "View, filter and manage donation requests."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {STATUS_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setStatus(option)}
              className={`h-9 rounded-lg px-3.5 text-xs font-semibold capitalize transition ${
                status === option
                  ? "bg-[#C90019] text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-[#C90019]/40 hover:text-[#C90019]"
              }`}
            >
              {option === "all" ? "All" : option === "inprogress" ? "In Progress" : option}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-xl border border-[#EEEEEE] bg-white px-6 py-12 text-center text-sm text-gray-500">
          Loading donation requests...
        </div>
      ) : (
        <RequestTable
          requests={requests}
          role={role}
          onChanged={() => void load()}
          title={status === "all" ? "All requests" : `Filtered: ${status}`}
          emptyText="No donation requests match this filter."
        />
      )}
    </div>
  );
}
