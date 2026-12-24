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
  donorLocation?: string;
  donarLocation?: string;
  donationDate?: string;
  donationStatus: DonationStatus;
  donorInformation?: string;
};

type DonorApiResponse = {
  success: boolean;
  message: string;
  data: Donor[];
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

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
          : "Something went wrong while loading donors.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const filteredDonors = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return donors.filter((donor) => {
      const location = donor.donorLocation || donor.donarLocation || "";

      const matchesBlood =
        bloodGroup === "All" || donor.bloodGroup === bloodGroup;

      const matchesSearch =
        !query ||
        donor.name?.toLowerCase().includes(query) ||
        location.toLowerCase().includes(query) ||
        donor.donorInformation?.toLowerCase().includes(query);

      return matchesBlood && matchesSearch;
    });
  }, [donors, bloodGroup, searchQuery]);

  const handleSearch = async () => {
    setHasSearched(true);

    // Fetch records when the user searches for the first time.
    if (donors.length === 0) {
      await fetchDonors();
    } else {
      document.getElementById("donor-results")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleBloodGroupClick = async (group: string) => {
    setBloodGroup((current) => (current === group ? "All" : group));
    setSearchQuery("");
    setHasSearched(true);

    if (donors.length === 0) {
      await fetchDonors();
    } else {
      setTimeout(() => {
        document.getElementById("donor-results")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  };

  const resetFilters = () => {
    setBloodGroup("All");
    setSearchQuery("");
    setHasSearched(false);
    setError("");
  };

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
              Every drop matters. Search for blood donors by blood group and
              location to find someone who may be able to help.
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

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleSearch}
                disabled={loading}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#C90019] px-6 text-sm font-bold text-white shadow-lg shadow-[#C90019]/20 transition hover:-translate-y-0.5 hover:bg-[#A90015] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <LoaderCircle size={18} className="animate-spin" />
                ) : (
                  <Search size={18} />
                )}
                {loading ? "Searching..." : "Search Donors"}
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
        <div className="mb-5">
          <h2 className="text-2xl font-bold text-[#172033]">
            Browse by Blood Group
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Select a blood group to find matching donors.
          </p>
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
              <Droplet
                size={21}
                className={
                  bloodGroup === group ? "text-white" : "text-[#C90019]"
                }
              />

              <span className="mt-2 text-lg font-extrabold">{group}</span>

              {bloodGroup === group && (
                <span className="mt-1 text-[10px] font-semibold text-white">
                  Selected
                </span>
              )}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Search Results - Hidden Until User Searches */}
      <section
        id="donor-results"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-12"
      >
        {!hasSearched && !loading && (
          <div className="rounded-2xl border border-dashed border-[#E8B5BD] bg-white px-5 py-14 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF0F2] text-[#C90019]">
              <Search size={28} />
            </div>

            <h3 className="mt-5 text-xl font-bold text-[#172033]">
              Find Your Blood Donor
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              Search by name or location, or select a blood group above to see
              matching donor records.
            </p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#F1E2E4] bg-white px-5 py-16">
            <LoaderCircle className="animate-spin text-[#C90019]" size={36} />
            <p className="mt-4 text-sm font-medium text-gray-500">
              Loading donor information...
            </p>
          </div>
        )}

        {!loading && error && hasSearched && (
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

        {!loading && !error && hasSearched && (
          <>
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#172033] sm:text-2xl">
                  {bloodGroup === "All"
                    ? "Search Results"
                    : `${bloodGroup} Blood Group Donors`}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {filteredDonors.length} matching donor
                  {filteredDonors.length === 1 ? "" : "s"} found
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-xl bg-[#FFF0F2] px-3 py-2 text-sm font-semibold text-[#C90019]">
                <Users size={17} />
                {filteredDonors.length}
              </div>
            </div>

            {filteredDonors.length > 0 ? (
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
                                {donor.donorLocation ||
                                  donor.donarLocation ||
                                  "Location not provided"}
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
            ) : (
              <div className="rounded-2xl border border-dashed border-[#E8B5BD] bg-white px-5 py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF0F2] text-[#C90019]">
                  <SearchX size={30} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#172033]">
                  No Donors Found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                  We couldn&apos;t find any donor records matching your search.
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
          </>
        )}
      </section>

      {/* Become a Donor */}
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
              Your donation can give someone another chance at life. Register as
              a donor and make a difference.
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
