"use client";

import { useState, type ReactNode } from "react";
import { Eye, X } from "lucide-react";

import {
  formatFundingDate,
  formatStatus,
  getStatusStyle,
  type DonorSubmission,
} from "@/lib/dashboard-api";

interface DonorSubmissionTableProps {
  submissions: DonorSubmission[];
  eyebrow?: string;
  title?: string;
  emptyText?: string;
  headerAction?: ReactNode;
  filterBar?: ReactNode;
  showHeader?: boolean;
}

/** Individual donor donation submissions, using the existing request table design. */
export default function DonorSubmissionTable({
  submissions,
  eyebrow = "Donation requests",
  title = "Recent requests",
  emptyText = "No donation submissions found.",
  headerAction,
  filterBar,
  showHeader = true,
}: DonorSubmissionTableProps) {
  const [viewing, setViewing] = useState<DonorSubmission | null>(null);

  return (
    <section className="min-w-0 rounded-xl border border-[#EEEEEE] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)] sm:p-7">
      {showHeader && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-gray-400">
              {eyebrow}
            </p>
            <h2 className="text-[21px] font-medium text-[#252525]">{title}</h2>
          </div>
          {headerAction}
        </div>
      )}

      {filterBar && <div className="mb-5">{filterBar}</div>}

      {submissions.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-sm text-gray-400">{emptyText}</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="bg-[#FAF9F7] text-[11px] font-semibold text-gray-400">
                <th className="rounded-l-md px-4 py-3.5">Donor</th>
                <th className="px-4 py-3.5">Location</th>
                <th className="px-4 py-3.5">Blood</th>
                <th className="px-4 py-3.5">Submission date</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="rounded-r-md px-4 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((submission) => (
                <tr
                  key={submission.id}
                  className="border-b border-[#F2F0ED] text-xs text-gray-500 transition hover:bg-[#FFFAFB] last:border-b-0"
                >
                  <td className="px-4 py-5">
                    <p className="font-semibold text-[#252525]">
                      {submission.donorName}
                    </p>
                    <p className="mt-1 text-[11px] text-gray-400">
                      {submission.phone}
                    </p>
                  </td>
                  <td className="px-4 py-5">
                    {submission.upazila}, {submission.district}
                  </td>
                  <td className="px-4 py-5">
                    <span className="inline-flex min-w-[44px] items-center justify-center rounded-md bg-[#FFF0F1] px-3 py-1.5 font-bold text-[#B90019]">
                      {submission.bloodGroup}
                    </span>
                  </td>
                  <td className="px-4 py-5">
                    <p>{formatFundingDate(submission.createdAt)}</p>
                    {submission.donationDate && (
                      <p className="mt-1 text-[10px] text-gray-400">
                        Last donation: {formatFundingDate(submission.donationDate)}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-5">
                    <span
                      className={`inline-flex rounded-full px-3 py-1.5 text-[10px] font-semibold ${getStatusStyle(submission.donationStatus)}`}
                    >
                      {formatStatus(submission.donationStatus)}
                    </span>
                  </td>
                  <td className="px-4 py-5">
                    <button
                      type="button"
                      onClick={() => setViewing(submission)}
                      title="View details"
                      className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#C90019]"
                    >
                      <Eye size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {viewing && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4">
          <div className="max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-xl bg-white p-6 shadow-xl sm:p-7">
            <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="text-lg font-semibold text-[#252525]">
                Donor submission details
              </h3>
              <button
                type="button"
                onClick={() => setViewing(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>
            <dl className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
              <Detail label="Donor name" value={viewing.donorName} />
              <Detail label="Donor email" value={viewing.donorEmail} />
              <Detail label="Phone" value={viewing.phone} />
              <Detail label="Blood group" value={viewing.bloodGroup} />
              {viewing.gender && <Detail label="Gender" value={viewing.gender} />}
              <Detail label="District" value={viewing.district} />
              <Detail label="Upazila" value={viewing.upazila} />
              <Detail
                label="Status"
                value={formatStatus(viewing.donationStatus)}
              />
              <Detail
                label="Submitted on"
                value={formatFundingDate(viewing.createdAt)}
              />
              {viewing.donationDate && (
                <Detail
                  label="Last donation date"
                  value={formatFundingDate(viewing.donationDate)}
                />
              )}
              <div className="sm:col-span-2">
                <Detail
                  label="Donation information"
                  value={viewing.donorInformation || "None"}
                />
              </div>
            </dl>
          </div>
        </div>
      )}
    </section>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] font-bold uppercase tracking-[1px] text-gray-400">
        {label}
      </dt>
      <dd className="mt-1 break-words text-[#333333]">{value}</dd>
    </div>
  );
}
