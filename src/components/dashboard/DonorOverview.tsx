"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Droplet, LoaderCircle, UserRound } from "lucide-react";

import {
  apiRequest,
  runInEffect,
  type DonationRequest,
  type PaginatedRequests,
  type UserProfile,
} from "@/lib/dashboard-api";
import RequestTable from "./RequestTable";

/** Donor dashboard home (requirements §9.1): welcome + max 3 recent own requests. */
export default function DonorOverview({ user }: { user: UserProfile | null }) {
  const [recent, setRecent] = useState<DonationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiRequest<PaginatedRequests<DonationRequest>>(
        "/api/v1/donation-requests/my-requests?limit=3",
      );
      setRecent(data.requests);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load requests.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    runInEffect(load);
  }, [load]);

  const name = user?.name || "there";

  return (
    <div>
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-400">
            Your dashboard
          </p>
          <h1 className="text-[30px] font-medium tracking-tight text-[#252525] sm:text-[38px]">
            Good morning, {name.split(" ")[0]}{" "}
            <span className="text-[#D8B98A]">✳</span>
          </h1>
          <p className="mt-3 text-[14px] text-gray-500 sm:text-[15px]">
            Here&apos;s what&apos;s happening with your donation requests.
          </p>
        </div>

        <Link
          href="/dashboard/donor/create-request"
          className="inline-flex h-[54px] items-center justify-center gap-2 self-start rounded-xl bg-[#C94B4B] px-7 text-sm font-bold text-white shadow-sm transition hover:bg-[#B83B3B] active:scale-[0.98]"
        >
          Create request
          <ArrowRight size={18} />
        </Link>
      </div>

      {/* Compact own-profile summary (preserved from existing donor dashboard) */}
      <section className="mb-7 rounded-xl border border-[#EEEEEE] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] sm:p-7">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-full bg-[#FBE9E9] text-xl font-semibold text-[#B65B61]">
            <UserRound size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-[20px] font-medium text-[#292929]">
              {user?.name || "Donor"}
            </h2>
            <p className="mt-1 break-all text-[13px] text-gray-400">{user?.email || ""}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-gray-500">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F3F3F0] px-3 py-1">
                <Droplet size={12} /> {user?.bloodGroup || "Blood group not set"}
              </span>
              {user?.district && (
                <span className="rounded-full bg-[#F3F3F0] px-3 py-1">
                  {[user.upazila, user.district].filter(Boolean).join(", ")}
                </span>
              )}
            </div>
          </div>
          <Link
            href="/dashboard/donor/profile"
            className="text-xs font-semibold text-[#C90019] hover:text-[#A90019]"
          >
            My profile →
          </Link>
        </div>
      </section>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center gap-3 rounded-xl border border-[#EEEEEE] bg-white px-6 py-10 text-sm text-gray-500">
          <LoaderCircle size={20} className="animate-spin text-[#C90019]" />
          Loading recent requests...
        </div>
      ) : recent.length > 0 ? (
        <RequestTable
          requests={recent}
          role="donor"
          onChanged={() => void load()}
          title="Recent requests"
        />
      ) : null}

      <div className="mt-7 text-center">
        <Link
          href="/dashboard/donor/requests"
          className="inline-flex h-[48px] items-center justify-center gap-2 rounded-xl border border-[#E5E1E7] bg-white px-6 text-sm font-semibold text-[#333333] transition hover:border-[#C90019] hover:text-[#C90019]"
        >
          View My All Requests
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
