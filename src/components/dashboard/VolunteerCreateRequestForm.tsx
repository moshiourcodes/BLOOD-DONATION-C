"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";

import { API_URL } from "@/lib/dashboard-api";
import { BLOOD_GROUPS } from "@/lib/locations";

const PATIENT_TYPES = [
  "General Patient",
  "Accident Patient",
  "Surgery Patient",
  "Pregnant Patient",
  "Thalassemia Patient",
  "Other",
];
const URGENCIES = ["Emergency", "Urgent", "Normal"];
const GENDERS = ["Male", "Female", "Other"];

/**
 * Volunteer create-request page backed by the existing public
 * `POST /api/v1/blood-requests` API. Volunteers cannot create donation
 * requests under the backend role policy (§6.3), so this form submits a
 * patient blood request to the dedicated `bloodrequests` collection.
 */
export default function VolunteerCreateRequestForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    patientName: "",
    patientAge: "",
    gender: "",
    bloodGroup: "",
    unitsNeeded: "",
    patientType: "",
    hospitalName: "",
    location: "",
    requiredDate: "",
    urgency: "Emergency",
    additionalInformation: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const update = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/v1/blood-requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          patientAge: Number(form.patientAge),
          unitsNeeded: Number(form.unitsNeeded),
        }),
      });
      const body = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !body.success) {
        throw new Error(body.message || "Unable to create blood request.");
      }
      router.push("/dashboard/volunteer/requests");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create blood request.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "h-11 w-full rounded-lg border border-[#E5E1E7] bg-white px-3 text-sm text-[#252525] outline-none transition focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10";
  const labelClass = "mb-2 block text-xs font-semibold text-[#333333]";

  return (
    <div>
      <div className="mb-10">
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-400">
          Blood request
        </p>
        <h1 className="text-[32px] font-medium tracking-tight text-[#222222] sm:text-[38px]">
          Create request
        </h1>
        <p className="mt-3 text-[14px] text-gray-500 sm:text-[15px]">
          Submit a patient blood request. Donation-request status changes stay in the All requests tab.
        </p>
      </div>

      {error && (
        <div role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form
        onSubmit={(event) => void submit(event)}
        className="rounded-xl border border-[#EEEEEE] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] sm:p-8"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Patient name *</label>
            <input required className={inputClass} value={form.patientName} onChange={(e) => update("patientName", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Patient age *</label>
            <input required type="number" min="0" max="120" className={inputClass} value={form.patientAge} onChange={(e) => update("patientAge", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Gender *</label>
            <select required className={inputClass} value={form.gender} onChange={(e) => update("gender", e.target.value)}>
              <option value="">Select gender</option>
              {GENDERS.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass}>Blood group *</label>
            <select required className={inputClass} value={form.bloodGroup} onChange={(e) => update("bloodGroup", e.target.value)}>
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass}>Units needed *</label>
            <input required type="number" min="1" max="100" className={inputClass} value={form.unitsNeeded} onChange={(e) => update("unitsNeeded", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Patient type *</label>
            <select required className={inputClass} value={form.patientType} onChange={(e) => update("patientType", e.target.value)}>
              <option value="">Select patient type</option>
              {PATIENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass}>Hospital name *</label>
            <input required className={inputClass} value={form.hospitalName} onChange={(e) => update("hospitalName", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Location *</label>
            <input required className={inputClass} value={form.location} onChange={(e) => update("location", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Required date *</label>
            <input required type="date" className={inputClass} value={form.requiredDate} onChange={(e) => update("requiredDate", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Urgency *</label>
            <select className={inputClass} value={form.urgency} onChange={(e) => update("urgency", e.target.value)}>
              {URGENCIES.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Additional information</label>
            <textarea rows={3} className={`${inputClass} h-auto py-3`} value={form.additionalInformation} onChange={(e) => update("additionalInformation", e.target.value)} />
          </div>
        </div>

        <div className="mt-7 flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#C90019] px-7 text-sm font-bold text-white shadow-sm transition hover:brightness-95 disabled:opacity-60"
          >
            {submitting && <LoaderCircle size={16} className="animate-spin" />}
            Submit blood request
          </button>
        </div>
      </form>
    </div>
  );
}
