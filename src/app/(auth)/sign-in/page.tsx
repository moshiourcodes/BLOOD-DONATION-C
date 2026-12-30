"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  X,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  Heart,
  LoaderCircle,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

/** Role dashboards driven by the authenticated user's database role. */
const DASHBOARD_BY_ROLE: Record<string, string> = {
  donor: "/dashboard/donor",
  admin: "/dashboard/admin",
  volunteer: "/dashboard/volunteer",
};

/** Only accept same-origin relative paths to avoid open redirects. */
const getSafeRedirect = (): string | null => {
  const raw = new URLSearchParams(window.location.search).get("redirect");
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return null;
  return raw;
};

export default function SignInPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const explicitRedirect = getSafeRedirect();

      // Do not pass callbackURL: Better Auth would auto-navigate to it and
      // override the role-based redirect computed from the database role.
      const result = await authClient.signIn.email({
        email: email.trim(),
        password,
      });

      if (result.error) {
        setError(result.error.message || "Invalid email or password.");
        return;
      }

      // Verify the session cookie was actually persisted before redirecting.
      const sessionResult = await authClient.getSession();
      const sessionUser = sessionResult.data?.user;
      if (!sessionUser) {
        setError(
          "Sign-in succeeded but your session could not be saved. Please check your browser's cookie settings and try again.",
        );
        return;
      }

      // Read the role from Better Auth's database-backed session, never from
      // query parameters or form inputs.
      const role = result.data?.user?.role ?? sessionUser.role;
      const redirectTarget =
        explicitRedirect ??
        (typeof role === "string" ? DASHBOARD_BY_ROLE[role] : undefined) ??
        "/";

      router.push(redirectTarget);
      router.refresh();
    } catch (err) {
      console.error("Sign-in error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f7f7] px-4 py-6">
      <div className="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-gray-200 bg-white px-6 py-7 shadow-[0_8px_35px_rgba(0,0,0,0.07)] sm:px-9 sm:py-8">

        {/* Close button */}
        <Link
          href="/"
          aria-label="Close sign in page"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
        >
          <X size={18} />
        </Link>

        {/* Logo */}
        <Link href="/" className="inline-flex">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#E63C43] to-[#B90019] text-white shadow-sm">
            <span className="text-2xl font-extrabold">
              b<span className="text-sm">+</span>
            </span>
          </div>
        </Link>

        {/* Introduction */}
        <div className="mt-7">
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-gray-500">
            Your community is waiting
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#171C26]">
            Welcome back.
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Sign in to pick up where you left off.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSignIn} className="mt-7 space-y-5">

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-bold text-[#222222]"
            >
              Email address
            </label>

            <div className="flex h-12 items-center gap-3 rounded-lg border border-gray-300 px-3 transition focus-within:border-[#C90019] focus-within:ring-2 focus-within:ring-[#C90019]/10">
              <Mail size={19} className="shrink-0 text-gray-500" />

              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="h-full w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-bold text-[#222222]"
            >
              Password
            </label>

            <div className="flex h-12 items-center gap-3 rounded-lg border border-gray-300 px-3 transition focus-within:border-[#C90019] focus-within:ring-2 focus-within:ring-[#C90019]/10">
              <LockKeyhole size={19} className="shrink-0 text-gray-500" />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                className="h-full w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="shrink-0 text-gray-500 hover:text-[#C90019]"
              >
                {showPassword ? <Eye size={19} /> : <EyeOff size={19} />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          {/* Sign in button */}
          <button
            type="submit"
            disabled={loading}
            className="flex h-12 w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[#E13D43] to-[#C90019] text-sm font-bold text-white shadow-sm transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                Sign in
                <ArrowRight size={19} />
              </>
            )}
          </button>
        </form>

        {/* Create account */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-1.5 text-center text-sm text-gray-500">
          <span>New to BloodBondu?</span>

          <Link
            href="/sign-up"
            className="font-bold text-[#B90019] hover:text-[#850012]"
          >
            Create an account
          </Link>
        </div>

        {/* Security note */}
        <div className="mt-7 flex items-center justify-center gap-2 text-center text-xs text-gray-500">
          <Heart size={14} className="fill-[#C90019] text-[#C90019]" />
          <span>Your community. Your chance to save a life.</span>
        </div>
      </div>
    </main>
  );
}
