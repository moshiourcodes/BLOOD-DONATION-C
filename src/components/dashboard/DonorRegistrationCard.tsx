"use client";

import { useState } from "react";
import { Eye, HeartHandshake, X } from "lucide-react";

import {
  formatFundingDate,
  formatStatus,
  getStatusStyle,
  type DonorRegistration,
} from "@/lib/dashboard-api";

const Detail = ({ label, value }: { label: string; value: string }) => (
  <div>
    <dt className="text-[10px] font-bold uppercase tracking-[1px] text-gray-400">
      {label}
    </dt>
    <dd className="mt-1 break-words text-[#333333]">{value}</dd>
  </div>
);

/** Displays the authenticated donor's own registration from the `donors` collection. */
export default function DonorRegistrationCard({
  registration,
}: {
  registration: DonorRegistration;
}) {
  const [open, setOpen] = useState(false);
  const status = registration.donationStatus ?? "pending";

  return (
    <div className="mb-5 rounded-lg border border-[#F3E2E5] bg-[#FFF9FA] p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0F1] text-[#C90019]">
            <HeartHandshake size={20} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#FFF0F1] px-2.5 py-1 text-[10px] font-bold text-[#C90019]">
                Donor Registration
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${getStatusStyle(status)}`}
              >
                {formatStatus(status)}
              </span>
            </div>
            <h3 className="mt-2 text-[14px] font-bold text-[#252525]">
              {registration.name}
            </h3>
            <p className="mt-1 text-[11px] text-gray-500">
              {registration.phone || "Phone not provided"}
              {registration.bloodGroup ? ` · ${registration.bloodGroup}` : ""}
              {registration.gender ? ` · ${registration.gender}` : ""}
            </p>
            <p className="mt-1 text-[11px] text-gray-400">
              {[registration.upazila, registration.district].filter(Boolean).join(", ") || "Location not provided"}
              {" · Registered "}
              {registration.registrationDate
                ? formatFundingDate(registration.registrationDate)
                : "—"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#F0E1E4] bg-white px-3 text-[11px] font-semibold text-[#C90019] transition hover:border-[#C90019]"
        >
          <Eye size={14} />
          View details
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-[520px] rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-4">
              <h2 className="text-lg font-semibold text-[#252525]">
                Donor Registration Details
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>
            <dl className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
              <Detail label="Name" value={registration.name} />
              <Detail label="Phone" value={registration.phone || "Not provided"} />
              <Detail label="Blood group" value={registration.bloodGroup || "Not provided"} />
              <Detail label="Gender" value={registration.gender || "Not provided"} />
              <Detail label="District" value={registration.district || "Not provided"} />
              <Detail label="Upazila" value={registration.upazila || "Not provided"} />
              <Detail
                label="Last donation date"
                value={registration.donationDate ? formatFundingDate(registration.donationDate) : "Not provided"}
              />
              <Detail
                label="Registration date"
                value={registration.registrationDate ? formatFundingDate(registration.registrationDate) : "—"}
              />
              <Detail label="Registration status" value={formatStatus(status)} />
              <div className="sm:col-span-2">
                <Detail label="Additional information" value={registration.donorInformation || "None"} />
              </div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
