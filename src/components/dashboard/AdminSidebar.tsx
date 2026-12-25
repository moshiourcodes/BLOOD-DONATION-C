"use client";

import {
  Heart,
  LayoutDashboard,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";

import SidebarBase, { type SidebarNavItem } from "./SidebarBase";

/** Admin-only navigation. Never rendered for donor or volunteer roles. */
export const ADMIN_NAVIGATION: readonly SidebarNavItem[] = [
  { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
  { label: "All users", href: "/dashboard/admin/users", icon: Users },
  { label: "All donation requests", href: "/dashboard/admin/requests", icon: Heart },
  { label: "Funding", href: "/dashboard/admin/funding", icon: Wallet },
  { label: "My profile", href: "/dashboard/admin/profile", icon: UserRound },
];

interface AdminSidebarProps {
  activePath: string;
  userName: string;
  open: boolean;
  onClose: () => void;
  onLogout: () => void;
  loggingOut: boolean;
}

export default function AdminSidebar(props: AdminSidebarProps) {
  return (
    <SidebarBase
      {...props}
      navigation={ADMIN_NAVIGATION}
      accountLabel="Admin Account"
    />
  );
}
