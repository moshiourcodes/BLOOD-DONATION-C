"use client";

import Link from "next/link";
import { ArrowLeft, XCircle } from "lucide-react";

import Navbar from "@/app/components/Nabvar";

/** Stripe Checkout cancellation landing page; never marks a payment successful. */
export default function FundingCancelPage() {
  return (
    <div className="min-h-screen bg-[#FFF5F7] text-[#1D2433]">
      <Navbar />

      <main className="px-4 pb-16 pt-[104px] sm:px-6">
        <div className="mx-auto max-w-[600px] rounded-2xl border border-[#F3E2E6] bg-white p-8 text-center shadow-[0_12px_40px_rgba(160,20,45,0.06)] sm:p-10">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FEE2E2] text-[#B91C1C]">
            <XCircle size={36} />
          </span>
          <h1 className="mt-5 text-[28px] font-extrabold tracking-tight text-[#1D2433]">
            Your payment was canceled.
          </h1>
          <p className="mt-3 text-[14px] leading-6 text-[#5B6070]">
            No contribution was recorded. You can return to the Funding page or try
            again whenever you&apos;re ready.
          </p>
          <Link
            href="/funding"
            className="mt-7 inline-flex h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C90019] px-6 text-sm font-bold text-white transition hover:bg-[#B90019]"
          >
            <ArrowLeft size={17} />
            Back to Funding
          </Link>
        </div>
      </main>
    </div>
  );
}
