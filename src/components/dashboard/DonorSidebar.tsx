"use client";

import {
  Heart,
  LayoutDashboard,
  Plus,
  UserRound,
  Wallet,
} from "lucide-react";

import SidebarBase, { type SidebarNavItem } from "./SidebarBase";

/** Donor-only navigation. Never rendered for volunteer or admin roles. */
export const DONOR_NAVIGATION: readonly SidebarNavItem[] = [
  { label: "Overview", href: "/dashboard/donor", icon: LayoutDashboard },
  { label: "My requests", href: "/dashboard/donor/requests", icon: Heart },
  { label: "Create request", href: "/dashboard/donor/create-request", icon: Plus },
  { label: "My profile", href: "/dashboard/donor/profile", icon: UserRound },
  { label: "Funding", href: "/dashboard/donor/funding", icon: Wallet },
];

interface DonorSidebarProps {
  activePath: string;
  userName: string;
  open: boolean;
  onClose: () => void;
  onLogout: () => void;
  loggingOut: boolean;
}

export default function DonorSidebar(props: DonorSidebarProps) {
  return (
    <SidebarBase
      {...props}
      navigation={DONOR_NAVIGATION}
      accountLabel="Donor Account"
    />
  );
}







