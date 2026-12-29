"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, HeartHandshake, LoaderCircle } from "lucide-react";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import {
  apiRequest,
  formatStatus,
  getStatusStyle,
  respondToDonationRequest,
  runInEffect,
  type DonationRequest,
  type UserProfile,
} from "@/lib/dashboard-api";

/** Private donation request details page (requirements §9.1, §14). */
export default function DonorRequestDetailsPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#F8F8F7]">
          <LoaderCircle size={22} className="animate-spin text-[#C90019]" />
        </main>
      }
    >
      <DonorRequestDetails />
    </Suspense>
  );
}

function DonorRequestDetails() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [request, setRequest] = useState<DonationRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [success, setSuccess] = useState("");
  const [responding, setResponding] = useState(false);

  const load = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError("");
    try {
      const [profile, data] = await Promise.all([
        apiRequest<UserProfile>("/api/v1/users/me"),
        apiRequest<DonationRequest>(`/api/v1/donation-requests/${id}`),
      ]);
      setCurrentUser(profile);
      setRequest(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load donation request details.",
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    runInEffect(load);
  }, [load]);

  const respond = async () => {
    if (!id || responding) return;
    setResponding(true);
    setActionError("");
    setSuccess("");
    try {
      const updated = await respondToDonationRequest(id);
      setRequest(updated);
      setSuccess("Thank you for responding! You are now assigned to this request.");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unable to respond to this request.";
      setActionError(message);
      // Refresh authoritative status when another donor already took it.
      if (/no longer available|not.*pending/i.test(message)) {
        try {
          const statusData = await apiRequest<{
            id: string;
            status: DonationRequest["status"];
          }>(`/api/v1/donation-requests/${id}/status`);
          setRequest((current) =>
            current ? { ...current, status: statusData.status } : current,
          );
        } catch {
          // Keep the displayed error; user can retry loading.
        }
      }
    } finally {
      setResponding(false);
    }
  };

  const isOwner = Boolean(
    request && currentUser && request.requesterId &&
      request.requesterId === currentUser.id,
  );
  const canRespond = Boolean(
    request && request.status === "pending" && !isOwner && currentUser?.role === "donor",
  );

  return (
    <DashboardLayout role="donor">
      <div className="mb-8">
        <Link
          href="/dashboard/my-donation-requests"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#C90019] hover:text-[#B90019]"
        >
          <ArrowLeft size={15} />
          Back to My Donation Requests
        </Link>
      </div>

      <div className="mb-8">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-400">
          Request details
        </p>
        <h1 className="text-[32px] font-medium tracking-tight text-[#222222] sm:text-[38px]">
          Donation request
        </h1>
      </div>

      <section className="rounded-xl border border-[#EEEEEE] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] sm:p-8">
        {loading ? (
          <div className="flex items-center justify-center gap-3 py-14 text-sm text-gray-500">
            <LoaderCircle size={20} className="animate-spin text-[#C90019]" />
            Loading request details...
          </div>
        ) : error ? (
          <div className="py-10 text-center">
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
            <button
              type="button"
              onClick={() => void load()}
              className="mt-4 rounded-lg bg-[#FFF0F1] px-4 py-2 text-xs font-semibold text-[#B90019]"
            >
              Try again
            </button>
          </div>
        ) : request ? (
          <>
            <dl className="grid grid-cols-1 gap-6 text-sm sm:grid-cols-2">
              <Detail label="Requester name" value={request.requesterName} />
              <Detail label="Requester email" value={request.requesterEmail} />
              <Detail label="Recipient name" value={request.recipientName} />
              <Detail
                label="Recipient location"
                value={`${request.recipientUpazila}, ${request.recipientDistrict}`}
              />
              <Detail label="Hospital name" value={request.hospitalName} />
              <Detail label="Full address" value={request.fullAddress} />
              <Detail label="Blood group" value={request.bloodGroup} />
              <Detail label="Donation date" value={request.donationDate} />
              <Detail label="Donation time" value={request.donationTime} />
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[1px] text-gray-400">
                  Donation status
                </dt>
                <dd className="mt-2">
                  <span
                    className={`inline-flex rounded-full px-3 py-1.5 text-[11px] font-semibold ${getStatusStyle(request.status)}`}
                  >
                    {formatStatus(request.status)}
                  </span>
                </dd>
              </div>
              {(request.status === "inprogress" ||
                request.status === "done" ||
                request.respondingDonorId) &&
                request.donorName && (
                  <>
                    <Detail label="Responding donor" value={request.donorName} />
                    <Detail label="Donor email" value={request.donorEmail || "—"} />
                    {request.respondingDonorPhone && (
                      <Detail
                        label="Donor phone"
                        value={request.respondingDonorPhone}
                      />
                    )}
                    {request.respondedAt && (
                      <Detail
                        label="Responded at"
                        value={new Date(request.respondedAt).toLocaleString()}
                      />
                    )}
                    {request.completedAt && (
                      <Detail
                        label="Completed at"
                        value={new Date(request.completedAt).toLocaleString()}
                      />
                    )}
                  </>
                )}
              <div className="sm:col-span-2">
                <Detail label="Request message" value={request.requestMessage} />
              </div>
            </dl>

            {success && (
              <p
                role="status"
                className="mt-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700"
              >
                {success}
              </p>
            )}

            {actionError && (
              <p
                role="alert"
                className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
              >
                {actionError}
              </p>
            )}

            {isOwner && request.status === "pending" && (
              <p className="mt-6 rounded-lg bg-[#FFF0F1] px-4 py-3 text-sm font-medium text-[#B90019]">
                You cannot donate to your own blood request.
              </p>
            )}

            {canRespond && (
              <button
                type="button"
                disabled={responding}
                onClick={() => void respond()}
                className="mt-8 flex h-[58px] w-full items-center justify-center gap-2 rounded-xl bg-[#C94B4B] px-5 text-[14px] font-bold text-white shadow-sm transition hover:bg-[#B90019] disabled:cursor-not-allowed disabled:opacity-60 sm:text-[15px]"
              >
                {responding ? (
                  <LoaderCircle size={18} className="animate-spin" />
                ) : (
                  <HeartHandshake size={19} />
                )}
                I can donate — respond to request
              </button>
            )}
          </>
        ) : (
          <p className="py-10 text-center text-sm text-gray-400">
            Donation request not found.
          </p>
        )}
      </section>
    </DashboardLayout>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] font-bold uppercase tracking-[1px] text-gray-400">
        {label}
      </dt>
      <dd className="mt-2 break-words text-[#333333]">{value}</dd>
    </div>
  );
}
