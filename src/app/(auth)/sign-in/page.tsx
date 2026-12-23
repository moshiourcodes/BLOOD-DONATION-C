
// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import {
//   ArrowRight,
//   X,
//   Mail,
//   LockKeyhole,
//   Eye,
//   EyeOff,
//   Heart,
//   LoaderCircle,
// } from "lucide-react";
// import { createAuthClient } from "better-auth/react";

// const authClient = createAuthClient({
//   baseURL:
//     process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:8080",
// });

// export default function SignInPage() {
//   const router = useRouter();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     setError("");

//     if (!email.trim() || !password) {
//       setError("Please enter your email and password.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const result = await authClient.signIn.email({
//         email: email.trim(),
//         password,
//         callbackURL: "/",
//       });

//       if (result.error) {
//         setError(result.error.message || "Invalid email or password.");
//         return;
//       }

//       router.push("/");
//       router.refresh();
//     } catch (err) {
//       console.error("Sign-in error:", err);
//       setError("Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f7f7] px-4 py-8">

//       {/* Main Card */}
//       <div className="relative z-10 w-full max-w-[720px] overflow-hidden rounded-[28px] border border-gray-200 bg-white px-7 py-10 shadow-[0_10px_50px_rgba(0,0,0,0.08)] sm:px-12 sm:py-12 md:px-16">

//         {/* Close Button */}
//         <Link
//           href="/"
//           aria-label="Close sign in page"
//           className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-gray-200 sm:right-7 sm:top-7"
//         >
//           <X size={23} />
//         </Link>

//         {/* Logo */}
//         <Link href="/" className="inline-flex">
//           <div className="flex h-[65px] w-[65px] items-center justify-center rounded-[19px] bg-gradient-to-br from-[#E63C43] to-[#B90019] text-white shadow-md">
//             <span className="text-[35px] font-extrabold tracking-tight">
//               b<span className="text-[20px]">+</span>
//             </span>
//           </div>
//         </Link>

//         {/* Introduction */}
//         <div className="mt-10">
//           <p className="text-[12px] font-bold uppercase tracking-[3px] text-gray-500 sm:text-sm">
//             Your community is waiting
//           </p>

//           <h1 className="mt-6 text-4xl font-extrabold tracking-[-1.5px] text-[#171C26] sm:text-5xl">
//             Welcome back.
//           </h1>

//           <p className="mt-4 text-base text-gray-500 sm:text-lg">
//             Sign in to pick up where you left off.
//           </p>
//         </div>

//         {/* Sign In Form */}
//         <form onSubmit={handleSignIn} className="mt-10 space-y-7">

//           {/* Email */}
//           <div>
//             <label
//               htmlFor="email"
//               className="mb-3 block text-base font-bold text-[#222222] sm:text-lg"
//             >
//               Email address
//             </label>

//             <div className="flex h-[65px] items-center gap-4 rounded-[13px] border border-gray-300 px-5 transition focus-within:border-[#C90019] focus-within:ring-2 focus-within:ring-[#C90019]/10">
//               <Mail size={25} className="shrink-0 text-gray-500" />

//               <input
//                 id="email"
//                 type="email"
//                 autoComplete="email"
//                 placeholder="you@example.com"
//                 value={email}
//                 onChange={(event) => setEmail(event.target.value)}
//                 required
//                 className="h-full w-full bg-transparent text-base text-gray-800 outline-none placeholder:text-gray-400 sm:text-lg"
//               />
//             </div>
//           </div>

//           {/* Password */}
//           <div>
//             <label
//               htmlFor="password"
//               className="mb-3 block text-base font-bold text-[#222222] sm:text-lg"
//             >
//               Password
//             </label>

//             <div className="flex h-[65px] items-center gap-4 rounded-[13px] border border-gray-300 px-5 transition focus-within:border-[#C90019] focus-within:ring-2 focus-within:ring-[#C90019]/10">
//               <LockKeyhole size={25} className="shrink-0 text-gray-500" />

//               <input
//                 id="password"
//                 type={showPassword ? "text" : "password"}
//                 autoComplete="current-password"
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(event) => setPassword(event.target.value)}
//                 required
//                 className="h-full w-full bg-transparent text-base text-gray-800 outline-none placeholder:text-gray-400 sm:text-lg"
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 aria-label={showPassword ? "Hide password" : "Show password"}
//                 className="shrink-0 text-gray-500 transition hover:text-[#C90019]"
//               >
//                 {showPassword ? <Eye size={24} /> : <EyeOff size={24} />}
//               </button>
//             </div>
//           </div>

//           {/* Error Message */}
//           {error && (
//             <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
//               {error}
//             </div>
//           )}

//           {/* Sign In Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="flex h-[70px] w-full items-center justify-center gap-4 rounded-[15px] bg-gradient-to-r from-[#E13D43] to-[#C90019] text-lg font-bold text-white shadow-sm transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70 sm:text-xl"
//           >
//             {loading ? (
//               <>
//                 <LoaderCircle size={23} className="animate-spin" />
//                 Signing in...
//               </>
//             ) : (
//               <>
//                 Sign in
//                 <ArrowRight size={28} />
//               </>
//             )}
//           </button>
//         </form>

//         {/* Create Account */}
//         <div className="mt-12 flex flex-wrap items-center justify-center gap-2 text-center text-base text-gray-500 sm:text-lg">
//           <span>New to BloodBondu?</span>

//           <Link
//             href="/sign-up"
//             className="font-bold text-[#B90019] transition hover:text-[#850012]"
//           >
//             Create an account
//           </Link>
//         </div>

//         {/* Security Note */}
//         <div className="mt-12 flex items-center justify-center gap-2 text-center text-sm text-gray-500">
//           <Heart size={16} className="fill-[#C90019] text-[#C90019]" />
//           <span>Your community. Your chance to save a life.</span>
//         </div>

//         {/* Bottom Wave Decoration */}
//         <div className="pointer-events-none absolute bottom-0 left-0 -z-0 h-[100px] w-full overflow-hidden">
//           <svg
//             viewBox="0 0 720 120"
//             preserveAspectRatio="none"
//             className="absolute bottom-0 h-full w-full"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M0 20C110 -10 160 100 330 100C490 100 575 -20 720 20V120H0V20Z"
//               fill="#FFF0F1"
//             />
//             <path
//               d="M0 65C140 25 210 120 370 110C530 100 600 25 720 65V120H0V65Z"
//               fill="#FCE1E3"
//               fillOpacity="0.85"
//             />
//           </svg>
//         </div>

//       </div>
//     </main>
//   );
// }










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
import { createAuthClient } from "better-auth/react";

const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:8080",
});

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

      const result = await authClient.signIn.email({
        email: email.trim(),
        password,
        callbackURL: "/",
      });

      if (result.error) {
        setError(result.error.message || "Invalid email or password.");
        return;
      }

      router.push("/");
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
