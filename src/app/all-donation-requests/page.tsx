
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Droplet,
  LoaderCircle,
  MapPin,
  RefreshCw,
  Search,
  SearchX,
  UserRound,
  X,
  Phone,
  Info,
  Clock,
} from "lucide-react";

type DonationStatus = "pending" | "inprogress" | "done" | "canceled";

interface Donor {
  _id: string;
  name: string;
  phone?: string;
  bloodGroup: string;
  gender?: string;
  district?: string;
  upazila?: string;
  donorLocation?: string;
  donationDate?: string;
  donationStatus: DonationStatus;
  donorInformation?: string;
}

interface DonorApiResponse {
  success: boolean;
  message?: string;
  data: Donor[];
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

const BLOOD_GROUPS = [
  "All",
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
];

const PAGE_SIZE = 9;

function formatDate(date?: string) {
  if (!date) return "Date not provided";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date not provided";
  }

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getLocation(donor: Donor) {
  if (donor.donorLocation?.trim()) {
    return donor.donorLocation;
  }

  const location = [donor.upazila, donor.district]
    .filter(Boolean)
    .join(", ");

  return location || "Location not provided";
}

function getStatusStyle(status: DonationStatus) {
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

function getStatusLabel(status: DonationStatus) {
  if (status === "inprogress") return "In Progress";
  if (status === "done") return "Completed";
  return status.charAt(0).toUpperCase() + status.slice(1);
}

const PROTECTED_PATH = "/all-donation-requests";

export default function AllDonationRequestsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const isAuthenticated = Boolean(session?.user);

  const [donors, setDonors] = useState<Donor[]>([]);
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);

  const [search, setSearch] = useState("");
  const [bloodGroup, setBloodGroup] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("latest");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Guests never see protected content and are sent to sign-in with the
  // originally requested destination so sign-in can return them here.
  useEffect(() => {
    if (isPending || isAuthenticated) return;
    router.replace(
      `/sign-in?redirect=${encodeURIComponent(PROTECTED_PATH)}`,
    );
  }, [isPending, isAuthenticated, router]);

  // Fetch all donors from existing API only after the session is confirmed
  useEffect(() => {
    if (!isAuthenticated) return;

    const controller = new AbortController();

    const fetchDonors = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/v1/donors`,
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`);
        }

        const result: DonorApiResponse = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error("Invalid donor API response.");
        }

        setDonors(result.data);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load donor information."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchDonors();

    return () => controller.abort();
  }, [isAuthenticated]);

  // Close details modal using Escape
  useEffect(() => {
    if (!selectedDonor) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedDonor(null);
    };

    document.addEventListener("keydown", handleEscape);

    return () => document.removeEventListener("keydown", handleEscape);
  }, [selectedDonor]);

  // Search, filter and sort
  const filteredDonors = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = donors.filter((donor) => {
      const matchesBlood =
        bloodGroup === "All" || donor.bloodGroup === bloodGroup;

      const matchesStatus =
        status === "All" || donor.donationStatus === status;

      const searchableText = [
        donor.name,
        donor.phone,
        donor.bloodGroup,
        donor.district,
        donor.upazila,
        donor.donorLocation,
        donor.donorInformation,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return (
        matchesBlood &&
        matchesStatus &&
        (!query || searchableText.includes(query))
      );
    });

    return [...filtered].sort((a, b) => {
      const dateA = new Date(a.donationDate || 0).getTime();
      const dateB = new Date(b.donationDate || 0).getTime();

      return sort === "oldest" ? dateA - dateB : dateB - dateA;
    });
  }, [donors, search, bloodGroup, status, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredDonors.length / PAGE_SIZE)
  );

  const currentDonors = filteredDonors.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const resetFilters = () => {
    setSearch("");
    setBloodGroup("All");
    setStatus("All");
    setSort("latest");
    setPage(1);
  };

  const updateSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const updateBloodGroup = (value: string) => {
    setBloodGroup(value);
    setPage(1);
  };

  const updateStatus = (value: string) => {
    setStatus(value);
    setPage(1);
  };

  const updateSort = (value: string) => {
    setSort(value);
    setPage(1);
  };

  if (isPending || !isAuthenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFFAFB] px-4">
        <div className="flex items-center gap-3 rounded-xl border border-[#F8E5E8] bg-white px-6 py-5 shadow-sm">
          <LoaderCircle
            size={22}
            className="animate-spin text-[#C90019]"
          />
          <p className="text-sm font-medium text-gray-700">
            {isPending
              ? "Checking your session..."
              : "Redirecting to sign in..."}
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFFAFB]">
      {/* Page Header */}
      <section className="border-b border-[#F8E5E8] bg-gradient-to-r from-white via-[#FFF8F9] to-[#FFF0F2]">
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#C90019] hover:text-[#A90015]"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <div className="flex items-center justify-between gap-5">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#151C28] sm:text-4xl">
                All Blood{" "}
                <span className="text-[#C90019]">
                  Donation Requests
                </span>
              </h1>

              <p className="mt-2 text-sm text-gray-600 sm:text-base">
                Browse all registered blood donors and help save lives.
              </p>
            </div>

            <div className="hidden h-20 w-20 items-center justify-center rounded-full bg-[#FFE5E9] text-[#C90019] sm:flex">
              <Droplet size={42} className="fill-current" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {/* Search and Filters */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[2fr_1.1fr_1.2fr_auto]">
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => updateSearch(event.target.value)}
              placeholder="Search by donor name, district or location..."
              className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-sm outline-none focus:border-[#C90019] focus:ring-4 focus:ring-[#C90019]/10"
            />
          </div>

          <div className="relative">
            <Droplet
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C90019]"
            />

            <select
              value={bloodGroup}
              onChange={(event) => updateBloodGroup(event.target.value)}
              className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white pl-11 pr-10 text-sm outline-none focus:border-[#C90019]"
            >
              {BLOOD_GROUPS.map((group) => (
                <option key={group} value={group}>
                  {group === "All" ? "All Blood Groups" : group}
                </option>
              ))}
            </select>

            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
          </div>

          <div className="relative">
            <Clock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <select
              value={status}
              onChange={(event) => updateStatus(event.target.value)}
              className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white pl-11 pr-10 text-sm outline-none focus:border-[#C90019]"
            >
              <option value="All">All Status</option>
              <option value="pending">Pending</option>
              <option value="inprogress">In Progress</option>
              <option value="done">Completed</option>
              <option value="canceled">Canceled</option>
            </select>

            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#C90019] px-6 text-sm font-bold text-[#C90019] transition hover:bg-[#FFF0F2]"
          >
            <RefreshCw size={16} />
            Reset
          </button>
        </div>

        {/* Results Count and Sort */}
        <div className="my-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-gray-700">
            Showing{" "}
            <span className="font-bold text-[#151C28]">
              {filteredDonors.length === 0
                ? 0
                : (page - 1) * PAGE_SIZE + 1}
              {" - "}
              {Math.min(page * PAGE_SIZE, filteredDonors.length)}
            </span>{" "}
            of {filteredDonors.length} donors
          </p>

          <div className="flex items-center gap-3">
            <label
              htmlFor="donor-sort"
              className="text-sm font-semibold text-gray-700"
            >
              Sort by:
            </label>

            <select
              id="donor-sort"
              value={sort}
              onChange={(event) => updateSort(event.target.value)}
              className="h-11 rounded-xl border border-gray-200 bg-white px-4 text-sm outline-none focus:border-[#C90019]"
            >
              <option value="latest">Latest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white">
            <LoaderCircle
              size={35}
              className="animate-spin text-[#C90019]"
            />
            <p className="mt-4 text-sm font-medium text-gray-600">
              Loading all donors...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-white px-5 py-14 text-center">
            <SearchX size={35} className="mx-auto text-red-500" />

            <h2 className="mt-4 text-xl font-bold text-gray-900">
              Unable to load donors
            </h2>

            <p className="mt-2 text-sm text-gray-600">{error}</p>
          </div>
        )}

        {/* Donor Cards */}
        {!loading && !error && currentDonors.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {currentDonors.map((donor) => (
              <article
                key={donor._id}
                className="flex min-h-52 flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Droplet
                      size={24}
                      className="fill-[#C90019] text-[#C90019]"
                    />

                    <h2 className="text-2xl font-extrabold text-[#B90019]">
                      {donor.bloodGroup}
                    </h2>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${getStatusStyle(
                      donor.donationStatus
                    )}`}
                  >
                    {getStatusLabel(donor.donationStatus)}
                  </span>
                </div>

                <h3 className="mt-4 font-bold text-[#151C28]">
                  {donor.name}
                </h3>

                <p className="mt-1 line-clamp-2 text-sm leading-6 text-gray-600">
                  {donor.donorInformation ||
                    "Available to donate blood."}
                </p>

                <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                  <MapPin size={16} className="shrink-0" />
                  <span className="line-clamp-1">
                    {getLocation(donor)}
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                  <CalendarDays size={16} className="shrink-0" />
                  <span>{formatDate(donor.donationDate)}</span>
                </div>

                <div className="mt-auto flex justify-end pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedDonor(donor)}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#C90019] px-4 text-sm font-bold text-[#C90019] transition hover:bg-[#C90019] hover:text-white"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredDonors.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#E8B5BD] bg-white px-5 py-16 text-center">
            <SearchX
              size={38}
              className="mx-auto text-[#C90019]"
            />

            <h2 className="mt-4 text-xl font-bold text-[#151C28]">
              No Donors Found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Try changing your search or filters.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-xl bg-[#C90019] px-6 py-3 text-sm font-bold text-white hover:bg-[#A90015]"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {!loading && !error && totalPages > 1 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((current) => current - 1)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 hover:border-[#C90019] disabled:opacity-40"
              aria-label="Previous page"
            >
              <ArrowLeft size={18} />
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((number) => (
              <button
                key={number}
                type="button"
                onClick={() => setPage(number)}
                className={`h-11 min-w-11 rounded-xl border px-3 text-sm font-bold transition ${
                  page === number
                    ? "border-[#C90019] bg-[#C90019] text-white"
                    : "border-gray-200 bg-white text-gray-700 hover:border-[#C90019] hover:text-[#C90019]"
                }`}
              >
                {number}
              </button>
            ))}

            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => setPage((current) => current + 1)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 hover:border-[#C90019] disabled:opacity-40"
              aria-label="Next page"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </section>

      {/* Donor Details Modal */}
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
            aria-labelledby="donor-details-title"
            className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gray-100 p-5 sm:p-7">
              <div>
                <h2
                  id="donor-details-title"
                  className="text-xl font-extrabold text-[#151C28] sm:text-2xl"
                >
                  Donor Details
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Complete donor information
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedDonor(null)}
                aria-label="Close details"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-[#FFF0F2] hover:text-[#C90019]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-7">
              <div className="flex items-center justify-between rounded-xl bg-[#FFF0F2] p-5">
                <div className="flex items-center gap-3">
                  <Droplet
                    size={36}
                    className="fill-[#C90019] text-[#C90019]"
                  />
                  <div>
                    <p className="text-xs text-gray-600">Blood Group</p>
                    <h3 className="text-3xl font-extrabold text-[#B90019]">
                      {selectedDonor.bloodGroup}
                    </h3>
                  </div>
                </div>

                <span
                  className={`rounded-full px-3 py-2 text-xs font-bold ${getStatusStyle(
                    selectedDonor.donationStatus
                  )}`}
                >
                  {getStatusLabel(selectedDonor.donationStatus)}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <DetailItem
                  icon={<UserRound size={19} />}
                  label="Donor Name"
                  value={selectedDonor.name}
                />

                <DetailItem
                  icon={<Phone size={19} />}
                  label="Phone Number"
                  value={selectedDonor.phone || "Not provided"}
                />

                <DetailItem
                  icon={<MapPin size={19} />}
                  label="District"
                  value={selectedDonor.district || "Not provided"}
                />

                <DetailItem
                  icon={<MapPin size={19} />}
                  label="Upazila"
                  value={selectedDonor.upazila || "Not provided"}
                />

                <DetailItem
                  icon={<CalendarDays size={19} />}
                  label="Donation Date"
                  value={formatDate(selectedDonor.donationDate)}
                />

                <DetailItem
                  icon={<UserRound size={19} />}
                  label="Gender"
                  value={selectedDonor.gender || "Not provided"}
                />
              </div>

              <div className="rounded-xl border border-gray-200 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Info size={19} className="text-[#C90019]" />
                  <h3 className="font-bold text-[#151C28]">
                    Additional Information
                  </h3>
                </div>

                <p className="text-sm leading-7 text-gray-600">
                  {selectedDonor.donorInformation ||
                    "No additional information provided."}
                </p>
              </div>
            </div>

            <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 p-5 sm:flex-row sm:px-7">
              <button
                type="button"
                onClick={() => setSelectedDonor(null)}
                className="h-11 rounded-xl border border-gray-300 px-6 text-sm font-bold text-gray-600 hover:bg-gray-50"
              >
                Close
              </button>

              {selectedDonor.phone && (
                <a
                  href={`tel:${selectedDonor.phone}`}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#C90019] px-6 text-sm font-bold text-white hover:bg-[#A90015]"
                >
                  <Phone size={17} />
                  Contact Donor
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function DetailItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-100 p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF0F2] text-[#C90019]">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-[#171717]">
          {value}
        </p>
      </div>
    </div>
  );
}
