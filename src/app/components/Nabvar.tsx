
// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useState } from "react";
// import { Droplet, Menu, X } from "lucide-react";

// const links = [
//   { name: "Home", href: "/" },
//   { name: "Donation Requests", href: "/donation-requests" },
//   { name: "Search Donors", href: "/search-donors" },
//   { name: "Funding", href: "/funding" },
//   { name: "About", href: "/about" },
//   { name: "Contact", href: "/contact" },
// ];

// export default function Navbar() {
//   const pathname = usePathname();
//   const [mobileOpen, setMobileOpen] = useState(false);

//   return (
//     <>
//       <header className="fixed inset-x-0 top-0 z-50 h-[76px] w-screen bg-white text-[#171717] shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
//         <nav className="mx-auto flex h-full w-full max-w-[1344px] items-center justify-between px-6 sm:px-8 lg:px-10">

//           {/* Logo */}
//           <Link
//             href="/"
//             className="flex shrink-0 items-center gap-[6px]"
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
//           <div className="hidden items-center gap-[5px] lg:flex">
//             {links.map((link) => {
//               const active =
//                 link.href === "/"
//                   ? pathname === "/"
//                   : pathname === link.href ||
//                     pathname.startsWith(`${link.href}/`);

//               return (
//                 <Link
//                   key={link.href}
//                   href={link.href}
//                   className={`whitespace-nowrap rounded-[11px] px-[12px] py-[9px] text-[12px] font-semibold transition-colors duration-200 ${
//                     active
//                       ? "bg-[#FFF0F1] text-[#B90019]"
//                       : "text-[#171717] hover:bg-[#FFF0F1] hover:text-[#B90019]"
//                   }`}
//                 >
//                   {link.name}
//                 </Link>
//               );
//             })}
//           </div>

//           {/* Desktop buttons */}
//           <div className="hidden shrink-0 items-center gap-[10px] lg:flex">
//             <Link
//               href="/login"
//               className="flex h-[33px] min-w-[56px] items-center justify-center rounded-full border border-[#B90019] px-[15px] text-[12px] font-semibold text-[#A90017] transition-colors hover:bg-[#FFF0F1]"
//             >
//               SignIn
//             </Link>

//             <Link
//               href="/register"
//               className="flex h-[33px] items-center justify-center whitespace-nowrap rounded-full bg-[#C90019] px-[16px] text-[12px] font-semibold text-white transition-colors hover:bg-[#A90017]"
//             >
//               Join as a Donor
//             </Link>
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
//             <div className="flex flex-col gap-1">
//               {links.map((link) => {
//                 const active =
//                   link.href === "/"
//                     ? pathname === "/"
//                     : pathname === link.href ||
//                       pathname.startsWith(`${link.href}/`);

//                 return (
//                   <Link
//                     key={link.href}
//                     href={link.href}
//                     onClick={() => setMobileOpen(false)}
//                     className={`rounded-lg px-4 py-3 text-sm font-semibold ${
//                       active
//                         ? "bg-[#FFF0F1] text-[#B90019]"
//                         : "text-[#171717] hover:bg-[#FFF0F1]"
//                     }`}
//                   >
//                     {link.name}
//                   </Link>
//                 );
//               })}
//             </div>

//             <div className="mt-4 flex gap-3 border-t border-gray-100 pt-4">
//               <Link
//                 href="/login"
//                 onClick={() => setMobileOpen(false)}
//                 className="flex-1 rounded-full border border-[#B90019] py-2.5 text-center text-sm font-semibold text-[#A90017]"
//               >
//                 Login
//               </Link>

//               <Link
//                 href="/register"
//                 onClick={() => setMobileOpen(false)}
//                 className="flex-1 rounded-full bg-[#C90019] py-2.5 text-center text-sm font-semibold text-white"
//               >
//                 Join as a Donor
//               </Link>
//             </div>
//           </div>
//         )}
//       </header>

//       {/* Space reserved for fixed navbar */}
//       <div aria-hidden="true" className="h-[76px] w-full" />
//     </>
//   );
// }

















"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Droplet, Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "/" },
  { name: "Donation Requests", href: "/donation-requests" },
  { name: "Search Donors", href: "/search-donors" },
  { name: "Funding", href: "/funding" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-[76px] w-screen bg-white text-[#171717] shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
        <nav className="mx-auto flex h-full w-full max-w-[1344px] items-center justify-between px-6 sm:px-8 lg:px-10">

          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-[6px]"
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

          {/* Desktop links */}
          <div className="hidden items-center gap-[5px] lg:flex">
            {links.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap rounded-[11px] px-[12px] py-[9px] text-[12px] font-semibold transition-colors duration-200 ${
                    active
                      ? "bg-[#FFF0F1] text-[#B90019]"
                      : "text-[#171717] hover:bg-[#FFF0F1] hover:text-[#B90019]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop buttons */}
          <div className="hidden shrink-0 items-center gap-[10px] lg:flex">
            <Link
              href="/sign-in"
              className="flex h-[33px] min-w-[56px] items-center justify-center rounded-full border border-[#B90019] px-[15px] text-[12px] font-semibold text-[#A90017] transition-colors hover:bg-[#FFF0F1]"
            >
              Sign In
            </Link>

            <Link
              href="/sign-up"
              className="flex h-[33px] items-center justify-center whitespace-nowrap rounded-full bg-[#C90019] px-[16px] text-[12px] font-semibold text-white transition-colors hover:bg-[#A90017]"
            >
              Join as a Donor
            </Link>
          </div>

          {/* Mobile button */}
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
            <div className="flex flex-col gap-1">
              {links.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href ||
                      pathname.startsWith(`${link.href}/`);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-4 py-3 text-sm font-semibold ${
                      active
                        ? "bg-[#FFF0F1] text-[#B90019]"
                        : "text-[#171717] hover:bg-[#FFF0F1]"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Mobile authentication buttons */}
            <div className="mt-4 flex gap-3 border-t border-gray-100 pt-4">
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
            </div>
          </div>
        )}
      </header>

      {/* Space reserved for fixed navbar */}
      <div aria-hidden="true" className="h-[76px] w-full" />
    </>
  );
}
