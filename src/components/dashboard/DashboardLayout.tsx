"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LoaderCircle, Menu } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { getInitials, type UserRole } from "@/lib/dashboard-api";
import AdminSidebar from "./AdminSidebar";
import DonorSidebar from "./DonorSidebar";
import VolunteerSidebar from "./VolunteerSidebar";

const HOME_BY_ROLE: Record<UserRole, string> = {
  donor: "/dashboard/donor",
  volunteer: "/dashboard/volunteer",
  admin: "/dashboard/admin",
};

const WORKSPACE_BY_ROLE: Record<UserRole, string> = {
  donor: "Donor Workspace",
  volunteer: "Volunteer Workspace",
  admin: "Admin Workspace",
};

interface DashboardLayoutProps {
  role: UserRole;
  children: ReactNode;
}

/**
 * Single dashboard shell that mounts only the sidebar belonging to the
 * authenticated role, and guards every page in that role's workspace.
 */
export default function DashboardLayout({ role, children }: DashboardLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  const sessionRole = session?.user?.role;
  const authenticated = Boolean(session?.user);
  const allowed = authenticated && sessionRole === role;

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    if (isPending) return;

    if (!authenticated) {
      router.replace(`/sign-in?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    if (sessionRole && sessionRole !== role) {
      const target =
        typeof sessionRole === "string" && sessionRole in HOME_BY_ROLE
          ? (HOME_BY_ROLE[sessionRole as UserRole] ?? "/")
          : "/";
      router.replace(target);
    }
  }, [isPending, authenticated, sessionRole, role, pathname, router]);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await authClient.signOut();
      router.replace("/sign-in");
      router.refresh();
    } catch {
      setLoggingOut(false);
    }
  };

  if (isPending || !allowed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F8F7] px-4">
        <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-6 py-5 shadow-sm">
          <LoaderCircle size={22} className="animate-spin text-[#C90019]" />
          <p className="text-sm font-medium text-gray-600">
            {isPending ? "Checking your session..." : "Redirecting..."}
          </p>
        </div>
      </main>
    );
  }

  const userName = session?.user?.name || "User";
  const initials = getInitials(userName);
  const sidebarProps = {
    activePath: pathname,
    userName,
    open: sidebarOpen,
    onClose: () => setSidebarOpen(false),
    onLogout: handleLogout,
    loggingOut,
  };

  return (
    <div className="min-h-screen bg-[#F8F8F7] text-[#252525]">
      {role === "donor" && <DonorSidebar {...sidebarProps} />}
      {role === "volunteer" && <VolunteerSidebar {...sidebarProps} />}
      {role === "admin" && <AdminSidebar {...sidebarProps} />}

      <main className="min-h-screen lg:ml-[280px]">
        <header className="flex h-[76px] items-center justify-between border-b border-[#EEEEEE] bg-white px-5 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
          >
            <Menu size={23} />
          </button>

          <div className="hidden text-sm font-medium text-gray-400 sm:block">
            {WORKSPACE_BY_ROLE[role]}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF0F1] text-sm font-bold text-[#C90019]">
              {initials}
            </div>
            <span className="hidden text-sm font-semibold text-gray-700 sm:block">
              {userName}
            </span>
          </div>
        </header>

        <section className="mx-auto max-w-[1450px] px-5 py-9 sm:px-8 sm:py-12 lg:px-12">
          {children}
        </section>
      </main>
    </div>
  );
}
