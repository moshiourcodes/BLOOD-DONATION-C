
// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import {
//   Droplet,
//   MapPin,
//   CalendarDays,
//   ArrowRight,
//   LoaderCircle,
// } from "lucide-react";

// interface Donor {
//   _id: string;
//   name: string;
//   donorLocation: string;
//   bloodGroup: string;
//   donationDate: string;
//   donationStatus: "pending" | "inprogress" | "done" | "canceled";
//   donorInformation: string;
// }

// interface DonorApiResponse {
//   success: boolean;
//   message: string;
//   data: Donor[];
// }

// const API_URL = "http://localhost:8080/api/v1/donors";

// // Status badge styles
// function getStatusStyle(status: Donor["donationStatus"]) {
//   switch (status) {
//     case "pending":
//       return "bg-[#FFF4D9] text-[#A16207]";

//     case "inprogress":
//       return "bg-[#E0F2FE] text-[#0369A1]";

//     case "done":
//       return "bg-[#DCFCE7] text-[#15803D]";

//     case "canceled":
//       return "bg-[#FEE2E2] text-[#B91C1C]";

//     default:
//       return "bg-gray-100 text-gray-600";
//   }
// }

// // Format date safely
// function formatDate(date: string) {
//   const parsedDate = new Date(date);

//   if (Number.isNaN(parsedDate.getTime())) {
//     return "Date unavailable";
//   }

//   return parsedDate.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// }

// export default function RecentDonationRequests() {
//   const [donors, setDonors] = useState<Donor[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchDonors = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await fetch(API_URL);

//         if (!response.ok) {
//           throw new Error(
//             `API request failed with status ${response.status}`
//           );
//         }

//         const result: DonorApiResponse = await response.json();

//         if (!result.success || !Array.isArray(result.data)) {
//           throw new Error("Invalid donor API response");
//         }

//         // Show only pending donors, maximum three
//         const recentDonors = result.data
//           .filter((donor) => donor.donationStatus === "pending")
//           .slice(0, 3);

//         setDonors(recentDonors);
//       } catch (err) {
//         console.error("Donor fetching error:", err);

//         setError(
//           err instanceof Error
//             ? err.message
//             : "Unable to load donation requests."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDonors();
//   }, []);

//   return (
//     <section className="w-full bg-white px-5 py-10 sm:px-8">
//       <div className="mx-auto w-full max-w-295">

//         {/* Section heading */}
//         <div className="mb-5 flex items-center justify-between gap-3">
//           <h2 className="text-xl font-extrabold tracking-tight text-[#151C28] sm:text-2xl">
//             Recent Blood{" "}
//             <span className="text-[#C90019]">
//               Donation Requests
//             </span>
//           </h2>

//           <Link
//             href="/donation-requests"
//             className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#C90019] transition hover:text-[#A90016]"
//           >
//             View All Requests
//             <ArrowRight size={15} />
//           </Link>
//         </div>

//         {/* Loading state */}
//         {loading && (
//           <div className="flex min-h-45 items-center justify-center gap-3 rounded-xl border border-gray-200">
//             <LoaderCircle
//               size={22}
//               className="animate-spin text-[#C90019]"
//             />
//             <p className="text-sm font-medium text-gray-600">
//               Loading donation requests...
//             </p>
//           </div>
//         )}

//         {/* Error state */}
//         {!loading && error && (
//           <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-10 text-center">
//             <p className="font-semibold text-red-700">
//               Unable to load donation requests.
//             </p>
//             <p className="mt-2 text-sm text-red-600">
//               {error}
//             </p>
//           </div>
//         )}

//         {/* Donor cards */}
//         {!loading && !error && donors.length > 0 && (
//           <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
//             {donors.map((donor) => (
//               <div
//                 key={donor._id}
//                 className="rounded-xl border border-gray-200 bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-md"
//               >
//                 {/* Blood group and status */}
//                 <div className="mb-3 flex items-center justify-between">
//                   <div className="flex items-center gap-1.5">
//                     <Droplet
//                       size={21}
//                       className="fill-[#C90019] text-[#C90019]"
//                     />

//                     <h3 className="text-xl font-extrabold text-[#B90019]">
//                       {donor.bloodGroup}
//                     </h3>
//                   </div>

//                   <span
//                     className={`rounded-full px-3 py-1 text-[10px] font-bold capitalize ${getStatusStyle(
//                       donor.donationStatus
//                     )}`}
//                   >
//                     {donor.donationStatus}
//                   </span>
//                 </div>

//                 {/* Donor name */}
//                 <h4 className="line-clamp-1 text-sm font-bold text-[#171717]">
//                   {donor.name}
//                 </h4>

//                 {/* Donor information */}
//                 <p className="mt-1 line-clamp-2 min-h-8 text-xs leading-5 text-gray-600">
//                   {donor.donorInformation}
//                 </p>

//                 {/* Location */}
//                 <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-600">
//                   <MapPin
//                     size={13}
//                     className="shrink-0"
//                   />
//                   <span>{donor.donorLocation}</span>
//                 </div>

//                 {/* Donation date */}
//                 <div className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-600">
//                   <CalendarDays
//                     size={13}
//                     className="shrink-0"
//                   />
//                   <span>{formatDate(donor.donationDate)}</span>
//                 </div>

//                 {/* View details */}
//                 <div className="mt-3 flex justify-end">
//                   <Link
//                     href={`/donors/${donor._id}`}
//                     className="inline-flex h-8 items-center gap-1 rounded-md border border-[#C90019] px-3 text-[11px] font-bold text-[#B90019] transition hover:bg-[#C90019] hover:text-white"
//                   >
//                     View Details
//                     <ArrowRight size={13} />
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Empty state */}
//         {!loading && !error && donors.length === 0 && (
//           <div className="rounded-xl border border-gray-200 py-12 text-center">
//             <Droplet
//               size={30}
//               className="mx-auto mb-3 text-[#C90019]"
//             />

//             <p className="text-sm font-semibold text-gray-700">
//               No recent donation requests found.
//             </p>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }














"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Droplet,
  MapPin,
  CalendarDays,
  ArrowRight,
  LoaderCircle,
  X,
  UserRound,
  Phone,
  Info,
  Clock,
} from "lucide-react";

interface Donor {
  _id: string;
  name: string;
  donorLocation?: string;
  donarLocation?: string;
  bloodGroup: string;
  donationDate?: string;
  donationStatus: "pending" | "inprogress" | "done" | "canceled";
  donorInformation?: string;
  phone?: string;
}

interface DonorApiResponse {
  success: boolean;
  message: string;
  data: Donor[];
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

function getStatusStyle(status: Donor["donationStatus"]) {
  switch (status) {
    case "pending":
      return "bg-[#FFF4D9] text-[#A16207]";
    case "inprogress":
      return "bg-[#E0F2FE] text-[#0369A1]";
    case "done":
      return "bg-[#DCFCE7] text-[#15803D]";
    case "canceled":
      return "bg-[#FEE2E2] text-[#B91C1C]";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

function formatDate(date?: string) {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function RecentDonationRequests() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDonors = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/api/v1/donors`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`);
        }

        const result: DonorApiResponse = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error("Invalid donor API response");
        }

        setDonors(
          result.data
            .filter((donor) => donor.donationStatus === "pending")
            .slice(0, 3)
        );
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load donor information."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDonors();
  }, []);

  useEffect(() => {
    if (!selectedDonor) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedDonor(null);
    };

    document.addEventListener("keydown", handleEscape);

    return () => document.removeEventListener("keydown", handleEscape);
  }, [selectedDonor]);

  return (
    <>
      <section className="w-full bg-white px-5 py-10 sm:px-8">
        <div className="mx-auto w-full max-w-295">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-[#151C28] sm:text-2xl">
              Recent Blood{" "}
              <span className="text-[#C90019]">
                Donation Requests
              </span>
            </h2>

            <Link
              href="/all-donation-requests"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#C90019] transition hover:text-[#A90016]"
            >
              View All Requests
              <ArrowRight size={15} />
            </Link>
          </div>

          {loading && (
            <div className="flex min-h-45 items-center justify-center gap-3 rounded-xl border border-gray-200">
              <LoaderCircle
                size={22}
                className="animate-spin text-[#C90019]"
              />
              <p className="text-sm font-medium text-gray-600">
                Loading donation requests...
              </p>
            </div>
          )}

          {!loading && error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-10 text-center">
              <p className="font-semibold text-red-700">
                Unable to load donation requests.
              </p>
              <p className="mt-2 text-sm text-red-600">{error}</p>
            </div>
          )}

          {!loading && !error && donors.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {donors.map((donor) => (
                <div
                  key={donor._id}
                  className="rounded-xl border border-gray-200 bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Droplet
                        size={21}
                        className="fill-[#C90019] text-[#C90019]"
                      />
                      <h3 className="text-xl font-extrabold text-[#B90019]">
                        {donor.bloodGroup}
                      </h3>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold capitalize ${getStatusStyle(
                        donor.donationStatus
                      )}`}
                    >
                      {donor.donationStatus}
                    </span>
                  </div>

                  <h4 className="line-clamp-1 text-sm font-bold text-[#171717]">
                    {donor.name}
                  </h4>

                  <p className="mt-1 line-clamp-2 min-h-8 text-xs leading-5 text-gray-600">
                    {donor.donorInformation ||
                      "No additional information provided."}
                  </p>

                  <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-600">
                    <MapPin size={13} className="shrink-0" />
                    <span>
                      {donor.donorLocation ||
                        donor.donarLocation ||
                        "Location not provided"}
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-600">
                    <CalendarDays size={13} className="shrink-0" />
                    <span>{formatDate(donor.donationDate)}</span>
                  </div>

                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedDonor(donor)}
                      className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#C90019] px-3 text-xs font-bold text-[#B90019] transition hover:bg-[#C90019] hover:text-white"
                    >
                      View Details
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && !error && donors.length === 0 && (
            <div className="rounded-xl border border-gray-200 py-12 text-center">
              <Droplet
                size={30}
                className="mx-auto mb-3 text-[#C90019]"
              />
              <p className="text-sm font-semibold text-gray-700">
                No recent donation requests found.
              </p>
            </div>
          )}
        </div>
      </section>

      {selectedDonor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#111827]/65 px-4 py-6 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedDonor(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="donor-modal-title"
            className="relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-gray-100 px-5 py-5 sm:px-8 sm:py-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0F2] text-[#C90019]">
                  <Droplet size={27} className="fill-current" />
                </div>
                <div>
                  <h2
                    id="donor-modal-title"
                    className="text-xl font-extrabold text-[#151C28] sm:text-2xl"
                  >
                    Donor Details
                  </h2>
                  <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                    Complete information about this blood donor
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedDonor(null)}
                aria-label="Close donor details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-[#FFF0F2] hover:text-[#C90019]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 p-5 sm:p-7 md:grid-cols-2">
              <div className="rounded-xl border border-gray-200 p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between gap-3 rounded-xl bg-[#FFF0F2] p-4">
                  <div className="flex items-center gap-3">
                    <Droplet
                      size={34}
                      className="fill-[#C90019] text-[#C90019]"
                    />
                    <div>
                      <p className="text-xs font-medium text-gray-600">
                        Blood Group
                      </p>
                      <h3 className="text-3xl font-extrabold text-[#B90019]">
                        {selectedDonor.bloodGroup}
                      </h3>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${getStatusStyle(
                      selectedDonor.donationStatus
                    )}`}
                  >
                    {selectedDonor.donationStatus === "inprogress"
                      ? "In Progress"
                      : selectedDonor.donationStatus}
                  </span>
                </div>

                <div>
                  <DetailRow
                    icon={<UserRound size={20} />}
                    label="Donor Name"
                    value={selectedDonor.name}
                  />
                  <DetailRow
                    icon={<MapPin size={20} />}
                    label="Location"
                    value={
                      selectedDonor.donorLocation ||
                      selectedDonor.donarLocation ||
                      "Location not provided"
                    }
                  />
                  <DetailRow
                    icon={<CalendarDays size={20} />}
                    label="Donation Date"
                    value={formatDate(selectedDonor.donationDate)}
                  />
                  {selectedDonor.phone && (
                    <DetailRow
                      icon={<Phone size={20} />}
                      label="Contact Number"
                      value={selectedDonor.phone}
                    />
                  )}
                </div>
              </div>

              <div className="space-y-5">
                <div className="overflow-hidden rounded-xl border border-gray-200">
                  <div className="flex items-center gap-2 bg-gray-50 px-4 py-4">
                    <Info size={20} className="text-[#C90019]" />
                    <h3 className="font-bold text-[#151C28]">
                      Donor Information
                    </h3>
                  </div>
                  <div className="p-5">
                    <p className="text-sm leading-7 text-gray-600">
                      {selectedDonor.donorInformation ||
                        "No additional information provided by this donor."}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <Clock size={20} className="text-[#C90019]" />
                    <h3 className="font-bold text-[#151C28]">
                      Donation Status
                    </h3>
                  </div>
                  <span
                    className={`inline-flex rounded-full px-4 py-2 text-sm font-bold capitalize ${getStatusStyle(
                      selectedDonor.donationStatus
                    )}`}
                  >
                    {selectedDonor.donationStatus === "inprogress"
                      ? "In Progress"
                      : selectedDonor.donationStatus}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 px-5 py-5 sm:flex-row sm:px-7">
              <button
                type="button"
                onClick={() => setSelectedDonor(null)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-gray-300 px-7 text-sm font-bold text-gray-600 transition hover:bg-gray-50"
              >
                <X size={17} />
                Close
              </button>

              {selectedDonor.phone && (
                <a
                  href={`tel:${selectedDonor.phone}`}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#C90019] px-7 text-sm font-bold text-white transition hover:bg-[#A90015]"
                >
                  <Phone size={17} />
                  Contact Donor
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 border-b border-gray-100 py-4 last:border-b-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-600">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="break-words text-sm font-semibold text-[#171717]">
          {value}
        </p>
      </div>
    </div>
  );
}
