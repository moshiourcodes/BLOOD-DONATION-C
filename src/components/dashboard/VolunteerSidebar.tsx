"use client";

import {
  Heart,
  LayoutDashboard,
  Plus,
  UserRound,
  Wallet,
} from "lucide-react";

import SidebarBase, { type SidebarNavItem } from "./SidebarBase";

/** Volunteer-only navigation. Never rendered for donor or admin roles. */
export const VOLUNTEER_NAVIGATION: readonly SidebarNavItem[] = [
  { label: "Overview", href: "/dashboard/volunteer", icon: LayoutDashboard },
  { label: "All requests", href: "/dashboard/volunteer/requests", icon: Heart },
  { label: "Create request", href: "/dashboard/volunteer/create-request", icon: Plus },
  { label: "My profile", href: "/dashboard/volunteer/profile", icon: UserRound },
  { label: "Funding", href: "/dashboard/volunteer/funding", icon: Wallet },
];

interface VolunteerSidebarProps {
  activePath: string;
  userName: string;
  open: boolean;
  onClose: () => void;
  onLogout: () => void;
  loggingOut: boolean;
}

export default function VolunteerSidebar(props: VolunteerSidebarProps) {
  return (
    <SidebarBase
      {...props}
      navigation={VOLUNTEER_NAVIGATION}
      accountLabel="Volunteer Account"
    />
  );
}
