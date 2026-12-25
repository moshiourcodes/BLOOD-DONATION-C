// "use client";

// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { useState } from "react";
// import { Droplet, Menu, X, LayoutDashboard, LogOut } from "lucide-react";

// import { authClient } from "@/lib/auth-client";

// // Guest navigation
// const guestLinks = [
//   { name: "Donation Requests", href: "/donation-requests" },
//   { name: "Search Donors", href: "/search-donors" },
// ];

// // Authenticated navigation
// const authenticatedLinks = [
//   { name: "Home", href: "/" },
//   { name: "Donation Requests", href: "/donation-requests" },
//   { name: "Blood Request", href: "/blood-request" },
//   { name: "Search Donors", href: "/search-donors" },
//   { name: "Funding", href: "/funding" },
//   { name: "About", href: "/about" },
//   { name: "Contact", href: "/contact" },
// ];

// export default function Navbar() {
//   const pathname = usePathname();
//   const router = useRouter();

//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [loggingOut, setLoggingOut] = useState(false);

//   // Better Auth session
//   const { data: session, isPending } = authClient.useSession();

//   const isLoggedIn = Boolean(session?.user);

//   // Select navigation based on authentication
//   const links = isLoggedIn ? authenticatedLinks : guestLinks;

//   // Active route checker
//   const isActive = (href: string) => {
//     return href === "/"
//       ? pathname === "/"
//       : pathname === href || pathname.startsWith(`${href}/`);
//   };

//   // Logout
//   const handleLogout = async () => {
//     try {
//       setLoggingOut(true);

//       await authClient.signOut();

//       setMobileOpen(false);
//       router.push("/sign-in");
//       router.refresh();
//     } catch (error) {
//       console.error("Logout failed:", error);
//     } finally {
//       setLoggingOut(false);
//     }
//   };

//   return (
//     <>
//       <header className="fixed inset-x-0 top-0 z-50 h-19 w-screen bg-white text-[#171717] shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
//         <nav className="mx-auto flex h-full w-full max-w-336 items-center justify-between px-6 sm:px-8 lg:px-10">
//           {/* Logo */}
//           <Link
//             href="/"
//             className="flex shrink-0 items-center gap-1.5"
//             aria-label="BloodBondu Home"
//           >
//             <Droplet
//               size={29}
//               strokeWidth={2.8}
//               className="fill-[#C90019] text-[#C90019]"
//             />

//             <span className="whitespace-nowrap text-[19px] font-extrabold tracking-[-0.7px] text-[#920014]">
//               BloodBondu
//             </span>
//           </Link>

//           {/* Desktop links */}
//           <div className="hidden items-center gap-1.25 lg:flex">
//             {isPending ? (
//               <div className="h-9 w-64 animate-pulse rounded-lg bg-gray-100" />
//             ) : (
//               links.map((link) => (
//                 <Link
//                   key={link.href}
//                   href={link.href}
//                   className={`whitespace-nowrap rounded-[11px] px-3 py-2.25 text-[12px] font-semibold transition-colors duration-200 ${
//                     isActive(link.href)
//                       ? "bg-[#FFF0F1] text-[#B90019]"
//                       : "text-[#171717] hover:bg-[#FFF0F1] hover:text-[#B90019]"
//                   }`}
//                 >
//                   {link.name}
//                 </Link>
//               ))
//             )}
//           </div>

//           {/* Desktop authentication buttons */}
//           <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
//             {isPending ? (
//               <div className="h-9 w-32 animate-pulse rounded-full bg-gray-100" />
//             ) : isLoggedIn ? (
//               <>
//                 <Link
//                   href="/dashboard"
//                   className={`flex h-8.25 items-center gap-2 rounded-full border px-3.75 text-[12px] font-semibold transition-colors ${
//                     pathname.startsWith("/dashboard")
//                       ? "border-[#B90019] bg-[#FFF0F1] text-[#B90019]"
//                       : "border-[#B90019] text-[#A90017] hover:bg-[#FFF0F1]"
//                   }`}
//                 >
//                   <LayoutDashboard size={15} />
//                   Dashboard
//                 </Link>

//                 <button
//                   type="button"
//                   onClick={handleLogout}
//                   disabled={loggingOut}
//                   className="flex h-8.25 items-center gap-2 whitespace-nowrap rounded-full bg-[#C90019] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#A90017] disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   <LogOut size={15} />
//                   {loggingOut ? "Logging out..." : "Logout"}
//                 </button>
//               </>
//             ) : (
//               <>
//                 <Link
//                   href="/sign-in"
//                   className="flex h-8.25 min-w-14 items-center justify-center rounded-full border border-[#B90019] px-3.75 text-[12px] font-semibold text-[#A90017] transition-colors hover:bg-[#FFF0F1]"
//                 >
//                   Sign In
//                 </Link>

//                 <Link
//                   href="/sign-up"
//                   className="flex h-8.25 items-center justify-center whitespace-nowrap rounded-full bg-[#C90019] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#A90017]"
//                 >
//                   Join as a Donor
//                 </Link>
//               </>
//             )}
//           </div>

//           {/* Mobile button */}
//           <button
//             type="button"
//             aria-label={mobileOpen ? "Close menu" : "Open menu"}
//             aria-expanded={mobileOpen}
//             onClick={() => setMobileOpen((prev) => !prev)}
//             className="flex h-9 w-9 items-center justify-center rounded-lg text-[#B90019] hover:bg-[#FFF0F1] lg:hidden"
//           >
//             {mobileOpen ? <X size={23} /> : <Menu size={23} />}
//           </button>
//         </nav>

//         {/* Mobile menu */}
//         {mobileOpen && (
//           <div className="absolute left-0 top-full w-full border-t border-[#F2E5E7] bg-white px-6 py-4 shadow-lg lg:hidden">
//             {isPending ? (
//               <div className="h-24 animate-pulse rounded-lg bg-gray-100" />
//             ) : (
//               <>
//                 <div className="flex flex-col gap-1">
//                   {links.map((link) => (
//                     <Link
//                       key={link.href}
//                       href={link.href}
//                       onClick={() => setMobileOpen(false)}
//                       className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
//                         isActive(link.href)
//                           ? "bg-[#FFF0F1] text-[#B90019]"
//                           : "text-[#171717] hover:bg-[#FFF0F1] hover:text-[#B90019]"
//                       }`}
//                     >
//                       {link.name}
//                     </Link>
//                   ))}
//                 </div>

//                 {/* Mobile authentication buttons */}
//                 <div className="mt-4 flex gap-3 border-t border-gray-100 pt-4">
//                   {isLoggedIn ? (
//                     <>
//                       <Link
//                         href="/dashboard"
//                         onClick={() => setMobileOpen(false)}
//                         className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#B90019] py-2.5 text-sm font-semibold text-[#A90017] hover:bg-[#FFF0F1]"
//                       >
//                         <LayoutDashboard size={16} />
//                         Dashboard
//                       </Link>

//                       <button
//                         type="button"
//                         onClick={handleLogout}
//                         disabled={loggingOut}
//                         className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C90019] py-2.5 text-sm font-semibold text-white hover:bg-[#A90017] disabled:opacity-60"
//                       >
//                         <LogOut size={16} />
//                         {loggingOut ? "Logging out..." : "Logout"}
//                       </button>
//                     </>
//                   ) : (
//                     <>
//                       <Link
//                         href="/sign-in"
//                         onClick={() => setMobileOpen(false)}
//                         className="flex-1 rounded-full border border-[#B90019] py-2.5 text-center text-sm font-semibold text-[#A90017]"
//                       >
//                         Sign In
//                       </Link>

//                       <Link
//                         href="/sign-up"
//                         onClick={() => setMobileOpen(false)}
//                         className="flex-1 rounded-full bg-[#C90019] py-2.5 text-center text-sm font-semibold text-white"
//                       >
//                         Join as a Donor
//                       </Link>
//                     </>
//                   )}
//                 </div>
//               </>
//             )}
//           </div>
//         )}
//       </header>

//       {/* Space reserved for fixed navbar */}
//       <div aria-hidden="true" className="h-19 w-full" />
//     </>
//   );
// }



















"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Droplet,
  Menu,
  X,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

const guestLinks = [
  { name: "Donation Requests", href: "/donation-requests" },
  { name: "Search Donors", href: "/search-donors" },
];

const authenticatedLinks = [
  { name: "Home", href: "/" },
  { name: "Donation Requests", href: "/donation-requests" },
  { name: "Blood Request", href: "/blood-request" },
  { name: "Search Donors", href: "/search-donors" },
  { name: "Funding", href: "/funding" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const { data: session, isPending } = authClient.useSession();

  const isLoggedIn = Boolean(session?.user);

  // Get dashboard from the authenticated database role.
  const role = session?.user?.role;

  const dashboardPath =
    role === "admin"
      ? "/dashboard/admin"
      : role === "volunteer"
        ? "/dashboard/volunteer"
        : "/dashboard/donor";

  const links = isLoggedIn ? authenticatedLinks : guestLinks;

  const isActive = (href: string) => {
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      await authClient.signOut();

      setMobileOpen(false);
      router.push("/sign-in");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  const handleDashboardClick = () => {
    setMobileOpen(false);
    router.push(dashboardPath);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-19 w-screen bg-white text-[#171717] shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
        <nav className="mx-auto flex h-full w-full max-w-336 items-center justify-between px-6 sm:px-8 lg:px-10">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-1.5"
            aria-label="BloodBondu Home"
          >
            <Droplet
              size={29}
              strokeWidth={2.8}
              className="fill-[#C90019] text-[#C90019]"
            />

            <span className="whitespace-nowrap text-[19px] font-extrabold tracking-[-0.7px] text-[#920014]">
              BloodBondu
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1.25 lg:flex">
            {isPending ? (
              <div className="h-9 w-64 animate-pulse rounded-lg bg-gray-100" />
            ) : (
              links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap rounded-[11px] px-3 py-2.25 text-[12px] font-semibold transition-colors duration-200 ${
                    isActive(link.href)
                      ? "bg-[#FFF0F1] text-[#B90019]"
                      : "text-[#171717] hover:bg-[#FFF0F1] hover:text-[#B90019]"
                  }`}
                >
                  {link.name}
                </Link>
              ))
            )}
          </div>

          {/* Desktop authentication */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            {isPending ? (
              <div className="h-9 w-32 animate-pulse rounded-full bg-gray-100" />
            ) : isLoggedIn ? (
              <>
                <button
                  type="button"
                  onClick={handleDashboardClick}
                  className={`flex h-8.25 items-center gap-2 rounded-full border px-3.75 text-[12px] font-semibold transition-colors ${
                    pathname.startsWith("/dashboard")
                      ? "border-[#B90019] bg-[#FFF0F1] text-[#B90019]"
                      : "border-[#B90019] text-[#A90017] hover:bg-[#FFF0F1]"
                  }`}
                >
                  <LayoutDashboard size={15} />
                  Dashboard
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex h-8.25 items-center gap-2 whitespace-nowrap rounded-full bg-[#C90019] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#A90017] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <LogOut size={15} />
                  {loggingOut ? "Logging out..." : "Logout"}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="flex h-8.25 min-w-14 items-center justify-center rounded-full border border-[#B90019] px-3.75 text-[12px] font-semibold text-[#A90017] transition-colors hover:bg-[#FFF0F1]"
                >
                  Sign In
                </Link>

                <Link
                  href="/sign-up"
                  className="flex h-8.25 items-center justify-center whitespace-nowrap rounded-full bg-[#C90019] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#A90017]"
                >
                  Join as a Donor
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#B90019] hover:bg-[#FFF0F1] lg:hidden"
          >
            {mobileOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="absolute left-0 top-full w-full border-t border-[#F2E5E7] bg-white px-6 py-4 shadow-lg lg:hidden">
            {isPending ? (
              <div className="h-24 animate-pulse rounded-lg bg-gray-100" />
            ) : (
              <>
                <div className="flex flex-col gap-1">
                  {links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                        isActive(link.href)
                          ? "bg-[#FFF0F1] text-[#B90019]"
                          : "text-[#171717] hover:bg-[#FFF0F1] hover:text-[#B90019]"
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>

                {/* Mobile authentication */}
                <div className="mt-4 flex gap-3 border-t border-gray-100 pt-4">
                  {isLoggedIn ? (
                    <>
                      <button
                        type="button"
                        onClick={handleDashboardClick}
                        className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#B90019] py-2.5 text-sm font-semibold text-[#A90017] hover:bg-[#FFF0F1]"
                      >
                        <LayoutDashboard size={16} />
                        Dashboard
                      </button>

                      <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C90019] py-2.5 text-sm font-semibold text-white hover:bg-[#A90017] disabled:opacity-60"
                      >
                        <LogOut size={16} />
                        {loggingOut ? "Logging out..." : "Logout"}
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/sign-in"
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 rounded-full border border-[#B90019] py-2.5 text-center text-sm font-semibold text-[#A90017]"
                      >
                        Sign In
                      </Link>

                      <Link
                        href="/sign-up"
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 rounded-full bg-[#C90019] py-2.5 text-center text-sm font-semibold text-white"
                      >
                        Join as a Donor
                      </Link>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </header>

      {/* Space reserved for fixed navbar */}
      <div aria-hidden="true" className="h-19 w-full" />
    </>
  );
}
