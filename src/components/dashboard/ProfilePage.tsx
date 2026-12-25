"use client";

import { useCallback, useEffect, useState } from "react";
import { LoaderCircle, Pencil } from "lucide-react";

import {
  apiRequest,
  getInitials,
  runInEffect,
  type UserProfile,
} from "@/lib/dashboard-api";
import { BLOOD_GROUPS, DISTRICTS, UPAZILAS_BY_DISTRICT } from "@/lib/locations";

const inputClass =
  "h-[52px] w-full rounded-lg border border-[#EAEAEA] bg-[#FCFBFA] px-4 text-sm text-gray-600 outline-none focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10 disabled:bg-[#FCFBFA] disabled:text-gray-500";

/** Role-agnostic own-profile page (requirements §8). */
export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [form, setForm] = useState({
    name: "",
    bloodGroup: "",
    district: "",
    upazila: "",
    avatar: "",
  });
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiRequest<UserProfile>("/api/v1/users/me");
      setProfile(data);
      setForm({
        name: data.name ?? "",
        bloodGroup: data.bloodGroup ?? "",
        district: data.district ?? "",
        upazila: data.upazila ?? "",
        avatar: data.avatar ?? "",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load profile.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    runInEffect(load);
  }, [load]);

  const save = async () => {
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const data = await apiRequest<UserProfile>("/api/v1/users/me", {
        method: "PATCH",
        body: JSON.stringify({
          name: form.name,
          bloodGroup: form.bloodGroup || null,
          district: form.district || null,
          upazila: form.upazila || null,
          avatar: form.avatar || null,
        }),
      });
      setProfile(data);
      setEditing(false);
      setNotice("Profile updated successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save profile.");
    } finally {
      setSaving(false);
    }
  };

  const initials = getInitials(profile?.name);

  return (
    <div>
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-400">
            Your account
          </p>
          <h1 className="text-[32px] font-medium tracking-tight text-[#222222] sm:text-[38px]">
            My profile
          </h1>
          <p className="mt-3 text-[14px] text-gray-500 sm:text-[15px]">
            Manage how your information appears to the community.
          </p>
        </div>

        {!editing && (
          <button
            type="button"
            disabled={loading}
            onClick={() => setEditing(true)}
            className="inline-flex h-[52px] items-center justify-center gap-2 self-start rounded-xl bg-[#C90019] px-6 text-sm font-bold text-white shadow-sm transition hover:brightness-95 disabled:opacity-60 sm:self-center"
          >
            <Pencil size={15} />
            Edit
          </button>
        )}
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
        <div className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {notice}
        </div>
      )}

      <section className="rounded-xl border border-[#EEEEEE] bg-white px-6 py-8 shadow-[0_2px_12px_rgba(0,0,0,0.02)] sm:px-9 sm:py-10">
        <div className="flex flex-col gap-5 border-b border-[#EEEEEE] pb-8 sm:flex-row sm:items-center">
          {profile?.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-[78px] w-[78px] shrink-0 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full bg-[#FBE9E9] text-[22px] font-semibold text-[#B65B61]">
              {loading ? <LoaderCircle size={23} className="animate-spin" /> : initials}
            </div>
          )}

          <div className="min-w-0">
            <h2 className="text-[21px] font-medium text-[#292929]">
              {loading ? "Loading profile..." : profile?.name || "User"}
            </h2>
            <p className="mt-2 break-all text-[13px] text-gray-400">
              {profile?.email || ""}
            </p>
            <span className="mt-4 inline-flex rounded-full bg-[#F3F3F0] px-3 py-1 text-[11px] font-medium capitalize text-gray-500">
              {profile?.role || "User"}
            </span>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center gap-3 py-12 text-sm text-gray-500">
            <LoaderCircle size={20} className="animate-spin text-[#C90019]" />
            Loading your profile information...
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-5 gap-y-6 pt-8 md:grid-cols-2">
            <div>
              <label className="mb-3 block text-[13px] font-semibold text-[#555555]">
                Full name
              </label>
              <input
                className={inputClass}
                value={form.name}
                disabled={!editing}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
            </div>

            <div>
              <label className="mb-3 block text-[13px] font-semibold text-[#555555]">
                Email address (not editable)
              </label>
              <input
                className={inputClass}
                value={profile?.email || ""}
                disabled
                readOnly
              />
            </div>

            <div>
              <label className="mb-3 block text-[13px] font-semibold text-[#555555]">
                Blood group
              </label>
              <select
                className={inputClass}
                value={form.bloodGroup}
                disabled={!editing}
                onChange={(e) => setForm((f) => ({ ...f, bloodGroup: e.target.value }))}
              >
                <option value="">Not provided</option>
                {BLOOD_GROUPS.map((group) => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-3 block text-[13px] font-semibold text-[#555555]">
                Avatar URL
              </label>
              <input
                className={inputClass}
                value={form.avatar}
                disabled={!editing}
                placeholder="https://..."
                onChange={(e) => setForm((f) => ({ ...f, avatar: e.target.value }))}
              />
            </div>

            <div>
              <label className="mb-3 block text-[13px] font-semibold text-[#555555]">
                District
              </label>
              <select
                className={inputClass}
                value={form.district}
                disabled={!editing}
                onChange={(e) =>
                  setForm((f) => ({ ...f, district: e.target.value, upazila: "" }))
                }
              >
                <option value="">Not provided</option>
                {DISTRICTS.map((district) => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-3 block text-[13px] font-semibold text-[#555555]">
                Upazila
              </label>
              <select
                className={inputClass}
                value={form.upazila}
                disabled={!editing || !form.district}
                onChange={(e) => setForm((f) => ({ ...f, upazila: e.target.value }))}
              >
                <option value="">Not provided</option>
                {(UPAZILAS_BY_DISTRICT[form.district] ?? []).map((upazila) => (
                  <option key={upazila} value={upazila}>{upazila}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        {editing && (
          <div className="mt-8 flex justify-end gap-3 border-t border-gray-100 pt-6">
            <button
              type="button"
              onClick={() => {
                setEditing(false);
                setError("");
                void load();
              }}
              className="h-11 rounded-lg border border-gray-200 px-5 text-xs font-semibold text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void save()}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#C90019] px-6 text-xs font-bold text-white hover:brightness-95 disabled:opacity-60"
            >
              {saving && <LoaderCircle size={15} className="animate-spin" />}
              Save
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
