"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Heart, LoaderCircle } from "lucide-react";

import Navbar from "@/app/components/Nabvar";
import {
  apiRequestOptional,
  runInEffect,
  type SessionFundingStatus,
} from "@/lib/dashboard-api";

const Step = ({
  number,
  label,
  active,
}: {
  number: number;
  label: string;
  active: boolean;
}) => (
  <div className="flex flex-1 flex-col items-center gap-2">
    <span
      className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
        active ? "bg-[#C90019] text-white" : "bg-[#D8D8D8] text-white"
      }`}
    >
      {number}
    </span>
    <span
      className={`text-xs font-semibold ${
        active ? "text-[#C90019]" : "text-gray-500"
      }`}
    >
      {label}
    </span>
  </div>
);

function FundingSuccessContent() {
  const params = useSearchParams();
  const sessionId = params.get("session_id") || "";
  const [status, setStatus] = useState<SessionFundingStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const verify = useCallback(async () => {
    if (!sessionId) {
      setError("Missing Stripe session reference.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const result = await apiRequestOptional<SessionFundingStatus>(
        `/api/v1/funding/session/${encodeURIComponent(sessionId)}`,
      );
      setStatus(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to verify payment.");
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    runInEffect(verify);
  }, [verify]);

  // Allow a short delay for Stripe's webhook to arrive before showing an error.
  useEffect(() => {
    if (!status || status.paymentStatus !== "pending") return;
    const timer = window.setInterval(() => void verify(), 3000);
    return () => window.clearInterval(timer);
  }, [status, verify]);

  const succeeded = status?.paymentStatus === "succeeded";

  return (
    <div className="min-h-screen bg-[#FFF5F7] text-[#1D2433]">
      <Navbar />

      <main className="px-4 pb-16 pt-[104px] sm:px-6">
        <div className="mx-auto max-w-[760px] rounded-2xl border border-[#F3E2E6] bg-white p-6 shadow-[0_12px_40px_rgba(160,20,45,0.06)] sm:p-9">
          <div className="mb-7 flex items-start border-b border-gray-100 pb-6">
            <Step number={1} label="Choose Amount" active={false} />
            <div className="mt-[17px] h-[2px] flex-1 bg-[#E9E9ED]" />
            <Step number={2} label="Payment" active={false} />
            <div className="mt-[17px] h-[2px] flex-1 bg-[#E9E9ED]" />
            <Step number={3} label="Confirmation" active />
          </div>

          {loading ? (
            <div className="flex flex-col items-center py-10 text-center">
              <LoaderCircle size={36} className="animate-spin text-[#C90019]" />
              <p className="mt-4 text-[16px] font-semibold text-[#1D2433]">
                Verifying your payment with Stripe...
              </p>
              <p className="mt-2 text-[13px] text-gray-500">
                Please wait a moment while we confirm your contribution.
              </p>
            </div>
          ) : error ? (
            <div className="py-8 text-center">
              <p role="alert" className="text-sm font-medium text-red-600">
                {error}
              </p>
              <button
                type="button"
                onClick={() => void verify()}
                className="mt-4 rounded-lg bg-[#FFF0F1] px-4 py-2 text-xs font-semibold text-[#B90019]"
              >
                Try again
              </button>
            </div>
          ) : succeeded ? (
            <div className="py-4 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]">
                <CheckCircle2 size={36} />
              </span>
              <h1 className="mt-5 text-[28px] font-extrabold tracking-tight text-[#1D2433]">
                Thank you for supporting BloodBondu!
              </h1>
              <p className="mt-2 text-[14px] text-[#5B6070]">
                Your payment has been confirmed and your contribution is now part of
                our shared funding.
              </p>

              <div className="mx-auto mt-6 max-w-[420px] rounded-xl border border-[#F8E3E7] bg-[#FFF8F9] p-5 text-left text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Contribution</span>
                  <span className="font-extrabold text-[#C90019]">
                    ৳{(status?.amount ?? 0).toLocaleString("en-BD")}
                  </span>
                </div>
                <div className="mt-3 flex justify-between gap-4">
                  <span className="text-gray-500">Contributor</span>
                  <span className="font-semibold text-[#1D2433]">
                    {status?.contributorName}
                  </span>
                </div>
                <div className="mt-3 flex justify-between gap-4">
                  <span className="text-gray-500">Email</span>
                  <span className="break-all font-medium text-[#1D2433]">
                    {status?.contributorEmail}
                  </span>
                </div>
                <div className="mt-3 flex justify-between gap-4">
                  <span className="text-gray-500">Status</span>
                  <span className="font-semibold text-[#15803D]">Succeeded</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-8 text-center">
              <LoaderCircle size={26} className="mx-auto animate-spin text-[#C90019]" />
              <p className="mt-4 text-[16px] font-semibold text-[#1D2433]">
                Payment verification pending
              </p>
              <p className="mt-2 text-[13px] text-gray-500">
                We have not received Stripe&apos;s confirmation yet. This page will
                update automatically once the webhook arrives.
              </p>
              <button
                type="button"
                onClick={() => void verify()}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#FFF0F1] px-4 py-2 text-xs font-semibold text-[#B90019]"
              >
                <Heart size={13} />
                Check again
              </button>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/funding"
              className="inline-flex h-[48px] items-center justify-center rounded-xl bg-[#C90019] px-6 text-sm font-bold text-white transition hover:bg-[#B90019]"
            >
              View Funding
            </Link>
            <Link
              href="/funding/give"
              className="inline-flex h-[48px] items-center justify-center rounded-xl border border-[#E5E1E7] bg-white px-6 text-sm font-semibold text-[#333333] transition hover:border-[#C90019] hover:text-[#C90019]"
            >
              Give Another Contribution
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function FundingSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FFF5F7]">
          <LoaderCircle size={26} className="animate-spin text-[#C90019]" />
        </div>
      }
    >
      <FundingSuccessContent />
    </Suspense>
  );
}
