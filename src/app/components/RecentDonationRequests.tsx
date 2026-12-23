
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Droplet,
  MapPin,
  CalendarDays,
  ArrowRight,
  LoaderCircle,
} from "lucide-react";

interface Donor {
  _id: string;
  name: string;
  donorLocation: string;
  bloodGroup: string;
  donationDate: string;
  donationStatus: "pending" | "inprogress" | "done" | "canceled";
  donorInformation: string;
}

interface DonorApiResponse {
  success: boolean;
  message: string;
  data: Donor[];
}

const API_URL = "http://localhost:8080/api/v1/donors";

// Status badge styles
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

// Format date safely
function formatDate(date: string) {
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDonors = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(
            `API request failed with status ${response.status}`
          );
        }

        const result: DonorApiResponse = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error("Invalid donor API response");
        }

        // Show only pending donors, maximum three
        const recentDonors = result.data
          .filter((donor) => donor.donationStatus === "pending")
          .slice(0, 3);

        setDonors(recentDonors);
      } catch (err) {
        console.error("Donor fetching error:", err);

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load donation requests."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDonors();
  }, []);

  return (
    <section className="w-full bg-white px-5 py-10 sm:px-8">
      <div className="mx-auto w-full max-w-[1180px]">

        {/* Section heading */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold tracking-tight text-[#151C28] sm:text-2xl">
            Recent Blood{" "}
            <span className="text-[#C90019]">
              Donation Requests
            </span>
          </h2>

          <Link
            href="/donation-requests"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#C90019] transition hover:text-[#A90016]"
          >
            View All Requests
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="flex min-h-[180px] items-center justify-center gap-3 rounded-xl border border-gray-200">
            <LoaderCircle
              size={22}
              className="animate-spin text-[#C90019]"
            />
            <p className="text-sm font-medium text-gray-600">
              Loading donation requests...
            </p>
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-10 text-center">
            <p className="font-semibold text-red-700">
              Unable to load donation requests.
            </p>
            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>
          </div>
        )}

        {/* Donor cards */}
        {!loading && !error && donors.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {donors.map((donor) => (
              <div
                key={donor._id}
                className="rounded-xl border border-gray-200 bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                {/* Blood group and status */}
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

                {/* Donor name */}
                <h4 className="line-clamp-1 text-sm font-bold text-[#171717]">
                  {donor.name}
                </h4>

                {/* Donor information */}
                <p className="mt-1 line-clamp-2 min-h-8 text-xs leading-5 text-gray-600">
                  {donor.donorInformation}
                </p>

                {/* Location */}
                <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-600">
                  <MapPin
                    size={13}
                    className="shrink-0"
                  />
                  <span>{donor.donorLocation}</span>
                </div>

                {/* Donation date */}
                <div className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-600">
                  <CalendarDays
                    size={13}
                    className="shrink-0"
                  />
                  <span>{formatDate(donor.donationDate)}</span>
                </div>

                {/* View details */}
                <div className="mt-3 flex justify-end">
                  <Link
                    href={`/donors/${donor._id}`}
                    className="inline-flex h-8 items-center gap-1 rounded-md border border-[#C90019] px-3 text-[11px] font-bold text-[#B90019] transition hover:bg-[#C90019] hover:text-white"
                  >
                    View Details
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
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
  );
}
