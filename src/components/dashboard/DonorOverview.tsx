// "use client";

// import { useCallback, useEffect, useState, type ReactNode } from "react";
// import Link from "next/link";
// import { ArrowRight, Heart, LoaderCircle, Plus, UserRound } from "lucide-react";

// import {
//   apiRequest,
//   runInEffect,
//   type DonationRequest,
//   type PaginatedRequests,
//   type UserProfile,
// } from "@/lib/dashboard-api";
// import RequestTable from "./RequestTable";

// /** Donor dashboard home (requirements §9.1): reference two-column layout. */
// export default function DonorOverview({ user }: { user: UserProfile | null }) {
//   const [recent, setRecent] = useState<DonationRequest[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const load = useCallback(async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const data = await apiRequest<PaginatedRequests<DonationRequest>>(
//         "/api/v1/donation-requests/my-requests?limit=3",
//       );
//       setRecent(data.requests);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Unable to load requests.");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     runInEffect(load);
//   }, [load]);

//   const name = user?.name || "there";

//   return (
//     <div>
//       {/* Welcome section */}
//       <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
//         <div>
//           <p className="mb-4 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-400">
//             Your dashboard
//           </p>
//           <h1 className="text-[30px] font-medium tracking-tight text-[#252525] sm:text-[38px]">
//             Good morning, {name.split(" ")[0]}{" "}
//             <span className="text-[#D8B98A]">✳</span>
//           </h1>
//           <p className="mt-3 text-[14px] text-gray-500 sm:text-[15px]">
//             Here&apos;s what&apos;s happening in your blood donation community.
//           </p>
//         </div>

//         <Link
//           href="/dashboard/donor/create-request"
//           className="inline-flex h-[54px] items-center justify-center gap-2 self-start rounded-xl bg-[#C90019] px-7 text-sm font-bold text-white shadow-sm transition hover:bg-[#B90019] active:scale-[0.98]"
//         >
//           <Plus size={18} />
//           New request
//         </Link>
//       </div>

//       {error && (
//         <div
//           role="alert"
//           className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
//         >
//           {error}
//         </div>
//       )}

//       {/* Two-column layout */}
//       <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_310px]">
//         {/* Left: Your activity / recent requests */}
//         <div className="min-w-0">
//           {loading ? (
//             <div className="flex items-center gap-3 rounded-xl border border-[#EEEEEE] bg-white px-6 py-12 text-sm text-gray-500 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
//               <LoaderCircle size={20} className="animate-spin text-[#C90019]" />
//               Loading recent requests...
//             </div>
//           ) : (
//             <RequestTable
//               requests={recent}
//               role="donor"
//               onChanged={() => void load()}
//               eyebrow="Your activity"
//               title="Your recent requests"
//               emptyText="You haven't created any donation requests yet."
//               emptyAction={
//                 <Link
//                   href="/dashboard/donor/create-request"
//                   className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#C90019] px-5 text-xs font-bold text-white hover:brightness-95"
//                 >
//                   <Plus size={15} /> New request
//                 </Link>
//               }
//               headerAction={
//                 <Link
//                   href="/dashboard/donor/requests"
//                   className="inline-flex items-center gap-1 text-xs font-semibold text-[#C90019] transition hover:text-[#B90019]"
//                 >
//                   View all <ArrowRight size={14} />
//                 </Link>
//               }
//             />
//           )}
//         </div>

//         {/* Right: Quick actions */}
//         <aside className="h-fit rounded-xl border border-[#EEEEEE] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
//           <p className="mb-3 text-[11px] font-bold uppercase tracking-[2px] text-gray-400">
//             Quick actions
//           </p>
//           <h2 className="mb-5 text-[20px] font-medium text-[#252525]">
//             Make a difference
//           </h2>

//           <div className="space-y-1">
//             <QuickAction
//               icon={<Heart size={19} />}
//               title="Browse requests"
//               description="Find someone who needs you"
//               href="/all-donation-requests"
//               color="pink"
//             />
//             <QuickAction
//               icon={<UserRound size={19} />}
//               title="Update profile"
//               description="Keep your details up to date"
//               href="/dashboard/donor/profile"
//               color="blue"
//             />
//           </div>

//           <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#FFF5F3] p-4">
//             <span className="mt-0.5 text-lg text-[#C90019]">✦</span>
//             <p className="text-[11px] leading-5 text-gray-500">
//               One donation can help save up to three lives.
//             </p>
//           </div>
//         </aside>
//       </div>
//     </div>
//   );
// }

// function QuickAction({
//   icon,
//   title,
//   description,
//   href,
//   color,
// }: {
//   icon: ReactNode;
//   title: string;
//   description: string;
//   href: string;
//   color: "pink" | "blue";
// }) {
//   const colors = {
//     pink: "bg-[#FFF0F1] text-[#C90019]",
//     blue: "bg-[#EFF5F8] text-[#62879D]",
//   };
//   return (
//     <Link
//       href={href}
//       className="group flex items-center gap-3 border-b border-gray-100 py-4 last:border-0"
//     >
//       <div
//         className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${colors[color]}`}
//       >
//         {icon}
//       </div>
//       <div className="min-w-0 flex-1">
//         <h3 className="text-xs font-semibold text-[#333333]">{title}</h3>
//         <p className="mt-1 text-[10px] leading-4 text-gray-400">{description}</p>
//       </div>
//       <ArrowRight
//         size={15}
//         className="shrink-0 text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#C90019]"
//       />
//     </Link>
//   );
// }















"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  LoaderCircle,
  Plus,
  UserRound,
} from "lucide-react";
import { useRouter } from "next/navigation";

import {
  fetchOwnDonationRequests,
  runInEffect,
  type DonationRequest,
  type UserProfile,
} from "@/lib/dashboard-api";

import RequestTable from "./RequestTable";

interface DonorOverviewProps {
  user: UserProfile | null;
}

export default function DonorOverview({ user }: DonorOverviewProps) {
  const router = useRouter();
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadRequests = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetchOwnDonationRequests(1, 3);

      const latestRequests = [...response.requests]
        .sort((a, b) => {
          return (
            new Date(b.createdAt || b.donationDate).getTime() -
            new Date(a.createdAt || a.donationDate).getTime()
          );
        })
        .slice(0, 3);

      setRequests(latestRequests);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your recent requests."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    runInEffect(loadRequests);
  }, [loadRequests]);

  const donorName = user?.name?.trim() || "there";
  const showRecentSection = loading || Boolean(error) || requests.length > 0;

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
      <div
        className={`grid grid-cols-1 items-start gap-6 ${
          showRecentSection ? "xl:grid-cols-[minmax(0,1fr)_290px]" : "max-w-md"
        }`}
      >
        {/* Recent requests — hidden when the donor has no requests */}
        {showRecentSection && (
          <section className="min-w-0 rounded-xl border border-[#EEEEEE] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.025)] sm:p-7">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[2px] text-gray-400">
                  YOUR ACTIVITY
                </p>

                <h2 className="text-xl font-medium text-[#252525]">
                  Your recent requests
                </h2>
              </div>

              <Link
                href="/dashboard/my-donation-requests"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-gray-500 transition hover:text-[#C90019]"
              >
                View all <ArrowRight size={14} />
              </Link>
            </div>

            {loading ? (
              <div className="flex min-h-48 items-center justify-center gap-3 text-sm text-gray-500">
                <LoaderCircle
                  size={20}
                  className="animate-spin text-[#C90019]"
                />
                Loading recent requests...
              </div>
            ) : error ? (
              <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-center">
                <p role="alert" className="text-sm text-red-600">{error}</p>

                <button
                  type="button"
                  onClick={() => void loadRequests()}
                  className="rounded-lg bg-[#FFF0F1] px-4 py-2 text-sm font-semibold text-[#B90019]"
                >
                  Try again
                </button>
              </div>
            ) : (
              <RequestTable
                requests={requests}
                role="donor"
                onChanged={() => void loadRequests()}
                onView={(request) =>
                  router.push(`/dashboard/donor/requests/${request.id}`)
                }
                showHeader={false}
                emptyText="You haven't created any donation requests yet."
              />
            )}
          </section>
        )}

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

      <div className={`mt-8 ${showRecentSection ? "text-center" : "text-left"}`}>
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
        <h3 className="text-xs font-semibold text-[#333333]">
          {title}
        </h3>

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
