
// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import {
//   X,
//   UserRound,
//   Mail,
//   LockKeyhole,
//   MapPin,
//   Droplet,
//   Eye,
//   EyeOff,
//   ArrowRight,
//   LoaderCircle,
//   Heart,
// } from "lucide-react";
// import { authClient } from "@/lib/auth-client";

// const bloodGroups = [
//   "A+",
//   "A-",
//   "B+",
//   "B-",
//   "AB+",
//   "AB-",
//   "O+",
//   "O-",
// ];

// const districts = [
//   "Bagerhat", "Bandarban", "Barguna", "Barishal", "Bhola",
//   "Bogura", "Brahmanbaria", "Chandpur", "Chattogram",
//   "Chuadanga", "Cumilla", "Cox's Bazar", "Dhaka",
//   "Dinajpur", "Faridpur", "Feni", "Gaibandha", "Gazipur",
//   "Gopalganj", "Habiganj", "Jamalpur", "Jashore",
//   "Jhalokathi", "Jhenaidah", "Joypurhat", "Khagrachhari",
//   "Khulna", "Kishoreganj", "Kurigram", "Kushtia",
//   "Lakshmipur", "Lalmonirhat", "Madaripur", "Magura",
//   "Manikganj", "Meherpur", "Moulvibazar", "Munshiganj",
//   "Mymensingh", "Naogaon", "Narail", "Narayanganj",
//   "Narsingdi", "Natore", "Netrokona", "Nilphamari",
//   "Noakhali", "Pabna", "Panchagarh", "Patuakhali",
//   "Pirojpur", "Rajbari", "Rajshahi", "Rangamati",
//   "Rangpur", "Satkhira", "Shariatpur", "Sherpur",
//   "Sirajganj", "Sunamganj", "Sylhet", "Tangail",
//   "Thakurgaon",
// ];

// export default function SignUpPage() {
//   const router = useRouter();

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [bloodGroup, setBloodGroup] = useState("");
//   const [district, setDistrict] = useState("");
//   const [upazila, setUpazila] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const handleSignUp = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     if (loading || success) return;

//     setError("");
//     setSuccess("");

//     if (
//       !name.trim() ||
//       !email.trim() ||
//       !bloodGroup ||
//       !district ||
//       !upazila.trim() ||
//       !password ||
//       !confirmPassword
//     ) {
//       setError("Please complete all fields.");
//       return;
//     }

//     if (password.length < 6) {
//       setError("Password must be at least 6 characters.");
//       return;
//     }

//     if (password !== confirmPassword) {
//       setError("Passwords do not match.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const result = await authClient.signUp.email({
//         name: name.trim(),
//         email: email.trim(),
//         password,
//         bloodGroup,
//         district,
//         upazila: upazila.trim(),
//         callbackURL: "/",
//       });

//       if (result.error) {
//         setError(result.error.message || "Unable to create your account.");
//         return;
//       }

//       setSuccess("Account created successfully! Redirecting...");
//       setTimeout(() => {
//         router.push("/");
//         router.refresh();
//       }, 900);
//     } catch (err) {
//       console.error("Sign-up error:", err);
//       setError("Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const inputClass =
//     "h-[46px] w-full rounded-lg border border-gray-200 bg-white px-3.5 text-sm text-[#252525] outline-none transition placeholder:text-gray-400 focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10";

//   return (
//     <main className="flex min-h-screen items-center justify-center bg-[#f7f7f7] px-3 py-6 sm:px-5">
//       <div className="relative w-full max-w-[490px] overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 py-6 shadow-[0_8px_35px_rgba(0,0,0,0.07)] sm:px-8 sm:py-7">

//         {/* Close button */}
//         <Link
//           href="/"
//           aria-label="Close sign up page"
//           className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-gray-200"
//         >
//           <X size={18} />
//         </Link>

//         {/* Logo */}
//         <Link href="/" className="inline-flex">
//           <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#E63C43] to-[#B90019] text-white shadow-sm">
//             <span className="text-2xl font-extrabold">
//               b<span className="text-sm">+</span>
//             </span>
//           </div>
//         </Link>

//         {/* Heading */}
//         <div className="mb-6 mt-5">
//           <p className="text-[10px] font-bold uppercase tracking-[2px] text-gray-500">
//             Your community is waiting
//           </p>

//           <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#171C26]">
//             Join the good.
//           </h1>

//           <p className="mt-2 text-sm text-gray-500">
//             Create your donor profile and be there for someone.
//           </p>
//         </div>

//         {/* Sign-up form */}
//         <form onSubmit={handleSignUp} className="space-y-4">

//           {/* Name */}
//           <div>
//             <label htmlFor="name" className="mb-1.5 block text-xs font-bold text-[#333]">
//               Your name
//             </label>

//             <div className="relative">
//               <UserRound className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
//               <input
//                 id="name"
//                 type="text"
//                 placeholder="Your full name"
//                 autoComplete="name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 className={`${inputClass} pl-10`}
//                 required
//               />
//             </div>
//           </div>

//           {/* Email */}
//           <div>
//             <label htmlFor="email" className="mb-1.5 block text-xs font-bold text-[#333]">
//               Email address
//             </label>

//             <div className="relative">
//               <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
//               <input
//                 id="email"
//                 type="email"
//                 placeholder="you@example.com"
//                 autoComplete="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className={`${inputClass} pl-10`}
//                 required
//               />
//             </div>
//           </div>

//           {/* Blood group */}
//           <div>
//             <label htmlFor="bloodGroup" className="mb-1.5 block text-xs font-bold text-[#333]">
//               Blood group
//             </label>

//             <div className="relative">
//               <Droplet className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C90019]" size={17} />

//               <select
//                 id="bloodGroup"
//                 value={bloodGroup}
//                 onChange={(e) => setBloodGroup(e.target.value)}
//                 className={`${inputClass} appearance-none pl-10`}
//                 required
//               >
//                 <option value="">Select blood group</option>
//                 {bloodGroups.map((group) => (
//                   <option key={group} value={group}>
//                     {group}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* District */}
//           <div>
//             <label htmlFor="district" className="mb-1.5 block text-xs font-bold text-[#333]">
//               District
//             </label>

//             <div className="relative">
//               <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C90019]" size={17} />

//               <select
//                 id="district"
//                 value={district}
//                 onChange={(e) => setDistrict(e.target.value)}
//                 className={`${inputClass} appearance-none pl-10`}
//                 required
//               >
//                 <option value="">Select district</option>
//                 {districts.map((item) => (
//                   <option key={item} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* Upazila */}
//           <div>
//             <label htmlFor="upazila" className="mb-1.5 block text-xs font-bold text-[#333]">
//               Upazila
//             </label>

//             <input
//               id="upazila"
//               type="text"
//               placeholder="Your upazila"
//               value={upazila}
//               onChange={(e) => setUpazila(e.target.value)}
//               className={inputClass}
//               required
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label htmlFor="password" className="mb-1.5 block text-xs font-bold text-[#333]">
//               Password
//             </label>

//             <div className="relative">
//               <LockKeyhole className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />

//               <input
//                 id="password"
//                 type={showPassword ? "text" : "password"}
//                 placeholder="At least 6 characters"
//                 autoComplete="new-password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className={`${inputClass} pl-10 pr-11`}
//                 required
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 aria-label={showPassword ? "Hide password" : "Show password"}
//                 className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#C90019]"
//               >
//                 {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
//               </button>
//             </div>
//           </div>

//           {/* Confirm password */}
//           <div>
//             <label htmlFor="confirmPassword" className="mb-1.5 block text-xs font-bold text-[#333]">
//               Confirm password
//             </label>

//             <div className="relative">
//               <LockKeyhole className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />

//               <input
//                 id="confirmPassword"
//                 type={showConfirmPassword ? "text" : "password"}
//                 placeholder="Re-enter your password"
//                 autoComplete="new-password"
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//                 className={`${inputClass} pl-10 pr-11`}
//                 required
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                 aria-label={showConfirmPassword ? "Hide password" : "Show password"}
//                 className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#C90019]"
//               >
//                 {showConfirmPassword ? <Eye size={18} /> : <EyeOff size={18} />}
//               </button>
//             </div>
//           </div>

//           {/* Feedback */}
//           {error && (
//             <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-700">
//               {error}
//             </div>
//           )}

//           {success && (
//             <div className="rounded-lg border border-green-200 bg-green-50 px-3 py-2.5 text-xs font-medium text-green-700">
//               {success}
//             </div>
//           )}

//           {/* Create account */}
//           <button
//             type="submit"
//             disabled={loading || Boolean(success)}
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E13D43] to-[#C90019] text-sm font-bold text-white shadow-sm transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
//           >
//             {loading || success ? (
//               <>
//                 <LoaderCircle size={18} className="animate-spin" />
//                 {success ? "Account created!" : "Creating account..."}
//               </>
//             ) : (
//               <>
//                 Create donor account
//                 <ArrowRight size={18} />
//               </>
//             )}
//           </button>
//         </form>

//         {/* Sign in link */}
//         <div className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-gray-500">
//           <span>Already part of the community?</span>
//           <Link
//             href="/sign-in"
//             className="font-bold text-[#B90019] hover:text-[#850012]"
//           >
//             Sign in
//           </Link>
//         </div>

//         {/* Footer note */}
//         <div className="mt-5 flex items-center justify-center gap-1.5 text-center text-[10px] text-gray-400">
//           <Heart size={12} className="fill-[#C90019] text-[#C90019]" />
//           <span>Your community. Your chance to save a life.</span>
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
  X,
  UserRound,
  Mail,
  LockKeyhole,
  MapPin,
  Droplet,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  Heart,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const bloodGroups = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
];

const districts = [
  "Bagerhat", "Bandarban", "Barguna", "Barishal", "Bhola",
  "Bogura", "Brahmanbaria", "Chandpur", "Chattogram",
  "Chuadanga", "Cumilla", "Cox's Bazar", "Dhaka",
  "Dinajpur", "Faridpur", "Feni", "Gaibandha", "Gazipur",
  "Gopalganj", "Habiganj", "Jamalpur", "Jashore",
  "Jhalokathi", "Jhenaidah", "Joypurhat", "Khagrachhari",
  "Khulna", "Kishoreganj", "Kurigram", "Kushtia",
  "Lakshmipur", "Lalmonirhat", "Madaripur", "Magura",
  "Manikganj", "Meherpur", "Moulvibazar", "Munshiganj",
  "Mymensingh", "Naogaon", "Narail", "Narayanganj",
  "Narsingdi", "Natore", "Netrokona", "Nilphamari",
  "Noakhali", "Pabna", "Panchagarh", "Patuakhali",
  "Pirojpur", "Rajbari", "Rajshahi", "Rangamati",
  "Rangpur", "Satkhira", "Shariatpur", "Sherpur",
  "Sirajganj", "Sunamganj", "Sylhet", "Tangail",
  "Thakurgaon",
];

export default function SignUpPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Public signup always uses donor.
  const [role] = useState<"donor">("donor");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignUp = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (loading || success) return;

    setError("");
    setSuccess("");

    if (
      !name.trim() ||
      !email.trim() ||
      !bloodGroup ||
      !district ||
      !upazila.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please complete all fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const result = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        bloodGroup,
        district,
        upazila: upazila.trim(),
        callbackURL: "/",
      });

      if (result.error) {
        setError(
          result.error.message || "Unable to create your account."
        );
        return;
      }

      setSuccess("Account created successfully! Redirecting...");

      setTimeout(() => {
        router.push("/");
        router.refresh();
      }, 900);
    } catch (err) {
      console.error("Sign-up error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "h-[46px] w-full rounded-lg border border-gray-200 bg-white px-3.5 text-sm text-[#252525] outline-none transition placeholder:text-gray-400 focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f7f7] px-3 py-6 sm:px-5">
      <div className="relative w-full max-w-[490px] overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 py-6 shadow-[0_8px_35px_rgba(0,0,0,0.07)] sm:px-8 sm:py-7">

        {/* Close button */}
        <Link
          href="/"
          aria-label="Close sign up page"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-gray-200"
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

        {/* Heading */}
        <div className="mb-6 mt-5">
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-gray-500">
            Your community is waiting
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#171C26]">
            Join the good.
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Create your donor profile and be there for someone.
          </p>
        </div>

        {/* Sign-up form */}
        <form onSubmit={handleSignUp} className="space-y-4">

          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-xs font-bold text-[#333]"
            >
              Your name
            </label>

            <div className="relative">
              <UserRound
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                size={17}
              />

              <input
                id="name"
                type="text"
                placeholder="Your full name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`${inputClass} pl-10`}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-bold text-[#333]"
            >
              Email address
            </label>

            <div className="relative">
              <Mail
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                size={17}
              />

              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`${inputClass} pl-10`}
                required
              />
            </div>
          </div>

          {/* Choose role */}
          <div>
            <label
              htmlFor="role"
              className="mb-1.5 block text-xs font-bold text-[#333]"
            >
              Choose your role
            </label>

            <div className="relative">
              <ShieldCheck
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <select
                id="role"
                value={role}
                onChange={() => {
                  // Public users cannot change their assigned role.
                }}
                className={`${inputClass} appearance-none pl-10 pr-10`}
              >
                <option value="donor">Donor</option>
                <option value="volunteer" disabled>
                  Volunteer — Admin approval required
                </option>
                <option value="admin" disabled>
                  Admin — Authorized provisioning only
                </option>
              </select>

              <ChevronDown
                size={17}
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>

            <p className="mt-1.5 text-[11px] leading-5 text-gray-500">
              Donor accounts are available for public registration.
              Volunteer and Admin accounts require authorized provisioning.
            </p>
          </div>

          {/* Blood group */}
          <div>
            <label
              htmlFor="bloodGroup"
              className="mb-1.5 block text-xs font-bold text-[#333]"
            >
              Blood group
            </label>

            <div className="relative">
              <Droplet
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C90019]"
                size={17}
              />

              <select
                id="bloodGroup"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className={`${inputClass} appearance-none pl-10`}
                required
              >
                <option value="">Select blood group</option>
                {bloodGroups.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* District */}
          <div>
            <label
              htmlFor="district"
              className="mb-1.5 block text-xs font-bold text-[#333]"
            >
              District
            </label>

            <div className="relative">
              <MapPin
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C90019]"
                size={17}
              />

              <select
                id="district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className={`${inputClass} appearance-none pl-10`}
                required
              >
                <option value="">Select district</option>
                {districts.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Upazila */}
          <div>
            <label
              htmlFor="upazila"
              className="mb-1.5 block text-xs font-bold text-[#333]"
            >
              Upazila
            </label>

            <input
              id="upazila"
              type="text"
              placeholder="Your upazila"
              value={upazila}
              onChange={(e) => setUpazila(e.target.value)}
              className={inputClass}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-xs font-bold text-[#333]"
            >
              Password
            </label>

            <div className="relative">
              <LockKeyhole
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                size={17}
              />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="At least 8 characters"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${inputClass} pl-10 pr-11`}
                minLength={8}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#C90019]"
              >
                {showPassword ? (
                  <Eye size={18} />
                ) : (
                  <EyeOff size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Confirm password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-1.5 block text-xs font-bold text-[#333]"
            >
              Confirm password
            </label>

            <div className="relative">
              <LockKeyhole
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                size={17}
              />

              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`${inputClass} pl-10 pr-11`}
                minLength={8}
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide password"
                    : "Show password"
                }
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#C90019]"
              >
                {showConfirmPassword ? (
                  <Eye size={18} />
                ) : (
                  <EyeOff size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Feedback */}
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}

          {success && (
            <div
              role="status"
              className="rounded-lg border border-green-200 bg-green-50 px-3 py-2.5 text-xs font-medium text-green-700"
            >
              {success}
            </div>
          )}

          {/* Create account */}
          <button
            type="submit"
            disabled={loading || Boolean(success)}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E13D43] to-[#C90019] text-sm font-bold text-white shadow-sm transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading || success ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                {success ? "Account created!" : "Creating account..."}
              </>
            ) : (
              <>
                Create donor account
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {/* Sign in link */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5 text-center text-xs text-gray-500">
          <span>Already part of the community?</span>
          <Link
            href="/sign-in"
            className="font-bold text-[#B90019] hover:text-[#850012]"
          >
            Sign in
          </Link>
        </div>

        {/* Footer note */}
        <div className="mt-5 flex items-center justify-center gap-1.5 text-center text-[10px] text-gray-400">
          <Heart size={12} className="fill-[#C90019] text-[#C90019]" />
          <span>Your community. Your chance to save a life.</span>
        </div>
      </div>
    </main>
  );
}
