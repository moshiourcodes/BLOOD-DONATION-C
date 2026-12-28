"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { LoaderCircle, X } from "lucide-react";

import {
  API_URL,
  getAuthHeaders,
  formatStatus,
  getStatusStyle,
  runInEffect,
  type DonationStatus,
  type DonorRecord,
} from "@/lib/dashboard-api";

const FILTER_OPTIONS: Array<{ key: "all" | DonationStatus; label: string }> = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "inprogress", label: "In progress" },
  { key: "done", label: "Done" },
  { key: "canceled", label: "Canceled" },
];

const STATUSES: readonly DonationStatus[] = [
  "pending",
  "inprogress",
  "done",
  "canceled",
];

const asStatus = (value?: string | null): DonationStatus =>
  STATUSES.includes(value as DonationStatus)
    ? (value as DonationStatus)
    : "pending";

const locationFor = (record: DonorRecord): string =>
  record.donorLocation ||
  record.donarLocation ||
  [record.upazila, record.district].filter(Boolean).join(", ") ||
  "—";

/** Format date, adding time only when the API timestamp actually has one. */
const dateTimeFor = (record: DonorRecord): { date: string; time?: string } => {
  const raw = record.donationDate || record.createdAt;
  if (!raw) return { date: "—" };
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return { date: raw };
  const date = parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const hasTime = Boolean(record.donationDate) &&
    (parsed.getUTCHours() !== 0 || parsed.getUTCMinutes() !== 0);
  return {
    date,
    ...(hasTime
      ? {
          time: parsed.toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "UTC",
          }),
        }
      : {}),
  };
};

const Detail = ({ label, value }: { label: string; value: string }) => (
  <div>
    <dt className="text-[10px] font-bold uppercase tracking-[1px] text-gray-400">
      {label}
    </dt>
    <dd className="mt-1 break-words text-[#333333]">{value}</dd>
  </div>
);

/**
 * Admin All Donation Requests workspace backed by the existing
 * `GET /api/v1/donors` endpoint. Records are clearly labeled as donor
 * registrations so they are never confused with patient donation requests.
 */
export default function AdminDonorRequestsWorkspace() {
  const [status, setStatus] = useState<"all" | DonationStatus>("all");
  const [records, setRecords] = useState<DonorRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [viewing, setViewing] = useState<DonorRecord | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const headers = await getAuthHeaders();
      const response = await fetch(`${API_URL}/api/v1/donors`, {
        headers,
        cache: "no-store",
      });
      const body = (await response.json()) as {
        success?: boolean;
        message?: string;
        data?: DonorRecord[];
      };
      if (!response.ok || !body?.success || !Array.isArray(body.data)) {
        throw new Error(body?.message || `Request failed (${response.status})`);
      }
      setRecords(body.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load donor records.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    runInEffect(load);
  }, [load]);

  const visibleRecords = useMemo(
    () =>
      status === "all"
        ? records
        : records.filter((record) => asStatus(record.donationStatus) === status),
    [records, status],
  );

  const activeLabel =
    FILTER_OPTIONS.find((option) => option.key === status)?.label ?? "All";

  return (
    <div>
      {/* Page heading */}
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-400">
            Community activity
          </p>
          <h1 className="text-[32px] font-medium tracking-tight text-[#222222] sm:text-[38px]">
            All donation requests
          </h1>
          <p className="mt-3 text-[14px] text-gray-500 sm:text-[15px]">
            View, filter and manage donation requests.
          </p>
        </div>
      </div>

      {/* Content card */}
      <section className="rounded-xl border border-[#EEEEEE] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)] sm:p-7">
        <div className="mb-5">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-gray-400">
            Donation requests
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[21px] font-medium text-[#252525]">
              {status === "all" ? "All donation requests" : `${activeLabel} donation requests`}
            </h2>
            <span className="text-[11px] font-medium text-gray-400">
              Donor registration records
            </span>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter donor records by status"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = status === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatus(option.key)}
                  className={`rounded-md px-3.5 py-2 text-xs transition ${
                    active
                      ? "bg-[#FFF0F1] font-semibold text-[#C90019]"
                      : "font-medium text-gray-500 hover:bg-gray-50 hover:text-[#333333]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          <span className="text-xs font-medium text-gray-400" aria-live="polite">
            {loading
              ? "Loading..."
              : `${visibleRecords.length} ${
                  visibleRecords.length === 1 ? "record" : "records"
                }`}
          </span>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center gap-3 py-14 text-sm text-gray-500">
            <LoaderCircle size={20} className="animate-spin text-[#C90019]" />
            Loading donor records...
          </div>
        ) : visibleRecords.length === 0 ? (
          <p className="py-14 text-center text-sm text-gray-400">
            {records.length === 0
              ? "No donor records found."
              : `No ${activeLabel.toLowerCase()} donor records found.`}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <thead>
                <tr className="bg-[#FAF9F7] text-[11px] font-semibold text-gray-400">
                  <th className="rounded-l-md px-4 py-3.5">Recipient</th>
                  <th className="px-4 py-3.5">Location</th>
                  <th className="px-4 py-3.5">Blood</th>
                  <th className="px-4 py-3.5">Date &amp; time</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="rounded-r-md px-4 py-3.5">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleRecords.map((record) => {
                  const statusValue = asStatus(record.donationStatus);
                  const dt = dateTimeFor(record);
                  return (
                    <tr
                      key={record._id || record.id}
                      className="border-b border-[#F2F0ED] text-xs text-gray-500 last:border-b-0"
                    >
                      <td className="px-4 py-5">
                        <p className="font-semibold text-[#252525]">{record.name}</p>
                        <p className="mt-1 text-[10px] text-gray-400">
                          Donor registration
                        </p>
                      </td>
                      <td className="px-4 py-5">{locationFor(record)}</td>
                      <td className="px-4 py-5">
                        {record.bloodGroup ? (
                          <span className="inline-flex min-w-[44px] items-center justify-center rounded-md bg-[#FFF0F1] px-3 py-1.5 font-bold text-[#B90019]">
                            {record.bloodGroup}
                          </span>
                        ) : (
                          <span className="text-gray-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-5">
                        <p>{dt.date}</p>
                        {dt.time && <p className="mt-1 text-[10px] text-gray-400">{dt.time}</p>}
                      </td>
                      <td className="px-4 py-5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1.5 text-[10px] font-semibold ${getStatusStyle(statusValue)}`}
                        >
                          {formatStatus(statusValue)}
                        </span>
                      </td>
                      <td className="px-4 py-5">
                        <button
                          type="button"
                          onClick={() => setViewing(record)}
                          className="text-xs font-medium text-gray-600 transition hover:text-[#C90019]"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {viewing && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4">
          <div className="max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-xl bg-white p-6 shadow-xl sm:p-7">
            <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <h3 className="text-lg font-semibold text-[#252525]">
                  Donor registration details
                </h3>
                <p className="mt-1 text-[11px] text-gray-400">
                  Record from GET /api/v1/donors — not a patient donation request
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewing(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>
            <dl className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
              <Detail label="Name" value={viewing.name || "—"} />
              <Detail label="Location" value={locationFor(viewing)} />
              <Detail label="Blood group" value={viewing.bloodGroup || "Not provided"} />
              <Detail
                label="Status"
                value={formatStatus(asStatus(viewing.donationStatus))}
              />
              {viewing.phone && <Detail label="Phone" value={viewing.phone} />}
              {viewing.gender && <Detail label="Gender" value={viewing.gender} />}
              {viewing.district && <Detail label="District" value={viewing.district} />}
              {viewing.upazila && <Detail label="Upazila" value={viewing.upazila} />}
              {viewing.donationDate && (
                <Detail label="Donation date" value={dateTimeFor(viewing).date} />
              )}
              {viewing.createdAt && (
                <Detail label="Registration date" value={new Date(viewing.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} />
              )}
              <div className="sm:col-span-2">
                <Detail
                  label="Additional information"
                  value={viewing.donorInformation || "None"}
                />
              </div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
