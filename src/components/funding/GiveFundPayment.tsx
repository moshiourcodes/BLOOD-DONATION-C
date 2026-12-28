"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Coins,
  CreditCard,
  Heart,
  HeartHandshake,
  LoaderCircle,
  Lock,
  Pencil,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import Navbar from "@/app/components/Nabvar";
import { authClient } from "@/lib/auth-client";
import {
  apiRequest,
  apiRequestOptional,
  runInEffect,
  type CheckoutSessionResult,
  type UserProfile,
} from "@/lib/dashboard-api";

const PRESET_AMOUNTS = [500, 1000, 2500, 5000, 10000] as const;
const MAX_AMOUNT = 1000000;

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

const ContributionIllustration = () => (
  <svg
    viewBox="0 0 260 150"
    role="img"
    aria-label="Blood drop held in caring hands"
    className="mx-auto mt-4 h-[110px] w-[210px]"
  >
    <g fill="#FFD9DE">
      <circle cx="95" cy="30" r="3" />
      <circle cx="165" cy="28" r="3" />
      <circle cx="130" cy="18" r="2.5" />
      <path d="M90 45 L96 52 M170 45 L164 52 M130 36 L130 44" stroke="#FFD9DE" strokeWidth="3" strokeLinecap="round" />
    </g>
    <path
      d="M130 40 C130 40 98 78 98 96 C98 114 112 128 130 128 C148 128 162 114 162 96 C162 78 130 40 130 40 Z"
      fill="#E11D38"
    />
    <path
      d="M130 83 C130 83 119 96 119 104 C119 111 124 116 130 116 C136 116 141 111 141 104 C141 96 130 83 130 83 Z"
      fill="#FFFFFF"
    />
    <path
      d="M20 140 C40 112 68 106 96 118 C108 123 118 130 130 130 C142 130 152 123 164 118 C192 106 220 112 240 140 Z"
      fill="#FFC6CE"
    />
    <path
      d="M48 126 C66 112 84 112 102 124 M212 126 C194 112 176 112 158 124"
      stroke="#FF9FAB"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

/** Shared Stripe Funding Payment UI used by every Funding entry point. */
export default function GiveFundPayment() {
  const { data: session, isPending: sessionPending } = authClient.useSession();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [selected, setSelected] = useState<number | "custom">(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [contributorName, setContributorName] = useState("");
  const [contributorEmail, setContributorEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [redirecting, setRedirecting] = useState(false);

  const loadUser = useCallback(async (hasSession: boolean) => {
    if (!hasSession) {
      setUser(null);
      return;
    }
    try {
      const profile = await apiRequest<UserProfile>("/api/v1/users/me");
      setUser(profile);
      setContributorName(profile.name);
      setContributorEmail(profile.email);
    } catch {
      // Public contributor — fields remain editable.
      setUser(null);
    }
  }, []);

  useEffect(() => {
    if (sessionPending) return;
    const hasSession = Boolean(session?.user);
    runInEffect(() => loadUser(hasSession));
  }, [loadUser, session, sessionPending]);

  const amount =
    selected === "custom" ? Number(customAmount) : selected;
  const validAmount =
    Number.isFinite(amount) && amount >= 1 && amount <= MAX_AMOUNT;
  const formattedAmount = validAmount
    ? `৳${amount.toLocaleString("en-BD")}`
    : "৳0";

  const identityValid = Boolean(
    user ||
      (contributorName.trim().length >= 2 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contributorEmail.trim())),
  );

  const submit = async () => {
    setError("");
    if (!validAmount) {
      setError("Enter a valid contribution amount between ৳1 and ৳1,000,000.");
      return;
    }
    if (!identityValid) {
      setError("Enter your name and a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await apiRequestOptional<CheckoutSessionResult>(
        "/api/v1/funding/checkout-session",
        {
          method: "POST",
          body: JSON.stringify({
            amount,
            ...(user
              ? {}
              : {
                  contributorName: contributorName.trim(),
                  contributorEmail: contributorEmail.trim(),
                }),
          }),
        },
      );
      setRedirecting(true);
      window.location.assign(result.url);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to start Stripe Checkout. Please try again.",
      );
      setSubmitting(false);
    }
  };

  const inputClass =
    "h-[46px] w-full rounded-lg border border-[#E4E4E8] bg-white px-3.5 text-[14px] text-[#1D2433] outline-none transition placeholder:text-gray-400 focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10 read-only:bg-[#FAFAFB] read-only:text-gray-600";

  return (
    <div className="min-h-screen bg-[#FFF5F7] text-[#1D2433]">
      <Navbar />

      <main className="relative overflow-hidden px-4 pb-14 pt-[104px] sm:px-6">
        {/* Soft decorative background shapes */}
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#FFE8EC] opacity-70 blur-2xl" />
        <div className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-[#FFE4E9] opacity-70 blur-2xl" />

        <div className="relative mx-auto max-w-[1040px]">
          <div className="mb-6 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE3E8] px-4 py-1.5 text-[12px] font-semibold text-[#B90019]">
              <Heart size={14} className="fill-[#C90019] text-[#C90019]" />
              Support BloodBondu
            </span>
            <h1 className="mt-4 text-[30px] font-extrabold tracking-tight text-[#1D2433] sm:text-[40px]">
              Give Fund, <span className="text-[#C90019]">Save Lives ❤️</span>
            </h1>
            <p className="mx-auto mt-3 max-w-[600px] text-[14px] leading-6 text-[#5B6070]">
              Your contribution helps us maintain the platform, reach more donors, and
              continue our mission to connect blood with those in need.
            </p>
          </div>

          <div className="rounded-2xl border border-[#F3E2E6] bg-white p-5 shadow-[0_12px_40px_rgba(160,20,45,0.06)] sm:p-8">
            {/* Three-step indicator */}
            <div className="mb-7 flex items-start border-b border-gray-100 pb-6">
              <Step number={1} label="Choose Amount" active={!redirecting} />
              <div className="mt-[17px] h-[2px] flex-1 bg-[#E9E9ED]" />
              <Step number={2} label="Payment" active={redirecting} />
              <div className="mt-[17px] h-[2px] flex-1 bg-[#E9E9ED]" />
              <Step number={3} label="Confirmation" active={false} />
            </div>

            <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1fr)_300px]">
              {/* Left column */}
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0F1] text-[#C90019]">
                    <Coins size={20} />
                  </span>
                  <div>
                    <h2 className="text-[16px] font-bold text-[#1D2433]">
                      Choose Funding Amount
                    </h2>
                    <p className="text-[12px] text-gray-500">
                      Select a amount or enter a custom amount.
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {PRESET_AMOUNTS.map((preset) => {
                    const active = selected === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setSelected(preset);
                          setError("");
                        }}
                        className={`relative flex h-[52px] items-center justify-center rounded-xl border text-[14px] font-semibold transition ${
                          active
                            ? "border-[#C90019] bg-[#FFF0F1] text-[#C90019]"
                            : "border-[#E4E4E8] bg-white text-[#333A48] hover:border-[#C90019]/50"
                        }`}
                      >
                        ৳{preset.toLocaleString("en-BD")}
                        {active && (
                          <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#C90019] text-white">
                            <Check size={12} strokeWidth={3} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      setSelected("custom");
                      setError("");
                    }}
                    className={`relative flex h-[52px] items-center justify-center gap-2 rounded-xl border text-[14px] font-semibold transition ${
                      selected === "custom"
                        ? "border-[#C90019] bg-[#FFF0F1] text-[#C90019]"
                        : "border-[#E4E4E8] bg-white text-[#333A48] hover:border-[#C90019]/50"
                    }`}
                  >
                    <Pencil size={15} />
                    Custom
                    {selected === "custom" && (
                      <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#C90019] text-white">
                        <Check size={12} strokeWidth={3} />
                      </span>
                    )}
                  </button>
                </div>

                {selected === "custom" && (
                  <div className="mt-3">
                    <label htmlFor="custom-amount" className="mb-1.5 block text-[12px] font-semibold text-[#333A48]">
                      Custom amount (BDT) *
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-[#C90019]">
                        ৳
                      </span>
                      <input
                        id="custom-amount"
                        type="number"
                        min="1"
                        max={MAX_AMOUNT}
                        step="1"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setError("");
                        }}
                        placeholder="Enter amount in BDT"
                        className={`${inputClass} pl-9`}
                      />
                    </div>
                  </div>
                )}

                {/* Contributor information */}
                <div className="mt-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0F1] text-[#C90019]">
                      <UserRound size={20} />
                    </span>
                    <div>
                      <h2 className="text-[16px] font-bold text-[#1D2433]">
                        Your Information
                      </h2>
                      <p className="text-[12px] text-gray-500">
                        We&apos;ll record your contribution for transparency.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contributor-name" className="mb-1.5 block text-[12px] font-semibold text-[#333A48]">
                        Name <span className="text-[#C90019]">*</span>
                      </label>
                      <input
                        id="contributor-name"
                        type="text"
                        value={contributorName}
                        onChange={(e) => setContributorName(e.target.value)}
                        readOnly={Boolean(user)}
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="contributor-email" className="mb-1.5 block text-[12px] font-semibold text-[#333A48]">
                        Email <span className="text-[#C90019]">*</span>
                      </label>
                      <input
                        id="contributor-email"
                        type="email"
                        value={contributorEmail}
                        onChange={(e) => setContributorEmail(e.target.value)}
                        readOnly={Boolean(user)}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                {/* Payment method */}
                <div className="mt-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0F1] text-[#C90019]">
                      <CreditCard size={20} />
                    </span>
                    <div>
                      <h2 className="text-[16px] font-bold text-[#1D2433]">
                        Payment Method
                      </h2>
                      <p className="text-[12px] text-gray-500">
                        You&apos;ll be redirected to Stripe&apos;s secure checkout.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-[#E4E4E8] px-4 py-3.5">
                    <span className="text-[22px] font-extrabold tracking-tight text-[#635BFF]">
                      stripe
                    </span>
                    <span className="h-6 w-px bg-gray-200" />
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-extrabold italic">
                      <span className="rounded border border-gray-200 px-2 py-1 text-[#1A1F71]">VISA</span>
                      <span className="rounded border border-gray-200 px-2 py-1">
                        <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#EB001B]" />
                        <span className="-ml-1 inline-block h-2.5 w-2.5 rounded-full bg-[#F79E1B]" />
                      </span>
                      <span className="rounded border border-gray-200 px-2 py-1 text-[#006FCF]">AMEX</span>
                      <span className="rounded border border-gray-200 px-2 py-1 text-[#D97706]">DISCOVER</span>
                      <span className="text-gray-400">•••</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right column: contribution summary */}
              <aside className="rounded-xl border border-[#F8E3E7] bg-[#FFF8F9] p-5">
                <div className="flex items-center gap-3 rounded-xl bg-[#FFE8EC] px-4 py-4">
                  <HeartHandshake size={30} className="text-[#C90019]" />
                  <div>
                    <p className="text-[12px] font-semibold text-[#4B3540]">
                      Your Contribution
                    </p>
                    <p className="text-[24px] font-extrabold text-[#C90019]">
                      {formattedAmount}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-3 text-[12px] text-[#333A48]">
                  {[
                    "100% secure payment via Stripe",
                    "Supports platform maintenance",
                    "Helps connect more blood donors",
                    "Enables real-time blood request support",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]">
                        <Check size={11} strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <ContributionIllustration />
              </aside>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="button"
              disabled={submitting || redirecting || !validAmount}
              onClick={() => void submit()}
              className="mt-6 flex h-[54px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#C90019] text-[15px] font-bold text-white shadow-[0_6px_18px_rgba(201,0,25,0.2)] transition hover:bg-[#B90019] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting || redirecting ? (
                <LoaderCircle size={18} className="animate-spin" />
              ) : (
                <Lock size={17} />
              )}
              Continue to Payment with Stripe
              <ArrowRight size={18} />
            </button>

            <p className="mt-4 flex flex-wrap items-center justify-center gap-2 text-center text-[12px] text-gray-500">
              <ShieldCheck size={16} className="text-[#1D2433]" />
              <span>Secure payment powered by Stripe</span>
              <span className="text-gray-300">|</span>
              <span>Your card details are never stored on our servers.</span>
            </p>
          </div>

          <p className="mt-5 text-center text-[12px] text-gray-500">
            <Link href="/funding" className="font-semibold text-[#C90019] hover:underline">
              ← Back to Funding
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
