"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { LoaderCircle, X } from "lucide-react";

import {
  apiRequest,
  getInitials,
  runInEffect,
  type NormalRole,
  type UserProfile,
  type UserRole,
  type UserStatus,
} from "@/lib/dashboard-api";

const FILTERS: Array<{ key: "all" | UserStatus; label: string }> = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "blocked", label: "Blocked" },
];

type PendingAction =
  | {
      type: "role";
      user: UserProfile;
      mode: "assign" | "remove";
      role: "admin" | "volunteer" | "donor";
      title: string;
      description: string;
    }
  | {
      type: "status";
      user: UserProfile;
      status: UserStatus;
      title: string;
      description: string;
    };

const roleLabel = (role: UserRole | null | undefined): string => {
  const value = typeof role === "string" && role ? role : "unknown";
  return value.charAt(0).toUpperCase() + value.slice(1);
};

const restoredRole = (user: UserProfile): NormalRole =>
  user.baseRole === "volunteer" ? "volunteer" : "donor";

/** Admin All Users page — Community users design (requirements §10.2 + client spec). */
export default function UsersWorkspace({ currentUserId }: { currentUserId: string }) {
  const [filter, setFilter] = useState<"all" | UserStatus>("all");
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState<PendingAction | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiRequest<UserProfile[]>("/api/v1/users");
      setUsers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load users.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    runInEffect(load);
  }, [load]);

  const visibleUsers = useMemo(
    () => (filter === "all" ? users : users.filter((user) => user.status === filter)),
    [users, filter],
  );

  const counts = useMemo(
    () => ({
      all: users.length,
      active: users.filter((user) => user.status === "active").length,
      blocked: users.filter((user) => user.status === "blocked").length,
    }),
    [users],
  );

  const openRoleConfirm = (action: Omit<Extract<PendingAction, { type: "role" }>, "type">) => {
    setError("");
    setNotice("");
    setPending({ ...action, type: "role" });
  };

  const openStatusConfirm = (user: UserProfile) => {
    const next = user.status === "active" ? "blocked" : "active";
    setError("");
    setNotice("");
    setPending({
      type: "status",
      user,
      status: next,
      title: next === "blocked" ? "Block user" : "Unblock user",
      description:
        next === "blocked"
          ? `Block ${user.name}? They will not be able to log in or access protected features.`
          : `Unblock ${user.name} and restore access to their account?`,
    });
  };

  const confirmAction = async () => {
    if (!pending) return;
    const { user } = pending;
    setBusyId(user.id);
    setError("");
    setNotice("");
    try {
      if (pending.type === "status") {
        await apiRequest(`/api/v1/users/${user.id}/status`, {
          method: "PATCH",
          body: JSON.stringify({ status: pending.status }),
        });
        setNotice(`${user.name} is now ${pending.status}.`);
      } else {
        const body =
          pending.mode === "assign" ? { role: pending.role } : { removeRole: pending.role };
        await apiRequest(`/api/v1/users/${user.id}/role`, {
          method: "PATCH",
          body: JSON.stringify(body),
        });
        setNotice(
          pending.mode === "assign"
            ? `${user.name} is now ${roleLabel(pending.role as UserRole)}.`
            : `${user.name}'s ${pending.role} role was removed; returned to ${restoredRole(user)}.`,
        );
      }
      setPending(null);
      await load();
    } catch (err) {
      setPending(null);
      setError(err instanceof Error ? err.message : "Unable to update user.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      {/* Page heading */}
      <div className="mb-9">
        <p className="mb-3.5 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-400">
          People powering change
        </p>
        <h1 className="text-[32px] font-medium tracking-tight text-[#252525] sm:text-[38px]">
          Community users
        </h1>
        <p className="mt-3 text-[14px] text-gray-500 sm:text-[15px]">
          Manage roles and access for your blood donation community.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}
      {notice && (
        <div
          role="status"
          className="mb-5 rounded-lg border border-[#DCFCE7] bg-[#F0FAF3] px-4 py-3 text-sm text-[#15803D]"
        >
          {notice}
        </div>
      )}

      {/* Content card */}
      <section className="rounded-xl border border-[#EEEEEE] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
        {/* Filter tabs + count */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-7">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Filter users by status">
            {FILTERS.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.key)}
                  className={`rounded-md px-3.5 py-2 text-xs transition ${
                    active
                      ? "bg-[#FFF0F1] font-semibold text-[#C90019]"
                      : "font-medium text-gray-500 hover:bg-gray-50 hover:text-[#333333]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-medium text-gray-400" aria-live="polite">
            {loading
              ? "Loading..."
              : `${visibleUsers.length} ${visibleUsers.length === 1 ? "person" : "people"}`}
          </span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 px-5 py-16 text-sm text-gray-500">
            <LoaderCircle size={20} className="animate-spin text-[#C90019]" />
            Loading community users...
          </div>
        ) : visibleUsers.length === 0 ? (
          <p className="px-5 py-16 text-center text-sm text-gray-400">
            {counts.all === 0
              ? "No registered users yet."
              : `No ${filter} users found.`}
          </p>
        ) : (
          <div className="overflow-x-auto px-5 pb-5 sm:px-7 sm:pb-7">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="bg-[#FAF9F7] text-[11px] font-semibold text-gray-400">
                  <th className="w-[32%] whitespace-nowrap rounded-l-md px-5 py-3.5">Person</th>
                  <th className="w-[14%] whitespace-nowrap px-4 py-3.5">Blood group</th>
                  <th className="w-[12%] whitespace-nowrap px-4 py-3.5">Role</th>
                  <th className="w-[12%] whitespace-nowrap px-4 py-3.5">Status</th>
                  <th className="whitespace-nowrap rounded-r-md px-5 py-3.5">Manage access</th>
                </tr>
              </thead>
              <tbody>
                {visibleUsers.map((user) => {
                  const isSelf = user.id === currentUserId;
                  const busy = busyId === user.id;
                  const isAdmin = user.role === "admin";

                  return (
                    <tr
                      key={user.id}
                      className="border-b border-[#F2F0ED] last:border-b-0"
                    >
                      {/* Person */}
                      <td className="px-5 py-6">
                        <div className="flex items-center gap-3.5">
                          {user.avatar ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={user.avatar}
                              alt={user.name}
                              className="h-10 w-10 shrink-0 rounded-full object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7EDE2] text-xs font-bold text-[#8C6E54]">
                              {getInitials(user.name)}
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="flex items-center gap-2 text-[13px] font-bold text-[#252525]">
                              <span className="truncate">{user.name}</span>
                              {isSelf && (
                                <span className="rounded-full bg-[#FFF0F1] px-2 py-0.5 text-[10px] font-semibold text-[#C90019]">
                                  You
                                </span>
                              )}
                            </p>
                            <p className="mt-1 truncate text-[11px] text-gray-400">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Blood group */}
                      <td className="px-4 py-6">
                        {user.bloodGroup ? (
                          <span className="inline-flex min-w-[48px] items-center justify-center rounded-md bg-[#FFF0F1] px-3 py-1.5 text-xs font-bold text-[#C90019]">
                            {user.bloodGroup}
                          </span>
                        ) : (
                          <span className="inline-flex min-w-[48px] items-center justify-center rounded-md bg-[#F3F3F0] px-3 py-1.5 text-xs font-medium text-gray-400">
                            —
                          </span>
                        )}
                      </td>

                      {/* Role */}
                      <td className="px-4 py-6">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1.5 text-[11px] font-medium ${
                            isAdmin
                              ? "bg-[#FFF0F1] text-[#C90019]"
                              : "bg-[#F3F3F0] text-[#6B6B6B]"
                          }`}
                        >
                          {roleLabel(user.role)}
                        </span>
                        {isAdmin && (
                          <p className="mt-1.5 text-[10px] text-gray-400">
                            Normal: {roleLabel(restoredRole(user))}
                          </p>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-6">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium ${
                            user.status === "active"
                              ? "bg-[#E8F5EE] text-[#2F855A]"
                              : "bg-[#FDEEEE] text-[#C53030]"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              user.status === "active" ? "bg-[#38A169]" : "bg-[#C53030]"
                            }`}
                          />
                          {user.status}
                        </span>
                      </td>

                      {/* Manage access */}
                      <td className="px-5 py-6">
                        {isSelf ? (
                          <span className="text-[11px] text-gray-400">
                            Own access protected
                          </span>
                        ) : (
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium">
                            {user.role === "donor" && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() =>
                                  openRoleConfirm({
                                    user,
                                    mode: "assign",
                                    role: "volunteer",
                                    title: "Make volunteer",
                                    description: `Assign the volunteer role to ${user.name}?`,
                                  })
                                }
                                className="text-gray-600 transition hover:text-[#C90019] disabled:opacity-50"
                              >
                                Make volunteer
                              </button>
                            )}

                            {user.role === "volunteer" && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() =>
                                  openRoleConfirm({
                                    user,
                                    mode: "assign",
                                    role: "donor",
                                    title: "Make donor",
                                    description: `Return ${user.name} to the donor role?`,
                                  })
                                }
                                className="text-gray-600 transition hover:text-[#C90019] disabled:opacity-50"
                              >
                                Make donor
                              </button>
                            )}

                            {user.role !== "admin" && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() =>
                                  openRoleConfirm({
                                    user,
                                    mode: "assign",
                                    role: "admin",
                                    title: "Make admin",
                                    description: `Promote ${user.name} to Admin? Their normal role (${roleLabel(restoredRole(user))}) will be preserved if Admin access is removed later.`,
                                  })
                                }
                                className="text-gray-600 transition hover:text-[#C90019] disabled:opacity-50"
                              >
                                Make admin
                              </button>
                            )}

                            {user.role === "admin" && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() =>
                                  openRoleConfirm({
                                    user,
                                    mode: "remove",
                                    role: "admin",
                                    title: "Remove admin",
                                    description: `Remove Admin access from ${user.name} and return them to their normal ${roleLabel(restoredRole(user))} role?`,
                                  })
                                }
                                className="font-semibold text-[#C90019] transition hover:text-[#A90019] disabled:opacity-50"
                              >
                                Remove admin
                              </button>
                            )}

                            {!isAdmin && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => openStatusConfirm(user)}
                                className="font-semibold text-[#C90019] transition hover:text-[#A90019] disabled:opacity-50"
                              >
                                {user.status === "active" ? "Block" : "Unblock"}
                              </button>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Confirmation dialog */}
      {pending && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-[440px] rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-4">
              <h2 className="text-lg font-semibold text-[#252525]">{pending.title}</h2>
              <button
                type="button"
                onClick={() => setPending(null)}
                aria-label="Close dialog"
                className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-sm text-gray-600">{pending.description}</p>
            <p className="mt-3 text-xs text-gray-400">{pending.user.email}</p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setPending(null)}
                className="h-10 rounded-lg border border-gray-200 px-4 text-xs font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busyId === pending.user.id}
                onClick={() => void confirmAction()}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#C90019] px-5 text-xs font-bold text-white hover:brightness-95 disabled:opacity-60"
              >
                {busyId === pending.user.id && (
                  <LoaderCircle size={14} className="animate-spin" />
                )}
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
