
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  apiRequest,
  apiRequestOptional,
  formatStatus,
  getStatusStyle,
  runInEffect,
  type DonationRequest,
  type DonationStatus,
  type PaginatedRequests,
  type PublicDonationRequest,
  type UserProfile,
} from "@/lib/dashboard-api";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Droplet,
  HeartHandshake,
  LoaderCircle,
  MapPin,
  RefreshCw,
  Search,
  SearchX,
  UserRound,
  X,
  Info,
  Clock,
} from "lucide-react";

const PAGE_SIZE = 9;

type RequestCard = PublicDonationRequest & {
  donationStatus: DonationStatus;
  donorName?: string;
  donorEmail?: string;
  respondingDonorPhone?: string;
  respondedAt?: string;
};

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

function formatDate(date?: string | Date) {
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

function getLocation(request: RequestCard) {
  const location = [request.recipientUpazila, request.recipientDistrict]
    .filter(Boolean)
    .join(", ");

  return location || "Location not provided";
}

function getStatusLabel(status: DonationStatus) {
  if (status === "done") return "Completed";
  return formatStatus(status);
}

const PROTECTED_PATH = "/all-donation-requests";

export default function AllDonationRequestsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const isAuthenticated = Boolean(session?.user);

  const [requests, setRequests] = useState<RequestCard[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<RequestCard | null>(null);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [responding, setResponding] = useState(false);
  const [responseError, setResponseError] = useState("");
  const [responseSuccess, setResponseSuccess] = useState("");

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

  const loadRequests = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    setError("");
    try {
      const all: RequestCard[] = [];
      let currentPage = 1;
      let totalPages = 1;
      do {
        const result = await apiRequestOptional<
          PaginatedRequests<PublicDonationRequest>
        >(`/api/v1/donation-requests?page=${currentPage}&limit=100`);
        all.push(
          ...result.requests.map((item) => ({
            ...item,
            donationStatus: item.status,
          })),
        );
        totalPages = Math.max(1, result.pagination.totalPages);
        currentPage += 1;
      } while (currentPage <= totalPages);
      setRequests(all);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load donation requests.",
      );
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Fetch real donation requests from the backend only after session is confirmed
  useEffect(() => {
    runInEffect(loadRequests);
  }, [loadRequests]);

  // Verified authenticated user identity for own-request detection
  useEffect(() => {
    if (!isAuthenticated) return;
    runInEffect(async () => {
      try {
        setCurrentUser(await apiRequest<UserProfile>("/api/v1/users/me"));
      } catch {
        setCurrentUser(null);
      }
    });
  }, [isAuthenticated]);

  // Close details modal using Escape
  useEffect(() => {
    if (!selectedRequest) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !responding) setSelectedRequest(null);
    };

    document.addEventListener("keydown", handleEscape);

    return () => document.removeEventListener("keydown", handleEscape);
  }, [selectedRequest, responding]);

  // Search, filter and sort
  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = requests.filter((request) => {
      const matchesBlood =
        bloodGroup === "All" || request.bloodGroup === bloodGroup;

      const matchesStatus =
        status === "All" || request.donationStatus === status;

      const searchableText = [
        request.requesterName,
        request.requesterEmail,
        request.recipientName,
        request.bloodGroup,
        request.recipientDistrict,
        request.recipientUpazila,
        request.hospitalName,
        request.requestMessage,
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
      const dateA = new Date(a.createdAt || a.donationDate || 0).getTime();
      const dateB = new Date(b.createdAt || b.donationDate || 0).getTime();

      return sort === "oldest" ? dateA - dateB : dateB - dateA;
    });
  }, [requests, search, bloodGroup, status, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRequests.length / PAGE_SIZE)
  );

  const currentRequests = filteredRequests.slice(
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

  const isOwnRequest = Boolean(
    selectedRequest &&
      currentUser &&
      selectedRequest.requesterId &&
      selectedRequest.requesterId === currentUser.id,
  );

  const canRespond = Boolean(
    selectedRequest &&
      selectedRequest.donationStatus === "pending" &&
      !isOwnRequest &&
      currentUser?.role === "donor",
  );

  const respond = async () => {
    if (!selectedRequest || responding) return;
    setResponding(true);
    setResponseError("");
    setResponseSuccess("");
    try {
      const updated = await apiRequest<DonationRequest>(
        `/api/v1/donation-requests/${selectedRequest.id}/respond`,
        { method: "POST" },
      );
      setSelectedRequest((current) =>
        current
          ? {
              ...current,
              donationStatus: updated.status,
              donorName: updated.donorName,
              donorEmail: updated.donorEmail,
              respondingDonorPhone: updated.respondingDonorPhone,
              respondedAt: updated.respondedAt,
            }
          : current,
      );
      setResponseSuccess("Thank you for responding! You are now assigned to this request.");
      await loadRequests();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unable to respond to this request.";
      setResponseError(message);
      if (/no longer available|not.*pending/i.test(message)) {
        try {
          const statusData = await apiRequest<{
            id: string;
            status: DonationStatus;
          }>(`/api/v1/donation-requests/${selectedRequest.id}/status`);
          setSelectedRequest((current) =>
            current ? { ...current, donationStatus: statusData.status } : current,
          );
          await loadRequests();
        } catch {
          // Keep the displayed error; the user can refresh manually.
        }
      }
    } finally {
      setResponding(false);
    }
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
                Browse blood donation requests and respond to help someone in need.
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
              placeholder="Search by requester, recipient, district or location..."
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
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C90019]"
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
              {filteredRequests.length === 0
                ? 0
                : (page - 1) * PAGE_SIZE + 1}
              {" - "}
              {Math.min(page * PAGE_SIZE, filteredRequests.length)}
            </span>{" "}
            of {filteredRequests.length} requests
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
              Loading all donation requests...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-white px-5 py-14 text-center">
            <SearchX size={35} className="mx-auto text-red-500" />

            <h2 className="mt-4 text-xl font-bold text-gray-900">
              Unable to load donation requests
            </h2>

            <p className="mt-2 text-sm text-gray-600">{error}</p>
          </div>
        )}

        {/* Request Cards */}
        {!loading && !error && currentRequests.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {currentRequests.map((request) => (
              <article
                key={request.id}
                className="flex min-h-52 flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Droplet
                      size={24}
                      className="fill-[#C90019] text-[#C90019]"
                    />

                    <h2 className="text-2xl font-extrabold text-[#B90019]">
                      {request.bloodGroup}
                    </h2>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${getStatusStyle(
                      request.donationStatus
                    )}`}
                  >
                    {getStatusLabel(request.donationStatus)}
                  </span>
                </div>

                <h3 className="mt-4 font-bold text-[#151C28]">
                  {request.requesterName}
                </h3>

                <p className="mt-1 line-clamp-2 text-sm leading-6 text-gray-600">
                  {request.requestMessage ||
                    `Blood needed for ${request.recipientName}.`}
                </p>

                <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                  <MapPin size={16} className="shrink-0" />
                  <span className="line-clamp-1">
                    {getLocation(request)}
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                  <CalendarDays size={16} className="shrink-0" />
                  <span>{formatDate(request.donationDate)}</span>
                </div>

                <div className="mt-auto flex justify-end pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setResponseError("");
                      setResponseSuccess("");
                      setSelectedRequest(request);
                    }}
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
        {!loading && !error && filteredRequests.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#E8B5BD] bg-white px-5 py-16 text-center">
            <SearchX
              size={38}
              className="mx-auto text-[#C90019]"
            />

            <h2 className="mt-4 text-xl font-bold text-[#151C28]">
              No Donation Requests Found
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

      {/* Donation Request Details Modal */}
      {selectedRequest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#111827]/65 px-4 py-6 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !responding) {
              setSelectedRequest(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="donation-details-title"
            className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="relative px-6 pb-8 pt-9 sm:px-10 sm:pb-10 sm:pt-10">
              {/* Close button */}
              <button
                type="button"
                disabled={responding}
                onClick={() => setSelectedRequest(null)}
                aria-label="Close details"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-gray-500 transition hover:bg-[#FFF0F1] hover:text-[#C90019] disabled:opacity-50"
              >
                <X size={20} />
              </button>

              {/* Blood group */}
              <div className="mb-6 flex h-[65px] w-[65px] items-center justify-center rounded-2xl bg-[#FFF0F1] text-[22px] font-bold text-[#A90019]">
                {selectedRequest.bloodGroup}
              </div>

              {/* Heading */}
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-400">
                Donation Request
              </p>

              <h2
                id="donation-details-title"
                className="text-[30px] font-medium tracking-tight text-[#252525] sm:text-[36px]"
              >
                {selectedRequest.recipientName}
              </h2>

              <p className="mt-3 text-[14px] text-gray-500 sm:text-[15px]">
                {selectedRequest.hospitalName || "Hospital not provided"}
              </p>

              {/* Information grid */}
              <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 rounded-xl bg-[#FAF9F7] px-5 py-6 sm:grid-cols-2 sm:px-6">
                <div>
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-gray-400">
                    Location
                  </p>
                  <p className="text-[14px] font-semibold text-[#333333]">
                    {getLocation(selectedRequest)}
                  </p>
                  <p className="mt-1 text-[12px] text-gray-500">
                    {selectedRequest.fullAddress || "Address not provided"}
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-gray-400">
                    When
                  </p>
                  <p className="text-[14px] font-semibold text-[#333333]">
                    {formatDate(selectedRequest.donationDate)}
                  </p>
                  {selectedRequest.donationTime && (
                    <p className="mt-1 text-[12px] text-gray-500">
                      {selectedRequest.donationTime}
                    </p>
                  )}
                </div>

                <div>
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-gray-400">
                    Requested by
                  </p>
                  <div className="flex items-center gap-2">
                    <UserRound size={15} className="text-gray-400" />
                    <p className="text-[14px] font-semibold text-[#333333]">
                      {selectedRequest.requesterName}
                    </p>
                  </div>
                  <p className="mt-1 text-[12px] text-gray-500">
                    {selectedRequest.requesterEmail}
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-gray-400">
                    Status
                  </p>
                  <span
                    className={`inline-flex rounded-lg px-3 py-2 text-xs font-bold ${getStatusStyle(
                      selectedRequest.donationStatus
                    )}`}
                  >
                    {getStatusLabel(selectedRequest.donationStatus)}
                  </span>
                </div>

                {selectedRequest.donationStatus === "inprogress" &&
                  selectedRequest.donorName && (
                    <div className="sm:col-span-2">
                      <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-gray-400">
                        Responding donor
                      </p>
                      <div className="flex items-center gap-2">
                        <HeartHandshake size={15} className="text-[#C90019]" />
                        <p className="text-[14px] font-semibold text-[#333333]">
                          {selectedRequest.donorName}
                        </p>
                      </div>
                      <p className="mt-1 text-[12px] text-gray-500">
                        {selectedRequest.donorEmail}
                        {selectedRequest.respondingDonorPhone
                          ? ` · ${selectedRequest.respondingDonorPhone}`
                          : ""}
                      </p>
                    </div>
                  )}
              </div>

              {/* Message */}
              <div className="mt-8">
                <p className="mb-4 text-[11px] font-medium uppercase tracking-[1.5px] text-gray-400">
                  Message from the family
                </p>

                <p className="text-[14px] leading-7 text-gray-500">
                  {selectedRequest.requestMessage ||
                    "No additional information provided."}
                </p>
              </div>

              {responseSuccess && (
                <p
                  role="status"
                  className="mt-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700"
                >
                  {responseSuccess}
                </p>
              )}

              {responseError && (
                <p
                  role="alert"
                  className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  {responseError}
                </p>
              )}

              {isOwnRequest && selectedRequest.donationStatus === "pending" && (
                <p className="mt-6 rounded-lg bg-[#FFF0F1] px-4 py-3 text-sm font-medium text-[#B90019]">
                  You cannot donate to your own blood request.
                </p>
              )}

              {canRespond && (
                <button
                  type="button"
                  disabled={responding}
                  onClick={() => void respond()}
                  className="mt-8 flex h-[62px] w-full items-center justify-center gap-2 rounded-xl bg-[#C94B4B] px-5 text-[14px] font-bold text-white shadow-sm transition hover:bg-[#B90019] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:text-[15px]"
                >
                  {responding ? (
                    <LoaderCircle size={18} className="animate-spin" />
                  ) : (
                    <HeartHandshake size={19} />
                  )}
                  I can donate — respond to request
                </button>
              )}

              {!canRespond && !isOwnRequest && selectedRequest.donationStatus !== "pending" && (
                <div className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-[#FAF9F7] px-4 py-4 text-sm text-gray-500">
                  <Info size={17} />
                  This request is no longer open for responses.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
