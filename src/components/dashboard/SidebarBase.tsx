"use client";

import Link from "next/link";
import { Droplet, LifeBuoy, LoaderCircle, LogOut, X } from "lucide-react";

import { getInitials } from "@/lib/dashboard-api";

export interface SidebarNavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
}

interface SidebarBaseProps {
  navigation: readonly SidebarNavItem[];
  activePath: string;
  userName: string;
  accountLabel: string;
  open: boolean;
  onClose: () => void;
  onLogout: () => void;
  loggingOut: boolean;
}

/** Shared visual shell for the three role-specific sidebars. */
export default function SidebarBase({
  navigation,
  activePath,
  userName,
  accountLabel,
  open,
  onClose,
  onLogout,
  loggingOut,
}: SidebarBaseProps) {
  const initials = getInitials(userName);

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-[#EEEEEE] bg-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-[76px] items-center justify-between border-b border-gray-100 px-7">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C90019] text-white">
              <Droplet size={23} fill="white" />
            </div>
            <span className="text-[21px] font-bold tracking-tight text-[#252525]">
              blood<span className="text-[#C90019]">bondu</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-5 py-8">
          <p className="mb-6 px-3 text-[11px] font-bold uppercase tracking-[2px] text-gray-400">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = item.href === activePath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex h-[49px] items-center gap-4 rounded-lg px-4 text-[14px] font-medium transition-all ${
                    active
                      ? "bg-[#FFF0F1] font-semibold text-[#A90019]"
                      : "text-[#777777] hover:bg-gray-50 hover:text-[#C90019]"
                  }`}
                >
                  <Icon size={19} strokeWidth={1.7} />
                  <span className="flex-1">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Help card */}
        <div className="mx-5 mb-5 rounded-xl bg-[#F8F7F4] p-5">
          <div className="mb-3 flex items-center gap-2">
            <LifeBuoy size={17} className="text-[#C90019]" />
            <h3 className="text-[13px] font-bold text-[#333333]">Need a hand?</h3>
          </div>
          <p className="text-[12px] leading-5 text-gray-500">
            Our team is here to help you make a difference.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center gap-1 text-[12px] font-semibold text-[#C90019]"
          >
            Ask our assistant <span aria-hidden>→</span>
          </Link>
        </div>

        {/* Account section */}
        <div className="border-t border-gray-100 px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-[#F0F0EF] text-sm font-semibold text-gray-600">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-bold text-[#333333]">{userName}</p>
              <p className="mt-1 text-[11px] text-gray-400">{accountLabel}</p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              disabled={loggingOut}
              title="Logout"
              aria-label="Logout"
              className="rounded-lg p-2 text-gray-400 transition hover:bg-[#FFF0F1] hover:text-[#C90019] disabled:opacity-50"
            >
              {loggingOut ? (
                <LoaderCircle size={18} className="animate-spin" />
              ) : (
                <LogOut size={18} />
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
