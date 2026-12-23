
// "use client";

// import { useMemo, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Search,
//   MapPin,
//   UserRound,
//   Heart,
//   CheckCircle2,
//   Droplet,
//   Users,
//   MapPinned,
//   X,
//   ChevronDown,
//   SearchX,
// } from "lucide-react";

// type Donor = {
//   id: number;
//   name: string;
//   bloodGroup: string;
//   district: string;
//   upazila: string;
//   availability: string;
//   lastDonation: string;
// };

// const donors: Donor[] = [
//   {
//     id: 1,
//     name: "Rahim Ahmed",
//     bloodGroup: "A+",
//     district: "Gazipur",
//     upazila: "Tongi",
//     availability: "Available",
//     lastDonation: "2026-08-12",
//   },
//   {
//     id: 2,
//     name: "Karim Hasan",
//     bloodGroup: "B+",
//     district: "Dhaka",
//     upazila: "Uttara",
//     availability: "Available",
//     lastDonation: "2026-09-15",
//   },
//   {
//     id: 3,
//     name: "Sadia Akter",
//     bloodGroup: "O+",
//     district: "Gazipur",
//     upazila: "Sreepur",
//     availability: "Available",
//     lastDonation: "2026-07-20",
//   },
//   {
//     id: 4,
//     name: "Tanvir Hossain",
//     bloodGroup: "AB+",
//     district: "Dhaka",
//     upazila: "Mirpur",
//     availability: "Available",
//     lastDonation: "2026-10-05",
//   },
//   {
//     id: 5,
//     name: "Nusrat Jahan",
//     bloodGroup: "A-",
//     district: "Gazipur",
//     upazila: "Kaliakair",
//     availability: "Available",
//     lastDonation: "2026-06-18",
//   },
//   {
//     id: 6,
//     name: "Sakib Rahman",
//     bloodGroup: "O-",
//     district: "Dhaka",
//     upazila: "Dhanmondi",
//     availability: "Available",
//     lastDonation: "2026-09-22",
//   },
//   {
//     id: 7,
//     name: "Mahmud Hasan",
//     bloodGroup: "B-",
//     district: "Gazipur",
//     upazila: "Tongi",
//     availability: "Available",
//     lastDonation: "2026-05-10",
//   },
//   {
//     id: 8,
//     name: "Ayesha Siddika",
//     bloodGroup: "AB-",
//     district: "Dhaka",
//     upazila: "Uttara",
//     availability: "Available",
//     lastDonation: "2026-08-30",
//   },
// ];

// const bloodGroups = [
//   "All",
//   "A+",
//   "A-",
//   "B+",
//   "B-",
//   "AB+",
//   "AB-",
//   "O+",
//   "O-",
// ];

// const districts = ["All Districts", "Dhaka", "Gazipur"];

// const upazilas = [
//   "All Upazilas",
//   "Tongi",
//   "Uttara",
//   "Sreepur",
//   "Mirpur",
//   "Kaliakair",
//   "Dhanmondi",
// ];

// export default function SearchDonorsPage() {
//   const [bloodGroup, setBloodGroup] = useState("All");
//   const [district, setDistrict] = useState("All Districts");
//   const [upazila, setUpazila] = useState("All Upazilas");
//   const [searchQuery, setSearchQuery] = useState("");

//   const filteredDonors = useMemo(() => {
//     return donors.filter((donor) => {
//       const matchesBlood =
//         bloodGroup === "All" || donor.bloodGroup === bloodGroup;

//       const matchesDistrict =
//         district === "All Districts" || donor.district === district;

//       const matchesUpazila =
//         upazila === "All Upazilas" || donor.upazila === upazila;

//       const matchesSearch =
//         donor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         donor.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         donor.upazila.toLowerCase().includes(searchQuery.toLowerCase());

//       return (
//         matchesBlood &&
//         matchesDistrict &&
//         matchesUpazila &&
//         matchesSearch
//       );
//     });
//   }, [bloodGroup, district, upazila, searchQuery]);

//   const resetFilters = () => {
//     setBloodGroup("All");
//     setDistrict("All Districts");
//     setUpazila("All Upazilas");
//     setSearchQuery("");
//   };

//   return (
//     <main className="min-h-screen bg-[#FFF9FA] pb-20">
//       {/* Hero Section */}
//       <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF0F2] via-white to-[#FFE5E9] px-4 py-16 sm:py-20">
//         <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#F8C8D0]/30 blur-3xl" />
//         <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#EFAAB5]/20 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl">
//           <motion.div
//             initial={{ opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="mx-auto max-w-3xl text-center"
//           >
//             <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F2C2CA] bg-white px-4 py-2 text-sm font-semibold text-[#C90019] shadow-sm">
//               <Heart size={16} className="fill-[#C90019]" />
//               Find a Blood Donor
//             </div>

//             <h1 className="text-4xl font-extrabold tracking-tight text-[#172033] sm:text-5xl lg:text-6xl">
//               Find Blood Donors
//               <span className="mt-2 block text-[#C90019]">
//                 Save Someone&apos;s Life
//               </span>
//             </h1>

//             <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
//               Every drop matters. Search for available blood donors near you
//               and help someone get the blood they urgently need.
//             </p>
//           </motion.div>

//           {/* Search Card */}
//           <motion.div
//             initial={{ opacity: 0, y: 35 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7, delay: 0.2 }}
//             className="mx-auto mt-10 max-w-5xl rounded-3xl border border-[#F5D7DC] bg-white p-5 shadow-xl shadow-[#C90019]/5 sm:p-8"
//           >
//             <div className="mb-6 flex items-center gap-3">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0F2] text-[#C90019]">
//                 <Search size={21} />
//               </div>
//               <div>
//                 <h2 className="text-xl font-bold text-[#172033]">
//                   Search for a blood donor
//                 </h2>
//                 <p className="mt-1 text-sm text-gray-500">
//                   Select your preferred blood group and location.
//                 </p>
//               </div>
//             </div>

//             {/* Search Input */}
//             <div className="mb-5">
//               <label className="mb-2 block text-sm font-semibold text-gray-700">
//                 Search by donor name or location
//               </label>
//               <div className="relative">
//                 <Search
//                   size={19}
//                   className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
//                 />
//                 <input
//                   type="text"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Enter donor name, district or upazila..."
//                   className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-12 pr-4 text-sm text-[#172033] outline-none transition focus:border-[#C90019] focus:ring-4 focus:ring-[#C90019]/10"
//                 />
//               </div>
//             </div>

//             {/* Filters */}
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//               <div>
//                 <label className="mb-2 block text-sm font-semibold text-gray-700">
//                   Blood Group
//                 </label>
//                 <div className="relative">
//                   <Droplet
//                     size={18}
//                     className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C90019]"
//                   />
//                   <select
//                     value={bloodGroup}
//                     onChange={(e) => setBloodGroup(e.target.value)}
//                     className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white pl-10 pr-10 text-sm text-gray-700 outline-none transition focus:border-[#C90019] focus:ring-4 focus:ring-[#C90019]/10"
//                   >
//                     {bloodGroups.map((group) => (
//                       <option key={group} value={group}>
//                         {group === "All" ? "All Blood Groups" : group}
//                       </option>
//                     ))}
//                   </select>
//                   <ChevronDown
//                     size={17}
//                     className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm font-semibold text-gray-700">
//                   District
//                 </label>
//                 <div className="relative">
//                   <MapPin
//                     size={18}
//                     className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C90019]"
//                   />
//                   <select
//                     value={district}
//                     onChange={(e) => {
//                       setDistrict(e.target.value);
//                       setUpazila("All Upazilas");
//                     }}
//                     className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white pl-10 pr-10 text-sm text-gray-700 outline-none transition focus:border-[#C90019] focus:ring-4 focus:ring-[#C90019]/10"
//                   >
//                     {districts.map((item) => (
//                       <option key={item} value={item}>
//                         {item}
//                       </option>
//                     ))}
//                   </select>
//                   <ChevronDown
//                     size={17}
//                     className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm font-semibold text-gray-700">
//                   Upazila
//                 </label>
//                 <div className="relative">
//                   <MapPinned
//                     size={18}
//                     className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C90019]"
//                   />
//                   <select
//                     value={upazila}
//                     onChange={(e) => setUpazila(e.target.value)}
//                     className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white pl-10 pr-10 text-sm text-gray-700 outline-none transition focus:border-[#C90019] focus:ring-4 focus:ring-[#C90019]/10"
//                   >
//                     {upazilas
//                       .filter((item) => {
//                         if (item === "All Upazilas") return true;
//                         if (district === "All Districts") return true;
//                         const donor = donors.find(
//                           (d) => d.upazila === item
//                         );
//                         return donor?.district === district;
//                       })
//                       .map((item) => (
//                         <option key={item} value={item}>
//                           {item}
//                         </option>
//                       ))}
//                   </select>
//                   <ChevronDown
//                     size={17}
//                     className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   />
//                 </div>
//               </div>
//             </div>

//             <div className="mt-6 flex flex-col gap-3 sm:flex-row">
//               <button
//                 type="button"
//                 onClick={() => {
//                   document
//                     .getElementById("donor-results")
//                     ?.scrollIntoView({ behavior: "smooth" });
//                 }}
//                 className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#C90019] px-6 text-sm font-bold text-white shadow-lg shadow-[#C90019]/20 transition hover:-translate-y-0.5 hover:bg-[#A90015]"
//               >
//                 <Search size={18} />
//                 Search Donors
//               </button>
//               <button
//                 type="button"
//                 onClick={resetFilters}
//                 className="flex h-12 items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 text-sm font-semibold text-gray-600 transition hover:border-[#C90019] hover:bg-[#FFF5F6] hover:text-[#C90019]"
//               >
//                 <X size={17} />
//                 Clear Filters
//               </button>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Blood Group Shortcuts */}
//       <section className="mx-auto max-w-7xl px-4 pt-12">
//         <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
//           <div>
//             <h2 className="text-2xl font-bold text-[#172033]">
//               Browse by Blood Group
//             </h2>
//             <p className="mt-1 text-sm text-gray-500">
//               Select a blood group to find matching donors.
//             </p>
//           </div>
//         </div>

//         <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
//           {bloodGroups.slice(1).map((group) => (
//             <motion.button
//               key={group}
//               whileHover={{ y: -4 }}
//               whileTap={{ scale: 0.96 }}
//               onClick={() =>
//                 setBloodGroup((current) =>
//                   current === group ? "All" : group
//                 )
//               }
//               className={`flex flex-col items-center justify-center rounded-2xl border p-4 transition ${
//                 bloodGroup === group
//                   ? "border-[#C90019] bg-[#C90019] text-white shadow-lg shadow-[#C90019]/20"
//                   : "border-[#F3D8DC] bg-white text-[#C90019] hover:border-[#C90019] hover:bg-[#FFF1F3]"
//               }`}
//             >
//               <Droplet
//                 size={21}
//                 className={bloodGroup === group ? "text-white" : "text-[#C90019]"}
//               />
//               <span className="mt-2 text-lg font-extrabold">{group}</span>
//             </motion.button>
//           ))}
//         </div>
//       </section>

//       {/* Donor Results */}
//       <section
//         id="donor-results"
//         className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-16"
//       >
//         <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
//           <div>
//             <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C90019]">
//               <Users size={17} />
//               DONOR DIRECTORY
//             </div>
//             <h2 className="text-2xl font-bold text-[#172033] sm:text-3xl">
//               Available Blood Donors
//             </h2>
//             <p className="mt-2 text-sm text-gray-500">
//               Find people who may be able to help.
//             </p>
//           </div>

//           <div className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#FFF0F2] px-4 py-3 text-sm font-semibold text-[#C90019]">
//             <Users size={17} />
//             {filteredDonors.length} Donors Found
//           </div>
//         </div>

//         {filteredDonors.length > 0 ? (
//           <motion.div
//             layout
//             className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
//           >
//             <AnimatePresence mode="popLayout">
//               {filteredDonors.map((donor, index) => (
//                 <motion.article
//                   layout
//                   key={donor.id}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, scale: 0.95 }}
//                   transition={{ duration: 0.3, delay: index * 0.04 }}
//                   className="group rounded-2xl border border-[#F1E2E4] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#E8B5BD] hover:shadow-xl hover:shadow-[#C90019]/5"
//                 >
//                   <div className="flex items-start justify-between">
//                     <div className="flex items-center gap-3">
//                       <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF0F2] text-[#C90019]">
//                         <UserRound size={24} />
//                       </div>
//                       <div>
//                         <h3 className="font-bold text-[#172033]">
//                           {donor.name}
//                         </h3>
//                         <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
//                           <MapPin size={12} />
//                           {donor.district}, {donor.upazila}
//                         </div>
//                       </div>
//                     </div>

//                     <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF0F2] text-lg font-extrabold text-[#C90019]">
//                       {donor.bloodGroup}
//                     </div>
//                   </div>

//                   <div className="my-5 border-t border-dashed border-gray-200" />

//                   <div className="flex items-center justify-between gap-2">
//                     <span className="flex items-center gap-2 text-sm text-gray-500">
//                       <CheckCircle2 size={16} className="text-green-600" />
//                       {donor.availability}
//                     </span>
//                     <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
//                       Active
//                     </span>
//                   </div>

//                   <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
//                     <span>Last donation</span>
//                     <span className="font-medium text-gray-700">
//                       {donor.lastDonation}
//                     </span>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() => {
//                       alert(
//                         "Connect this button to your donor details page."
//                       );
//                     }}
//                     className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#C90019] text-sm font-bold text-[#C90019] transition hover:bg-[#C90019] hover:text-white"
//                   >
//                     View Donor Details
//                     <span aria-hidden="true">→</span>
//                   </button>
//                 </motion.article>
//               ))}
//             </AnimatePresence>
//           </motion.div>
//         ) : (
//           <div className="rounded-2xl border border-dashed border-[#E8B5BD] bg-white px-5 py-16 text-center">
//             <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF0F2] text-[#C90019]">
//               <SearchX size={30} />
//             </div>
//             <h3 className="mt-5 text-xl font-bold text-[#172033]">
//               No Donors Found
//             </h3>
//             <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
//               We couldn&apos;t find any donors matching your selected filters.
//               Try changing your blood group or location.
//             </p>
//             <button
//               onClick={resetFilters}
//               className="mt-5 rounded-xl bg-[#C90019] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#A90015]"
//             >
//               Clear All Filters
//             </button>
//           </div>
//         )}
//       </section>

//       {/* Bottom Information */}
//       <section className="mx-auto mt-16 max-w-7xl px-4">
//         <div className="flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#C90019] p-7 text-center sm:flex-row sm:p-10 sm:text-left">
//           <div>
//             <div className="mb-2 flex items-center justify-center gap-2 text-sm font-semibold text-white/80 sm:justify-start">
//               <Heart size={17} />
//               BE A HERO
//             </div>
//             <h2 className="text-2xl font-bold text-white sm:text-3xl">
//               Become a Blood Donor Today
//             </h2>
//             <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
//               Your donation can give someone another chance at life.
//               Register as a donor and make a difference.
//             </p>
//           </div>

//           <a
//             href="/sign-up"
//             className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#C90019] transition hover:-translate-y-1 hover:bg-[#FFF0F2]"
//           >
//             Join as a Donor
//           </a>
//         </div>
//       </section>
//     </main>
//   );
// }








"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  UserRound,
  Heart,
  Droplet,
  Users,
  X,
  ChevronDown,
  SearchX,
  ArrowLeft,
  LoaderCircle,
  AlertCircle,
  CalendarDays,
  RefreshCw,
} from "lucide-react";

type DonationStatus = "pending" | "inprogress" | "done" | "canceled";

type Donor = {
  _id: string;
  name: string;
  bloodGroup: string;
  donarLocation: string;
  donationDate?: string;
  donationStatus: DonationStatus;
  donorInformation?: string;
};

type DonorApiResponse = {
  success: boolean;
  message: string;
  data: Donor[];
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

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

const statusLabels: Record<DonationStatus, string> = {
  pending: "Pending",
  inprogress: "In Progress",
  done: "Completed",
  canceled: "Canceled",
};

export default function SearchDonorsPage() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [bloodGroup, setBloodGroup] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch donors from backend
  const fetchDonors = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/v1/donors`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(`Failed to load donors (${response.status})`);
      }

      const result: DonorApiResponse = await response.json();

      if (!result.success || !Array.isArray(result.data)) {
        throw new Error("Invalid donor data received from server.");
      }

      setDonors(result.data);
    } catch (err) {
      console.error("Donor fetching error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading donors."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDonors();
  }, [fetchDonors]);

  // Filter donors
  const filteredDonors = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return donors.filter((donor) => {
      const matchesBlood =
        bloodGroup === "All" || donor.bloodGroup === bloodGroup;

      const matchesSearch =
        !query ||
        donor.name?.toLowerCase().includes(query) ||
        donor.donarLocation?.toLowerCase().includes(query) ||
        donor.donorInformation?.toLowerCase().includes(query);

      return matchesBlood && matchesSearch;
    });
  }, [donors, bloodGroup, searchQuery]);

  // Reset filters
  const resetFilters = () => {
    setBloodGroup("All");
    setSearchQuery("");
  };

  // Select blood group and scroll to results
  const handleBloodGroupClick = (group: string) => {
    setBloodGroup((current) => (current === group ? "All" : group));
    setSearchQuery("");

    window.setTimeout(() => {
      document.getElementById("donor-results")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // Format date
  const formatDate = (date?: string) => {
    if (!date) return "Not provided";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not provided";
    }

    return parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <main className="min-h-screen bg-[#FFF9FA] pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF0F2] via-white to-[#FFE5E9] px-4 py-10 sm:py-14">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#F8C8D0]/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#EFAAB5]/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          {/* Back to Home */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#E9AAB0] bg-white px-4 text-sm font-semibold text-[#B90019] shadow-sm transition-all duration-300 hover:-translate-x-1 hover:bg-[#C90019] hover:text-white"
            >
              <ArrowLeft size={17} />
              Back to Home
            </Link>
          </motion.div>

          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mt-10 max-w-3xl text-center"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F2C2CA] bg-white px-4 py-2 text-sm font-semibold text-[#C90019] shadow-sm">
              <Heart size={16} className="fill-[#C90019]" />
              Find a Blood Donor
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#172033] sm:text-5xl lg:text-6xl">
              Find Blood Donors
              <span className="mt-2 block text-[#C90019]">
                Save Someone&apos;s Life
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
              Every drop matters. Search for blood donors by blood group
              and location to find someone who may be able to help.
            </p>
          </motion.div>

          {/* Search Card */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-10 max-w-5xl rounded-3xl border border-[#F5D7DC] bg-white p-5 shadow-xl shadow-[#C90019]/5 sm:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0F2] text-[#C90019]">
                <Search size={21} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#172033]">
                  Search for a blood donor
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Select a blood group or search by donor location.
                </p>
              </div>
            </div>

            {/* Search Input */}
            <div className="mb-5">
              <label
                htmlFor="donor-search"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Search by donor name or location
              </label>

              <div className="relative">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="donor-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter donor name or location..."
                  className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-12 pr-4 text-sm text-[#172033] outline-none transition focus:border-[#C90019] focus:ring-4 focus:ring-[#C90019]/10"
                />
              </div>
            </div>

            {/* Blood Group Filter */}
            <div>
              <label
                htmlFor="blood-group"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Blood Group
              </label>

              <div className="relative">
                <Droplet
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C90019]"
                />

                <select
                  id="blood-group"
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white pl-10 pr-10 text-sm text-gray-700 outline-none transition focus:border-[#C90019] focus:ring-4 focus:ring-[#C90019]/10"
                >
                  <option value="All">All Blood Groups</option>

                  {bloodGroups.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={17}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  document.getElementById("donor-results")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#C90019] px-6 text-sm font-bold text-white shadow-lg shadow-[#C90019]/20 transition hover:-translate-y-0.5 hover:bg-[#A90015]"
              >
                <Search size={18} />
                Search Donors
              </button>

              <button
                type="button"
                onClick={resetFilters}
                className="flex h-12 items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 text-sm font-semibold text-gray-600 transition hover:border-[#C90019] hover:bg-[#FFF5F6] hover:text-[#C90019]"
              >
                <X size={17} />
                Clear Filters
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Browse by Blood Group */}
      <section className="mx-auto max-w-7xl px-4 pt-12">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-[#172033]">
              Browse by Blood Group
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Select a blood group to find matching donors.
            </p>
          </div>

          {bloodGroup !== "All" && (
            <button
              type="button"
              onClick={() => handleBloodGroupClick(bloodGroup)}
              className="text-sm font-semibold text-[#C90019] transition hover:underline"
            >
              Show all blood groups
            </button>
          )}
        </div>

        <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
          {bloodGroups.map((group) => (
            <motion.button
              key={group}
              type="button"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleBloodGroupClick(group)}
              aria-pressed={bloodGroup === group}
              className={`flex flex-col items-center justify-center rounded-2xl border p-4 transition ${
                bloodGroup === group
                  ? "border-[#C90019] bg-[#C90019] text-white shadow-lg shadow-[#C90019]/20"
                  : "border-[#F3D8DC] bg-white text-[#C90019] hover:border-[#C90019] hover:bg-[#FFF1F3]"
              }`}
            >
              {group === "All" ? (
                <Users
                  size={21}
                  className={
                    bloodGroup === group ? "text-white" : "text-[#C90019]"
                  }
                />
              ) : (
                <Droplet
                  size={21}
                  className={
                    bloodGroup === group ? "text-white" : "text-[#C90019]"
                  }
                />
              )}

              <span className="mt-2 text-lg font-extrabold">
                {group === "All" ? "All" : group}
              </span>

              {bloodGroup === group && (
                <span className="mt-1 text-[10px] font-semibold text-white">
                  Selected
                </span>
              )}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Donor Results */}
      <section
        id="donor-results"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-16"
      >
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C90019]">
              <Users size={17} />
              DONOR DIRECTORY
            </div>

            <h2 className="text-2xl font-bold text-[#172033] sm:text-3xl">
              {bloodGroup === "All"
                ? "Blood Donors"
                : `${bloodGroup} Blood Group Donors`}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              {bloodGroup === "All"
                ? "Browse registered donor records."
                : `Showing records with ${bloodGroup} blood group.`}
            </p>
          </div>

          {!loading && !error && (
            <div className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#FFF0F2] px-4 py-3 text-sm font-semibold text-[#C90019]">
              <Users size={17} />
              {filteredDonors.length} Donors Found
            </div>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#F1E2E4] bg-white px-5 py-16">
            <LoaderCircle className="animate-spin text-[#C90019]" size={36} />
            <p className="mt-4 text-sm font-medium text-gray-500">
              Loading donor information...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-white px-5 py-12 text-center">
            <AlertCircle className="mx-auto text-red-500" size={36} />

            <h3 className="mt-4 text-xl font-bold text-[#172033]">
              Unable to Load Donors
            </h3>

            <p className="mt-2 text-sm text-gray-500">{error}</p>

            <button
              type="button"
              onClick={fetchDonors}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#C90019] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#A90015]"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        )}

        {/* Donor Cards */}
        {!loading && !error && filteredDonors.length > 0 && (
          <motion.div
            layout
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredDonors.map((donor, index) => (
                <motion.article
                  layout
                  key={donor._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.04,
                  }}
                  className="group rounded-2xl border border-[#F1E2E4] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#E8B5BD] hover:shadow-xl hover:shadow-[#C90019]/5"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FFF0F2] text-[#C90019]">
                        <UserRound size={24} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-[#172033]">
                          {donor.name}
                        </h3>

                        <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                          <MapPin size={12} className="shrink-0" />
                          <span className="truncate">
                            {donor.donarLocation || "Location not provided"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0F2] text-lg font-extrabold text-[#C90019]">
                      {donor.bloodGroup}
                    </div>
                  </div>

                  <div className="my-5 border-t border-dashed border-gray-200" />

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-gray-500">
                      Donation Status
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        donor.donationStatus === "pending"
                          ? "bg-amber-50 text-amber-700"
                          : donor.donationStatus === "inprogress"
                            ? "bg-blue-50 text-blue-700"
                            : donor.donationStatus === "done"
                              ? "bg-green-50 text-green-700"
                              : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {statusLabels[donor.donationStatus] ||
                        donor.donationStatus}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <CalendarDays size={14} />
                      Donation Date
                    </span>

                    <span className="font-medium text-gray-700">
                      {formatDate(donor.donationDate)}
                    </span>
                  </div>

                  {donor.donorInformation && (
                    <p className="mt-4 line-clamp-2 text-sm leading-6 text-gray-500">
                      {donor.donorInformation}
                    </p>
                  )}
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredDonors.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#E8B5BD] bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF0F2] text-[#C90019]">
              <SearchX size={30} />
            </div>

            <h3 className="mt-5 text-xl font-bold text-[#172033]">
              No Donors Found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              We couldn&apos;t find any donor records matching your filters.
              Try another blood group or location.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-xl bg-[#C90019] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#A90015]"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </section>

      {/* Bottom Information */}
      <section className="mx-auto mt-16 max-w-7xl px-4">
        <div className="flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#C90019] p-7 text-center sm:flex-row sm:p-10 sm:text-left">
          <div>
            <div className="mb-2 flex items-center justify-center gap-2 text-sm font-semibold text-white/80 sm:justify-start">
              <Heart size={17} />
              BE A HERO
            </div>

            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Become a Blood Donor Today
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
              Your donation can give someone another chance at life.
              Register as a donor and make a difference.
            </p>
          </div>

          <Link
            href="/sign-up"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#C90019] transition hover:-translate-y-1 hover:bg-[#FFF0F2]"
          >
            Join as a Donor
          </Link>
        </div>
      </section>
    </main>
  );
}
