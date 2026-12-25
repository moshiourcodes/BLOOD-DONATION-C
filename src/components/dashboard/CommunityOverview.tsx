"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart, LoaderCircle, UserRound, Wallet } from "lucide-react";

import {
  apiRequest,
  runInEffect,
  type DashboardOverview,
  type UserProfile,
  type UserRole,
} from "@/lib/dashboard-api";
import RequestTable from "./RequestTable";

/** Admin/Volunteer dashboard home: three real statistic cards + recent requests. */
export default function CommunityOverview({
  role,
  user,
}: {
  role: UserRole;
  user: UserProfile | null;
}) {
  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiRequest<DashboardOverview>("/api/v1/dashboard/overview");
      setOverview(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load dashboard.");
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
            Here&apos;s what&apos;s happening in your blood donation community.
          </p>
        </div>

        <Link
          href={role === "admin" ? "/dashboard/admin/requests" : "/dashboard/volunteer/requests"}
          className="inline-flex h-[54px] items-center justify-center gap-2 self-start rounded-xl bg-[#C94B4B] px-7 text-sm font-bold text-white shadow-sm transition hover:bg-[#B83B3B] active:scale-[0.98]"
        >
          View requests
          <ArrowRight size={18} />
        </Link>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          icon={<UserRound size={20} />}
          value={loading ? "—" : String(overview?.totalDonors ?? 0)}
          label="Total users (Donors)"
          color="pink"
        />
        <StatCard
          icon={<Wallet size={20} />}
          value={loading ? "—" : `৳${(overview?.totalFunding ?? 0).toLocaleString("en-BD")}`}
          label="Total funding"
          color="green"
        />
        <StatCard
          icon={<Heart size={20} />}
          value={loading ? "—" : String(overview?.totalDonationRequests ?? 0)}
          label="Total blood donation requests"
          color="purple"
        />
      </div>

      {loading ? (
        <div className="flex items-center gap-3 rounded-xl border border-[#EEEEEE] bg-white px-6 py-10 text-sm text-gray-500">
          <LoaderCircle size={20} className="animate-spin text-[#C90019]" />
          Loading dashboard data...
        </div>
      ) : (
        <RequestTable
          requests={overview?.recentRequests ?? []}
          role={role}
          onChanged={() => void load()}
          title="Recent requests"
          emptyText="No donation requests have been created yet."
        />
      )}
    </div>
  );
}

function StatCard({
  icon,
  value,
  label,
  color,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  color: "pink" | "green" | "purple";
}) {
  const colors = {
    pink: "bg-[#FFF0F1] text-[#C90019]",
    green: "bg-[#EDF8F1] text-[#39865C]",
    purple: "bg-[#F2F0FA] text-[#8274A9]",
  };
  return (
    <div className="flex min-h-[112px] items-center gap-5 rounded-xl border border-[#EEEEEE] bg-white px-5 py-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)] transition hover:shadow-sm sm:px-6">
      <div
        className={`flex h-[53px] w-[53px] shrink-0 items-center justify-center rounded-xl ${colors[color]}`}
      >
        {icon}
      </div>
      <div>
        <h3 className="text-[25px] font-bold tracking-tight text-[#252525]">{value}</h3>
        <p className="mt-1 text-xs text-gray-400">{label}</p>
      </div>
      <ArrowRight size={16} className="ml-auto self-start text-gray-300" />
    </div>
  );
}
