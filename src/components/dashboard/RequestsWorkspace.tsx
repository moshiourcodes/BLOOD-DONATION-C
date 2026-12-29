"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { LoaderCircle, Plus } from "lucide-react";
import {
  apiRequest,
  fetchMyDonorSubmissions,
  runInEffect,
  type DonationRequest,
  type DonationStatus,
  type DonorSubmission,
  type PaginatedRequests,
  type UserRole,
} from "@/lib/dashboard-api";
import RequestTable from "./RequestTable";
import DonorSubmissionTable from "./DonorSubmissionTable";

const PAGE_SIZE = 10;

const FILTER_OPTIONS: Array<{ key: "all" | DonationStatus; label: string }> = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "inprogress", label: "In progress" },
  { key: "done", label: "Done" },
  { key: "canceled", label: "Canceled" },
];

/** All recipient requests (Admin/Volunteer) or own donor submissions (Donor). */
export default function RequestsWorkspace({ role }: { role: UserRole }) {
  const [status, setStatus] = useState<"all" | DonationStatus>("all");
  const [page, setPage] = useState(1);
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [submissions, setSubmissions] = useState<DonorSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const isDonor = role === "donor";
  const endpoint = "/api/v1/donation-requests";

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      if (isDonor) {
        const all: DonorSubmission[] = [];
        let current = 1;
        let totalPages = 1;
        do {
          const result = await fetchMyDonorSubmissions(current, 100);
          all.push(...result.submissions);
          totalPages = Math.max(1, result.pagination.totalPages);
          current += 1;
        } while (current <= totalPages);
        setSubmissions(all);
        return;
      }
      const all: DonationRequest[] = [];
      let current = 1;
      let totalPages = 1;
      do {
        const result = await apiRequest<PaginatedRequests<DonationRequest>>(
          `${endpoint}?page=${current}&limit=100`,
        );
        all.push(...result.requests);
        totalPages = Math.max(1, result.pagination.totalPages);
        current += 1;
      } while (current <= totalPages);
      setRequests(all);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load requests.");
    } finally {
      setLoading(false);
    }
  }, [endpoint, isDonor]);

  useEffect(() => {
    runInEffect(load);
  }, [load]);

  const statuses: DonationStatus[] = isDonor
    ? submissions.map((s) => s.donationStatus)
    : requests.map((r) => r.status);

  const visibleStatuses = useMemo(
    () =>
      status === "all"
        ? statuses
        : statuses.filter((value) => value === status),
    [statuses, status],
  );

  const counts = useMemo(
    () => ({
      all: statuses.length,
      pending: statuses.filter((s) => s === "pending").length,
      inprogress: statuses.filter((s) => s === "inprogress").length,
      done: statuses.filter((s) => s === "done").length,
      canceled: statuses.filter((s) => s === "canceled").length,
    }),
    [statuses],
  );

  const totalPages = Math.max(1, Math.ceil(visibleStatuses.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const displayedSubmissions = isDonor
    ? submissions.filter((_, index) =>
        status === "all" || submissions[index]?.donationStatus === status,
      ).slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)
    : [];
  const displayedRequests = isDonor
    ? []
    : requests.filter((_, index) =>
        status === "all" || requests[index]?.status === status,
      );

  const filterBar = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="tablist"
        aria-label="Filter donation requests by status"
      >
        {FILTER_OPTIONS.map((option) => {
          const active = status === option.key;
          return (
            <button
              key={option.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setStatus(option.key);
                setPage(1);
              }}
              className={`rounded-md px-3.5 py-2 text-xs transition ${
                active
                  ? "bg-[#FFF0F1] font-semibold text-[#C90019]"
                  : "font-medium text-gray-500 hover:bg-gray-50 hover:text-[#333333]"
              }`}
            >
              {option.label}
              {!loading && !error && (
                <span className={`ml-1.5 text-[11px] ${active ? "text-[#C90019]/80" : "text-gray-400"}`}>
                  ({counts[option.key]})
                </span>
              )}
            </button>
          );
        })}
      </div>
      <span className="text-xs font-medium text-gray-400" aria-live="polite">
        {loading
          ? "Loading..."
          : `${visibleStatuses.length} ${
              visibleStatuses.length === 1 ? "request" : "requests"
            }`}
      </span>
    </div>
  );

  return (
    <div>
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-400">
            {isDonor ? "Your activity" : "Community activity"}
          </p>
          <h1 className="text-[32px] font-medium tracking-tight text-[#222222] sm:text-[38px]">
            {isDonor ? "My donation requests" : "All donation requests"}
          </h1>
          <p className="mt-3 text-[14px] text-gray-500 sm:text-[15px]">
            {isDonor
              ? "Track and manage the requests you've created."
              : role === "volunteer"
                ? "View and filter all requests; update the status of in-progress donations."
                : "View, filter and manage donation requests."}
          </p>
        </div>

        {isDonor && (
          <Link
            href="/dashboard/donor/create-request"
            className="inline-flex h-[54px] items-center justify-center gap-2 self-start rounded-xl bg-[#C90019] px-7 text-sm font-bold text-white shadow-sm transition hover:bg-[#B90019] active:scale-[0.98] sm:self-center"
          >
            <Plus size={18} />
            New request
          </Link>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={() => void load()}
            className="rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-[#C90019] shadow-xs transition hover:bg-[#FFF0F1]"
          >
            Try again
          </button>
        </div>
      )}

      {loading ? (
        <section className="rounded-xl border border-[#EEEEEE] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)] sm:p-7">
          <div className="mb-5">{filterBar}</div>
          <div className="flex min-h-48 items-center justify-center gap-3 text-sm text-gray-500">
            <LoaderCircle size={20} className="animate-spin text-[#C90019]" />
            Loading donation requests...
          </div>
        </section>
      ) : error && counts.all === 0 ? (
        <section className="rounded-xl border border-[#EEEEEE] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)] sm:p-7">
          <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-center">
            <p className="text-sm text-gray-500">
              Unable to display your donation requests right now.
            </p>
            <button
              type="button"
              onClick={() => void load()}
              className="rounded-lg bg-[#FFF0F1] px-4 py-2 text-xs font-semibold text-[#C90019] hover:brightness-95"
            >
              Retry
            </button>
          </div>
        </section>
      ) : isDonor ? (
        <DonorSubmissionTable
          submissions={displayedSubmissions}
          filterBar={filterBar}
          showHeader={false}
          emptyText={
            status === "all"
              ? "You haven't submitted any donation requests yet."
              : `No ${FILTER_OPTIONS.find((o) => o.key === status)?.label.toLowerCase()} requests found.`
          }
        />
      ) : (
        <RequestTable
          requests={displayedRequests}
          role={role}
          onChanged={() => void load()}
          title={status === "all" ? "All requests" : `${FILTER_OPTIONS.find((o) => o.key === status)?.label} requests`}
          emptyText={
            status === "all"
              ? "No donation requests found."
              : `No ${FILTER_OPTIONS.find((o) => o.key === status)?.label.toLowerCase()} requests found.${
                  counts.all > 0
                    ? ` You have ${counts.all} ${counts.all === 1 ? "request" : "requests"} in other statuses.`
                    : ""
                }`
          }
          filterBar={filterBar}
          showHeader
        />
      )}

      {isDonor && visibleStatuses.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            Showing {(currentPage - 1) * PAGE_SIZE + 1}–
            {Math.min(currentPage * PAGE_SIZE, visibleStatuses.length)} of{" "}
            {visibleStatuses.length} requests
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setPage(currentPage - 1)}
              className="h-9 rounded-lg border border-gray-200 bg-white px-3 text-xs font-semibold text-gray-600 transition hover:border-[#C90019] hover:text-[#C90019] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-xs font-medium text-gray-500">
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setPage(currentPage + 1)}
              className="h-9 rounded-lg border border-gray-200 bg-white px-3 text-xs font-semibold text-gray-600 transition hover:border-[#C90019] hover:text-[#C90019] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
