"use client";

import { useCallback, useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";

import {
  apiRequest,
  getInitials,
  runInEffect,
  type UserProfile,
  type UserStatus,
} from "@/lib/dashboard-api";

const STATUS_OPTIONS: Array<"all" | UserStatus> = ["all", "active", "blocked"];

/** Admin All Users page (requirements §10.2). */
export default function UsersWorkspace({ currentUserId }: { currentUserId: string }) {
  const [status, setStatus] = useState<"all" | UserStatus>("all");
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const query = status === "all" ? "" : `?status=${status}`;
      const data = await apiRequest<UserProfile[]>(`/api/v1/users${query}`);
      setUsers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load users.");
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    runInEffect(load);
  }, [load]);

  const act = async (id: string, path: string, body: Record<string, string>) => {
    setBusyId(id);
    setError("");
    try {
      await apiRequest(`/api/v1/users/${id}/${path}`, {
        method: "PATCH",
        body: JSON.stringify(body),
      });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update user.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-400">
            Administration
          </p>
          <h1 className="text-[32px] font-medium tracking-tight text-[#222222] sm:text-[38px]">
            All users
          </h1>
          <p className="mt-3 text-[14px] text-gray-500 sm:text-[15px]">
            Block or unblock accounts and assign volunteer or admin roles.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {STATUS_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setStatus(option)}
              className={`h-9 rounded-lg px-3.5 text-xs font-semibold capitalize transition ${
                status === option
                  ? "bg-[#C90019] text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-[#C90019]/40 hover:text-[#C90019]"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <section className="rounded-xl border border-[#EEEEEE] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)] sm:p-7">
        <h2 className="mb-5 text-[21px] font-medium text-[#252525]">Registered users</h2>

        {loading ? (
          <div className="flex items-center gap-3 py-10 text-sm text-gray-500">
            <LoaderCircle size={20} className="animate-spin text-[#C90019]" />
            Loading users...
          </div>
        ) : users.length === 0 ? (
          <p className="py-10 text-center text-sm text-gray-400">No users found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] border-collapse text-left">
              <thead>
                <tr className="bg-[#FAF9F7] text-[11px] font-semibold text-gray-400">
                  <th className="px-3 py-4">User</th>
                  <th className="px-3 py-4">Email</th>
                  <th className="px-3 py-4">Role</th>
                  <th className="px-3 py-4">Status</th>
                  <th className="px-3 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => {
                  const isSelf = user.id === currentUserId;
                  const busy = busyId === user.id;
                  return (
                    <tr key={user.id} className="border-b border-gray-100 text-xs text-gray-600">
                      <td className="px-3 py-4">
                        <div className="flex items-center gap-3">
                          {user.avatar ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={user.avatar} alt={user.name} className="h-9 w-9 rounded-full object-cover" />
                          ) : (
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F0F0EF] text-xs font-semibold text-gray-600">
                              {getInitials(user.name)}
                            </div>
                          )}
                          <span className="font-semibold text-[#333333]">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-3 py-4 break-all">{user.email}</td>
                      <td className="px-3 py-4 capitalize">{user.role}</td>
                      <td className="px-3 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                            user.status === "active"
                              ? "bg-[#DCFCE7] text-[#15803D]"
                              : "bg-[#FEE2E2] text-[#B91C1C]"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="px-3 py-4">
                        <div className="flex flex-wrap items-center gap-2">
                          {!isSelf && user.role !== "admin" && (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() =>
                                void act(user.id, "status", {
                                  status: user.status === "active" ? "blocked" : "active",
                                })
                              }
                              className="rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-gray-700 hover:border-[#C90019] hover:text-[#C90019] disabled:opacity-60"
                            >
                              {user.status === "active" ? "Block" : "Unblock"}
                            </button>
                          )}

                          {!isSelf && user.role === "donor" && (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void act(user.id, "role", { role: "volunteer" })}
                              className="rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-gray-700 hover:border-[#C90019] hover:text-[#C90019] disabled:opacity-60"
                            >
                              Make Volunteer
                            </button>
                          )}

                          {!isSelf && (user.role === "donor" || user.role === "volunteer") && (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void act(user.id, "role", { role: "admin" })}
                              className="rounded-md bg-[#FFF0F1] px-2.5 py-1.5 text-[10px] font-semibold text-[#A90019] hover:brightness-95 disabled:opacity-60"
                            >
                              Make Admin
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
