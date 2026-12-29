"use client";

import { useState, type ReactNode } from "react";
import { Eye, LoaderCircle, Pencil, Trash2, X } from "lucide-react";

import {
  apiRequest,
  formatStatus,
  getStatusStyle,
  type DonationRequest,
  type UserRole,
} from "@/lib/dashboard-api";
import { BLOOD_GROUPS, DISTRICTS, UPAZILAS_BY_DISTRICT } from "@/lib/locations";

interface RequestTableProps {
  requests: DonationRequest[];
  role: UserRole;
  onChanged: () => void;
  title?: string;
  eyebrow?: string;
  emptyText?: string;
  headerAction?: ReactNode;
  filterBar?: ReactNode;
  topContent?: ReactNode;
  emptyAction?: ReactNode;
  showHeader?: boolean;
  showHospital?: boolean;
  actionStyle?: "icons" | "text";
  onView?: (request: DonationRequest) => void;
}

interface EditForm {
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  requestMessage: string;
}

const toEditForm = (request: DonationRequest): EditForm => ({
  recipientName: request.recipientName,
  recipientDistrict: request.recipientDistrict,
  recipientUpazila: request.recipientUpazila,
  hospitalName: request.hospitalName,
  fullAddress: request.fullAddress,
  bloodGroup: request.bloodGroup,
  donationDate: request.donationDate,
  donationTime: request.donationTime,
  requestMessage: request.requestMessage,
});

const inputClass =
  "h-10 w-full rounded-lg border border-[#E5E1E7] bg-white px-3 text-xs text-[#252525] outline-none transition focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10";
const labelClass = "mb-1.5 block text-xs font-semibold text-[#333333]";

/** Shared donation-request table with role-appropriate actions and modals. */
export default function RequestTable({
  requests,
  role,
  onChanged,
  title = "Recent requests",
  eyebrow = "Donation requests",
  emptyText = "No donation requests found.",
  headerAction,
  filterBar,
  topContent,
  emptyAction,
  showHeader = true,
  showHospital = false,
  actionStyle = "icons",
  onView,
}: RequestTableProps) {
  const handleView = (request: DonationRequest) => {
    if (onView) {
      onView(request);
      return;
    }
    setViewing(request);
  };
  const canManageDetails = role === "donor" || role === "admin";
  const isTextActions = actionStyle === "text";
  const [viewing, setViewing] = useState<DonationRequest | null>(null);
  const [editing, setEditing] = useState<DonationRequest | null>(null);
  const [editForm, setEditForm] = useState<EditForm | null>(null);
  const [deleting, setDeleting] = useState<DonationRequest | null>(null);
  const [canceling, setCanceling] = useState<DonationRequest | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const updateEdit = <K extends keyof EditForm>(key: K, value: EditForm[K]) => {
    setEditForm((current) => (current ? { ...current, [key]: value } : current));
  };

  const runAction = async (action: () => Promise<void>) => {
    setBusy(true);
    setError("");
    try {
      await action();
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Action failed.");
    } finally {
      setBusy(false);
    }
  };

  const changeStatus = (request: DonationRequest, status: "done" | "canceled") => {
    void runAction(async () => {
      await apiRequest(`/api/v1/donation-requests/${request.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
    });
  };

  const confirmCancel = () => {
    if (!canceling) return;
    void runAction(async () => {
      await apiRequest(`/api/v1/donation-requests/${canceling.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: "canceled" }),
      });
      setCanceling(null);
    });
  };

  const saveEdit = () => {
    if (!editing || !editForm) return;
    void runAction(async () => {
      await apiRequest(`/api/v1/donation-requests/${editing.id}`, {
        method: "PATCH",
        body: JSON.stringify(editForm),
      });
      setEditing(null);
      setEditForm(null);
    });
  };

  const confirmDelete = () => {
    if (!deleting) return;
    void runAction(async () => {
      await apiRequest(`/api/v1/donation-requests/${deleting.id}`, {
        method: "DELETE",
      });
      setDeleting(null);
    });
  };

  const textButton =
    "text-xs font-medium transition disabled:opacity-50 " +
    "text-gray-600 hover:text-[#C90019]";
  const dangerTextButton =
    "text-xs font-medium text-[#C90019] transition hover:text-[#B90019] disabled:opacity-50";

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
      {topContent}

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
        >
          {error}
        </div>
      )}

      {requests.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-sm text-gray-400">{emptyText}</p>
          {emptyAction && <div className="mt-4">{emptyAction}</div>}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="bg-[#FAF9F7] text-[11px] font-semibold text-gray-400">
                <th className="rounded-l-md px-4 py-3.5">Recipient</th>
                <th className="px-4 py-3.5">Location</th>
                <th className="px-4 py-3.5">Blood</th>
                <th className="px-4 py-3.5">Date &amp; time</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="rounded-r-md px-4 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => (
                <tr
                  key={request.id}
                  className="border-b border-[#F2F0ED] text-xs text-gray-500 transition hover:bg-[#FFFAFB] last:border-b-0"
                >
                  <td className="px-4 py-5">
                    <p className="font-semibold text-[#252525]">{request.recipientName}</p>
                    <p className="mt-1 text-[11px] text-gray-400">
                      {showHospital ? request.hospitalName : `By ${request.requesterName}`}
                    </p>
                  </td>
                  <td className="px-4 py-5">
                    {request.recipientUpazila}, {request.recipientDistrict}
                  </td>
                  <td className="px-4 py-5">
                    <span className="inline-flex min-w-[44px] items-center justify-center rounded-md bg-[#FFF0F1] px-3 py-1.5 font-bold text-[#B90019]">
                      {request.bloodGroup}
                    </span>
                  </td>
                  <td className="px-4 py-5">
                    <p>{request.donationDate}</p>
                    <p className="mt-1 text-[10px] text-gray-400">{request.donationTime}</p>
                  </td>
                  <td className="px-4 py-5">
                    <span
                      className={`inline-flex rounded-full px-3 py-1.5 text-[10px] font-semibold ${getStatusStyle(request.status)}`}
                    >
                      {formatStatus(request.status)}
                    </span>
                    {(request.status === "inprogress" ||
                      request.status === "done" ||
                      request.respondingDonorId) &&
                      request.donorName && (
                        <div className="mt-2 space-y-0.5 text-[10px] text-gray-400">
                          <p>Donor: {request.donorName}</p>
                          <p>{request.donorEmail}</p>
                        </div>
                      )}
                  </td>
                  <td className="px-4 py-5">
                    {isTextActions ? (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleView(request)}
                          className={textButton}
                        >
                          View
                        </button>

                        {canManageDetails && request.status === "pending" && (
                          <>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => {
                                setError("");
                                setEditing(request);
                                setEditForm(toEditForm(request));
                              }}
                              className={textButton}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => {
                                setError("");
                                setDeleting(request);
                              }}
                              className={dangerTextButton}
                            >
                              Delete
                            </button>
                          </>
                        )}

                        {request.status === "inprogress" && (
                          <>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => changeStatus(request, "done")}
                              className={textButton}
                            >
                              Done
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => {
                                setError("");
                                setCanceling(request);
                              }}
                              className={dangerTextButton}
                            >
                              Cancel
                            </button>
                          </>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleView(request)}
                          title="View details"
                          className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#C90019]"
                        >
                          <Eye size={15} />
                        </button>

                        {canManageDetails && request.status === "pending" && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                setError("");
                                setEditing(request);
                                setEditForm(toEditForm(request));
                              }}
                              title="Edit request"
                              className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#C90019]"
                            >
                              <Pencil size={15} />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setError("");
                                setDeleting(request);
                              }}
                              title="Delete request"
                              className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#C90019]"
                            >
                              <Trash2 size={15} />
                            </button>
                          </>
                        )}

                        {request.status === "inprogress" && (
                          <>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => changeStatus(request, "done")}
                              className="rounded-md bg-[#EDF8F1] px-2.5 py-1.5 text-[10px] font-semibold text-[#15803D] hover:brightness-95 disabled:opacity-60"
                            >
                              Done
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => {
                                setError("");
                                setCanceling(request);
                              }}
                              className="rounded-md bg-[#FEE2E2] px-2.5 py-1.5 text-[10px] font-semibold text-[#B91C1C] hover:brightness-95 disabled:opacity-60"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* View details modal */}
      {viewing && (
        <Modal title="Donation request details" onClose={() => setViewing(null)}>
          <dl className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
            <Detail label="Requester" value={`${viewing.requesterName} (${viewing.requesterEmail})`} />
            <Detail label="Recipient" value={viewing.recipientName} />
            <Detail label="District" value={viewing.recipientDistrict} />
            <Detail label="Upazila" value={viewing.recipientUpazila} />
            <Detail label="Hospital" value={viewing.hospitalName} />
            <Detail label="Full address" value={viewing.fullAddress} />
            <Detail label="Blood group" value={viewing.bloodGroup} />
            <Detail label="Date" value={viewing.donationDate} />
            <Detail label="Time" value={viewing.donationTime} />
            <Detail label="Status" value={formatStatus(viewing.status)} />
            {(viewing.status === "inprogress" ||
              viewing.status === "done" ||
              viewing.respondingDonorId) &&
              viewing.donorName && (
                <>
                  <Detail
                    label="Donor"
                    value={`${viewing.donorName} (${viewing.donorEmail ?? ""})`}
                  />
                  {viewing.respondingDonorPhone && (
                    <Detail label="Donor phone" value={viewing.respondingDonorPhone} />
                  )}
                  {viewing.respondedAt && (
                    <Detail
                      label="Responded at"
                      value={new Date(viewing.respondedAt).toLocaleString()}
                    />
                  )}
                  {viewing.completedAt && (
                    <Detail
                      label="Completed at"
                      value={new Date(viewing.completedAt).toLocaleString()}
                    />
                  )}
                </>
              )}
            <div className="sm:col-span-2">
              <Detail label="Request message" value={viewing.requestMessage} />
            </div>
          </dl>
        </Modal>
      )}

      {/* Edit modal (Donor / Admin only) */}
      {editing && editForm && (
        <Modal title="Update Donation Request" onClose={() => { setError(""); setEditing(null); }}>
          {error && (
            <div
              role="alert"
              className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Recipient name" required>
              <input
                className={inputClass}
                value={editForm.recipientName}
                onChange={(e) => updateEdit("recipientName", e.target.value)}
              />
            </Field>
            <Field label="Blood group" required>
              <select
                className={inputClass}
                value={editForm.bloodGroup}
                onChange={(e) => updateEdit("bloodGroup", e.target.value)}
              >
                {BLOOD_GROUPS.map((group) => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
            </Field>
            <Field label="District" required>
              <select
                className={inputClass}
                value={editForm.recipientDistrict}
                onChange={(e) =>
                  setEditForm((current) =>
                    current
                      ? { ...current, recipientDistrict: e.target.value, recipientUpazila: "" }
                      : current,
                  )
                }
              >
                <option value="">Select district</option>
                {DISTRICTS.map((district) => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </Field>
            <Field label="Upazila" required>
              <select
                className={inputClass}
                value={editForm.recipientUpazila}
                onChange={(e) => updateEdit("recipientUpazila", e.target.value)}
              >
                <option value="">Select upazila</option>
                {(UPAZILAS_BY_DISTRICT[editForm.recipientDistrict] ?? []).map((upazila) => (
                  <option key={upazila} value={upazila}>{upazila}</option>
                ))}
              </select>
            </Field>
            <Field label="Hospital name" required>
              <input
                className={inputClass}
                value={editForm.hospitalName}
                onChange={(e) => updateEdit("hospitalName", e.target.value)}
              />
            </Field>
            <Field label="Full address" required>
              <input
                className={inputClass}
                value={editForm.fullAddress}
                onChange={(e) => updateEdit("fullAddress", e.target.value)}
              />
            </Field>
            <Field label="Donation date" required>
              <input
                type="date"
                className={inputClass}
                value={editForm.donationDate}
                onChange={(e) => updateEdit("donationDate", e.target.value)}
              />
            </Field>
            <Field label="Donation time" required>
              <input
                type="time"
                className={inputClass}
                value={editForm.donationTime}
                onChange={(e) => updateEdit("donationTime", e.target.value)}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Request message" required>
                <textarea
                  rows={3}
                  className={`${inputClass} h-auto py-2`}
                  value={editForm.requestMessage}
                  onChange={(e) => updateEdit("requestMessage", e.target.value)}
                />
              </Field>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => { setError(""); setEditing(null); }}
              className="h-10 rounded-lg border border-gray-200 px-4 text-xs font-semibold text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={saveEdit}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#C90019] px-5 text-xs font-bold text-white hover:brightness-95 disabled:opacity-60"
            >
              {busy && <LoaderCircle size={14} className="animate-spin" />}
              Update Donation Request
            </button>
          </div>
        </Modal>
      )}

      {/* Cancel confirmation modal */}
      {canceling && (
        <Modal title="Cancel donation request" onClose={() => { setError(""); setCanceling(null); }}>
          {error && (
            <div
              role="alert"
              className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}
          <p className="text-sm text-gray-600">
            Cancel the in-progress request for <strong>{canceling.recipientName}</strong>?
            This changes its status to canceled.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => { setError(""); setCanceling(null); }}
              className="h-10 rounded-lg border border-gray-200 px-4 text-xs font-semibold text-gray-600 hover:bg-gray-50"
            >
              Keep in progress
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={confirmCancel}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#C90019] px-5 text-xs font-bold text-white hover:brightness-95 disabled:opacity-60"
            >
              {busy && <LoaderCircle size={14} className="animate-spin" />}
              Confirm cancel
            </button>
          </div>
        </Modal>
      )}

      {/* Delete confirmation modal */}
      {deleting && (
        <Modal title="Delete donation request" onClose={() => { setError(""); setDeleting(null); }}>
          {error && (
            <div
              role="alert"
              className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}
          <p className="text-sm text-gray-600">
            Delete the request for <strong>{deleting.recipientName}</strong>? This cannot be undone.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => { setError(""); setDeleting(null); }}
              className="h-10 rounded-lg border border-gray-200 px-4 text-xs font-semibold text-gray-600 hover:bg-gray-50"
            >
              Keep request
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={confirmDelete}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#C90019] px-5 text-xs font-bold text-white hover:brightness-95 disabled:opacity-60"
            >
              {busy && <LoaderCircle size={14} className="animate-spin" />}
              Confirm delete
            </button>
          </div>
        </Modal>
      )}
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className={labelClass}>
        {label} {required && <span className="text-[#C90019]">*</span>}
      </label>
      {children}
    </div>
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

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4">
      <div className="max-h-[90vh] w-full max-w-[620px] overflow-y-auto rounded-xl bg-white p-6 shadow-xl sm:p-7">
        <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-4">
          <h3 className="text-lg font-semibold text-[#252525]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
