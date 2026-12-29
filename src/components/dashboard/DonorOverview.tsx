"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Heart, Plus, UserRound } from "lucide-react";

import type { UserProfile } from "@/lib/dashboard-api";
import OverviewRequestsTable from "./OverviewRequestsTable";

interface DonorOverviewProps {
  user: UserProfile | null;
}

export default function DonorOverview({ user }: DonorOverviewProps) {
  const donorName = user?.name?.trim() || "there";

  return (
    <div className="w-full">
      {/* Welcome section */}
      <section className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div>
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-400">
            YOUR DASHBOARD
          </p>

          <h1 className="text-3xl font-medium tracking-tight text-[#252525] sm:text-[40px]">
            Good morning, {donorName}
            <span className="ml-2 text-[#D8B98A]">✳</span>
          </h1>

          <p className="mt-3 text-sm text-gray-500 sm:text-[15px]">
            Here&apos;s what&apos;s happening in your blood donation community.
          </p>
        </div>

        <Link
          href="/dashboard/donor/create-request"
          className="inline-flex h-[54px] shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-[#C90019] px-7 text-sm font-bold text-white shadow-sm transition hover:bg-[#A90017]"
        >
          <Plus size={18} />
          New request
        </Link>
      </section>

      {/* Main content */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_290px]">
        {/* Recent requests — hidden when the donor has none */}
        <div className="min-w-0">
          <OverviewRequestsTable role="donor" />
        </div>

        {/* Quick actions */}
        <aside className="h-fit rounded-xl border border-[#EEEEEE] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.025)]">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[2px] text-gray-400">
            QUICK ACTIONS
          </p>

          <h2 className="mb-5 text-xl font-medium text-[#252525]">
            Make a difference
          </h2>

          <div>
            <QuickAction
              icon={<Heart size={20} />}
              title="Browse requests"
              description="Find someone who needs you"
              href="/donation-requests"
              color="pink"
            />

            <QuickAction
              icon={<UserRound size={20} />}
              title="Update profile"
              description="Keep your details up to date"
              href="/dashboard/donor/profile"
              color="blue"
            />
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#FFF5F5] p-4">
            <span className="mt-0.5 text-lg text-[#C90019]">✦</span>

            <p className="text-xs leading-5 text-gray-500">
              One donation can help save up to three lives.
            </p>
          </div>
        </aside>
      </div>

      <div className="mt-8 text-left">
        <Link
          href="/dashboard/my-donation-requests"
          className="inline-flex h-[48px] items-center justify-center gap-2 rounded-xl border border-[#E5E1E7] bg-white px-6 text-sm font-semibold text-[#333333] shadow-sm transition hover:border-[#C90019] hover:text-[#C90019]"
        >
          View My All Requests
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}

function QuickAction({
  icon,
  title,
  description,
  href,
  color,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
  color: "pink" | "blue";
}) {
  const colors = {
    pink: "bg-[#FFF0F1] text-[#C90019]",
    blue: "bg-[#EFF5F8] text-[#62879D]",
  };

  return (
    <Link
      href={href}
      className="group flex items-center gap-3 border-b border-gray-100 py-4 last:border-0"
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${colors[color]}`}
      >
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-xs font-semibold text-[#333333]">{title}</h3>

        <p className="mt-1 text-[10px] leading-4 text-gray-400">
          {description}
        </p>
      </div>

      <ArrowRight
        size={16}
        className="shrink-0 text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#C90019]"
      />
    </Link>
  );
}
