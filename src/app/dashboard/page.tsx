"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";

import { authClient } from "@/lib/auth-client";

const HOME_BY_ROLE: Record<string, string> = {
  donor: "/dashboard/donor",
  volunteer: "/dashboard/volunteer",
  admin: "/dashboard/admin",
};

/** Redirect `/dashboard` to the authenticated user's role-specific dashboard. */
export default function DashboardEntryPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) {
      router.replace("/sign-in?redirect=%2Fdashboard");
      return;
    }
    const role = session.user.role;
    router.replace(
      typeof role === "string" ? (HOME_BY_ROLE[role] ?? "/") : "/",
    );
  }, [isPending, session, router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F8F7]">
      <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-6 py-5 shadow-sm">
        <LoaderCircle size={22} className="animate-spin text-[#C90019]" />
        <p className="text-sm font-medium text-gray-600">
          Checking your session...
        </p>
      </div>
    </main>
  );
}
