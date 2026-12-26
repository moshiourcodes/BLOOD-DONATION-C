"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  UserRound,
  LogOut,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

export default function NavbarProfile() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Loading state
  if (isPending) {
    return <div className="h-11 w-36 animate-pulse rounded-full bg-gray-100" />;
  }

  // Logged-out state
  if (!session?.user) {
    return (
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <Link
          href="/sign-in"
          className="rounded-full border border-[#C90019] px-4 py-2.5 text-sm font-semibold text-[#C90019] transition hover:bg-[#FFF0F1]"
        >
          Sign In
        </Link>

        <Link
          href="/sign-up"
          className="flex items-center gap-2 rounded-full bg-[#C90019] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A80015]"
        >
          <UserRound size={17} />
          <span className="hidden sm:inline">Join as a Donor</span>
          <span className="sm:hidden">Join</span>
        </Link>
      </div>
    );
  }

  // Authenticated user
  const user = session.user as typeof session.user & {
    role?: string;
    image?: string | null;
  };

  const role = user.role?.toLowerCase() || "donor";

  const roleLabels: Record<string, string> = {
    donor: "Donor",
    volunteer: "Volunteer",
    admin: "Admin",
  };

  // Role-based routes
  const roleRoutes: Record<string, { dashboard: string; profile: string }> = {
    donor: {
      dashboard: "/dashboard/donor",
      profile: "/dashboard/donor/profile",
    },
    volunteer: {
      dashboard: "/dashboard/volunteer",
      profile: "/dashboard/volunteer/profile",
    },
    admin: {
      dashboard: "/dashboard/admin",
      profile: "/dashboard/admin/profile",
    },
  };

  const currentRoutes = roleRoutes[role] || roleRoutes.donor;

  // User initials
  const initials =
    user.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join("")
      .toUpperCase() || "U";

  // Sign out
  const handleSignOut = async () => {
    if (loading) return;

    setLoading(true);

    try {
      await authClient.signOut();

      setOpen(false);
      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Sign out failed:", error);
      setLoading(false);
    }
  };

  return (
    <div ref={menuRef} className="relative z-50 shrink-0">
      {/* Profile Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Open profile menu"
        className="flex items-center gap-2.5 rounded-full border border-[#F2DADD] bg-white px-2.5 py-1.5 transition hover:border-[#C90019] hover:bg-[#FFF0F1]"
      >
        {user.image ? (
          <img
            src={user.image}
            alt={user.name || "Profile"}
            className="h-10 w-10 rounded-full border border-[#C90019]/20 object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C90019] text-sm font-bold text-white">
            {initials}
          </div>
        )}

        <div className="hidden min-w-0 text-left sm:block">
          <p className="max-w-32 truncate text-sm font-semibold text-[#171717]">
            {user.name || "User"}
          </p>

          <p className="text-xs text-gray-500">{roleLabels[role] || "Donor"}</p>
        </div>

        {open ? (
          <ChevronUp size={18} className="text-[#C90019]" />
        ) : (
          <ChevronDown size={18} className="text-gray-600" />
        )}
      </button>

      {/* Profile Dropdown */}
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-3 w-80 max-w-[calc(100vw-24px)] overflow-hidden rounded-[24px] border border-[#F2DADD] bg-white text-[#171717] shadow-[0_12px_40px_rgba(0,0,0,0.14)]"
        >
          {/* User Information */}
          <div className="border-b border-[#F2E5E7] px-6 py-6">
            <h3 className="truncate text-lg font-semibold text-[#171717]">
              {user.name || "User"}
            </h3>

            <p className="mt-1 truncate text-sm text-gray-500">{user.email}</p>

            {/* Dynamic Role Badge */}
            <span className="mt-4 inline-flex rounded-full border border-[#C90019]/20 bg-[#FFF0F1] px-4 py-1.5 text-sm font-semibold capitalize text-[#C90019]">
              {roleLabels[role] || "Donor"}
            </span>
          </div>

          {/* Dashboard and Update Profile */}
          <div className="border-b border-[#F2E5E7] py-2">
            <Link
              href={currentRoutes.dashboard}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-4 px-6 py-4 text-base font-medium text-[#171717] transition hover:bg-[#FFF0F1] hover:text-[#C90019]"
            >
              <LayoutDashboard size={22} className="text-[#C90019]" />
              Dashboard
            </Link>

            <Link
              href={currentRoutes.profile}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-4 px-6 py-4 text-base font-medium text-[#171717] transition hover:bg-[#FFF0F1] hover:text-[#C90019]"
            >
              <UserRound size={22} className="text-gray-600" />
              Update Profile
            </Link>
          </div>

          {/* Sign Out */}
          <div className="py-2">
            <button
              type="button"
              role="menuitem"
              disabled={loading}
              onClick={handleSignOut}
              className="flex w-full items-center gap-4 px-6 py-4 text-base font-semibold text-[#C90019] transition hover:bg-[#FFF0F1] disabled:opacity-50"
            >
              <LogOut size={22} />

              {loading ? "Signing out..." : "Sign Out"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
