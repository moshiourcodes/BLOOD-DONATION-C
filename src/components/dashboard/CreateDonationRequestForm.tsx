"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";

import { apiRequest, type UserProfile } from "@/lib/dashboard-api";
import { BLOOD_GROUPS, DISTRICTS, UPAZILAS_BY_DISTRICT } from "@/lib/locations";

/** Create donation request form (requirements §9.3), donor or admin only. */
export default function CreateDonationRequestForm({ user }: { user: UserProfile }) {
  const router = useRouter();
  const [form, setForm] = useState({
    recipientName: "",
    recipientDistrict: "",
    recipientUpazila: "",
    hospitalName: "",
    fullAddress: "",
    bloodGroup: "",
    donationDate: "",
    donationTime: "",
    requestMessage: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const update = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const isBlocked = user.status !== "active";

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isBlocked) {
      setError("Blocked accounts cannot create donation requests.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await apiRequest("/api/v1/donation-requests", {
        method: "POST",
        body: JSON.stringify(form),
      });
      router.push(
        user.role === "admin" ? "/dashboard/admin/requests" : "/dashboard/donor/requests",
      );
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create request.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "h-11 w-full rounded-lg border border-[#E5E1E7] bg-white px-3 text-sm text-[#252525] outline-none transition focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10 disabled:bg-[#FAF9F7] disabled:text-gray-500";
  const labelClass = "mb-2 block text-xs font-semibold text-[#333333]";

  return (
    <div>
      <div className="mb-10">
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-400">
          Donation request
        </p>
        <h1 className="text-[32px] font-medium tracking-tight text-[#222222] sm:text-[38px]">
          Create request
        </h1>
        <p className="mt-3 text-[14px] text-gray-500 sm:text-[15px]">
          Submit the details below. New requests start with pending status.
        </p>
      </div>

      {isBlocked && (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          Your account is blocked and cannot create donation requests.
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <form
        onSubmit={(event) => void submit(event)}
        className="rounded-xl border border-[#EEEEEE] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] sm:p-8"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Requester name</label>
            <input className={inputClass} value={user.name} disabled readOnly />
          </div>
          <div>
            <label className={labelClass}>Requester email</label>
            <input className={inputClass} value={user.email} disabled readOnly />
          </div>
          <div>
            <label className={labelClass}>Recipient name *</label>
            <input
              required
              className={inputClass}
              value={form.recipientName}
              onChange={(e) => update("recipientName", e.target.value)}
              placeholder="Recipient name"
            />
          </div>
          <div>
            <label className={labelClass}>Blood group *</label>
            <select
              required
              className={inputClass}
              value={form.bloodGroup}
              onChange={(e) => update("bloodGroup", e.target.value)}
            >
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map((group) => (
                <option key={group} value={group}>{group}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Recipient district *</label>
            <select
              required
              className={inputClass}
              value={form.recipientDistrict}
              onChange={(e) =>
                setForm((current) => ({
                  ...current,
                  recipientDistrict: e.target.value,
                  recipientUpazila: "",
                }))
              }
            >
              <option value="">Select district</option>
              {DISTRICTS.map((district) => (
                <option key={district} value={district}>{district}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Recipient upazila *</label>
            <select
              required
              disabled={!form.recipientDistrict}
              className={inputClass}
              value={form.recipientUpazila}
              onChange={(e) => update("recipientUpazila", e.target.value)}
            >
              <option value="">Select upazila</option>
              {(UPAZILAS_BY_DISTRICT[form.recipientDistrict] ?? []).map((upazila) => (
                <option key={upazila} value={upazila}>{upazila}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Hospital name *</label>
            <input
              required
              className={inputClass}
              value={form.hospitalName}
              onChange={(e) => update("hospitalName", e.target.value)}
              placeholder="e.g., Dhaka Medical College Hospital"
            />
          </div>
          <div>
            <label className={labelClass}>Full address *</label>
            <input
              required
              className={inputClass}
              value={form.fullAddress}
              onChange={(e) => update("fullAddress", e.target.value)}
              placeholder="Full address line"
            />
          </div>
          <div>
            <label className={labelClass}>Donation date *</label>
            <input
              required
              type="date"
              className={inputClass}
              value={form.donationDate}
              onChange={(e) => update("donationDate", e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Donation time *</label>
            <input
              required
              type="time"
              className={inputClass}
              value={form.donationTime}
              onChange={(e) => update("donationTime", e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Request message *</label>
            <textarea
              required
              rows={4}
              className={`${inputClass} h-auto py-3`}
              value={form.requestMessage}
              onChange={(e) => update("requestMessage", e.target.value)}
              placeholder="Explain why blood is needed"
            />
          </div>
        </div>

        <div className="mt-7 flex justify-end">
          <button
            type="submit"
            disabled={submitting || isBlocked}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#C90019] px-7 text-sm font-bold text-white shadow-sm transition hover:brightness-95 disabled:opacity-60"
          >
            {submitting && <LoaderCircle size={16} className="animate-spin" />}
            Request
          </button>
        </div>
      </form>
    </div>
  );
}
