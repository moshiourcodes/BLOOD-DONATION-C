
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  HeartHandshake,
  Droplet,
  CheckCircle2,
  Loader2,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { API_URL, getAuthHeaders } from "@/lib/dashboard-api";

const DONOR_SUBMISSION_API_URL = `${API_URL}/api/v1/donor-submissions`;

interface DonorApiResponse {
  success?: boolean;
  message?: string;
  data?: { id?: string; _id?: string } | null;
}

const bloodGroups = [
  "A+", "A-", "B+", "B-",
  "AB+", "AB-", "O+", "O-",
];

export default function DonationRequestsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/sign-in?redirect=%2Fdonation-requests");
    }
  }, [isPending, session, router]);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    bloodGroup: "",
    gender: "",
    district: "",
    upazila: "",
    donationDate: "",
    donorInformation: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSubmitError("");
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^01[3-9]\d{8}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid Bangladesh phone number";
    }

    if (!formData.bloodGroup) {
      newErrors.bloodGroup = "Please select your blood group";
    }

    if (!formData.district.trim()) {
      newErrors.district = "District is required";
    }

    if (!formData.upazila.trim()) {
      newErrors.upazila = "Upazila is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitting) return;
    if (!validateForm()) return;

    setSubmitError("");
    setSubmitting(true);

    const payload: Record<string, string> = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      bloodGroup: formData.bloodGroup,
      district: formData.district.trim(),
      upazila: formData.upazila.trim(),
      donorInformation: formData.donorInformation.trim(),
    };

    if (formData.gender) {
      payload.gender = formData.gender;
    }

    if (formData.donationDate) {
      payload.donationDate = formData.donationDate;
    }

    try {
      const headers = await getAuthHeaders();
      const response = await fetch(DONOR_SUBMISSION_API_URL, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });

      let result: DonorApiResponse | null = null;

      try {
        result = (await response.json()) as DonorApiResponse;
      } catch {
        result = null;
      }

      if (!response.ok || !result?.success || !(result.data?.id || result.data?._id)) {
        setSubmitError(
          result?.message ||
            `Donor submission failed (HTTP ${response.status}). Please try again.`
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        "Unable to connect to the server. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Navbar-matching input styles
  const inputClass =
    "mt-2 h-12 w-full rounded-xl border border-[#E8DDE0] bg-white px-4 text-sm text-[#171717] outline-none transition-all placeholder:text-gray-400 hover:border-[#D9AAB1] focus:border-[#B90019] focus:ring-2 focus:ring-[#B90019]/10";

  const labelClass = "text-sm font-semibold text-[#292929]";

  // Success screen
  if (submitted) {
    return (
      <main className="flex min-h-[calc(100vh-76px)] items-center justify-center bg-[#FFF9FA] px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-[#F0E1E4] bg-white p-8 text-center shadow-[0_8px_35px_rgba(185,0,25,0.07)]">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
            <CheckCircle2 size={36} className="text-green-600" />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-[#920014]">
            Registration Successful!
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            Your donor registration has been saved successfully.
            Thank you for being willing to save lives.
          </p>

          <Link
            href="/"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#C90019] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#A90017]"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <div className="mt-4">
            <Link
              href="/dashboard/donor/requests"
              className="text-xs font-semibold text-[#C90019] hover:text-[#A90017]"
            >
              View in My Requests →
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#FFF9FA] px-4 py-10 sm:px-6 lg:py-14">

      <div className="mx-auto max-w-[680px] overflow-hidden rounded-2xl border border-[#F0E1E4] bg-white shadow-[0_8px_35px_rgba(185,0,25,0.06)]">

        {/* Form heading */}
        <div className="bg-[#FFF0F1] px-6 py-7 sm:px-8">
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-[#F3C8CF] bg-white px-4 py-1.5 text-xs font-semibold text-[#B90019]">
              Donor Registration
            </span>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white">
              <HeartHandshake size={24} className="text-[#B90019]" />
            </div>
          </div>

          <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-[#920014] sm:text-3xl">
            Become a Blood Donor
          </h1>

          <p className="mt-2 max-w-md text-sm leading-6 text-[#68464B]">
            Your one donation can give someone another chance at life.
            Register yourself and help someone in need.
          </p>
        </div>

        {/* Form body */}
        <form
          onSubmit={handleSubmit}
          className="space-y-7 p-6 sm:p-8"
          noValidate
        >
          {/* Personal information */}
          <section>
            <h2 className="mb-5 border-b border-[#F1E5E7] pb-3 text-base font-bold text-[#920014]">
              Personal Information
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Full Name <span className="text-[#C90019]">*</span>
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  className={inputClass}
                />

                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone Number <span className="text-[#C90019]">*</span>
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="01XXXXXXXXX"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                />

                {errors.phone && (
                  <p className="mt-1.5 text-xs text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="bloodGroup" className={labelClass}>
                  Blood Group <span className="text-[#C90019]">*</span>
                </label>

                <select
                  id="bloodGroup"
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select blood group</option>

                  {bloodGroups.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>

                {errors.bloodGroup && (
                  <p className="mt-1.5 text-xs text-red-600">
                    {errors.bloodGroup}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="gender" className={labelClass}>
                  Gender
                </label>

                <select
                  id="gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          </section>

          {/* Location information */}
          <section>
            <h2 className="mb-5 border-b border-[#F1E5E7] pb-3 text-base font-bold text-[#920014]">
              Location Information
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="district" className={labelClass}>
                  District <span className="text-[#C90019]">*</span>
                </label>

                <input
                  id="district"
                  name="district"
                  type="text"
                  placeholder="Enter your district"
                  value={formData.district}
                  onChange={handleChange}
                  className={inputClass}
                />

                {errors.district && (
                  <p className="mt-1.5 text-xs text-red-600">
                    {errors.district}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="upazila" className={labelClass}>
                  Upazila <span className="text-[#C90019]">*</span>
                </label>

                <input
                  id="upazila"
                  name="upazila"
                  type="text"
                  placeholder="Enter your upazila"
                  value={formData.upazila}
                  onChange={handleChange}
                  className={inputClass}
                />

                {errors.upazila && (
                  <p className="mt-1.5 text-xs text-red-600">
                    {errors.upazila}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Donation information */}
          <section>
            <h2 className="mb-5 border-b border-[#F1E5E7] pb-3 text-base font-bold text-[#920014]">
              Donation Information
            </h2>

            <div className="space-y-5">
              <div>
                <label htmlFor="donationDate" className={labelClass}>
                  Last Donation Date (Optional)
                </label>

                <input
                  id="donationDate"
                  name="donationDate"
                  type="date"
                  value={formData.donationDate}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="donorInformation" className={labelClass}>
                  Additional Information (Optional)
                </label>

                <textarea
                  id="donorInformation"
                  name="donorInformation"
                  rows={4}
                  placeholder="Write something about yourself..."
                  value={formData.donorInformation}
                  onChange={handleChange}
                  className={`${inputClass} h-auto resize-y py-3`}
                />
              </div>
            </div>
          </section>

          {/* Privacy note */}
          <div className="rounded-xl border border-[#F3E2E5] bg-[#FFF9FA] px-4 py-3">
            <p className="text-xs leading-5 text-[#68464B]">
              Your contact information will be used to coordinate blood
              donation. Please make sure your information is correct.
            </p>
          </div>

          {/* API error */}
          {submitError && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {submitError}
            </div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C90019] text-sm font-bold text-white shadow-[0_4px_12px_rgba(201,0,25,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A90017] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#C90019] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Droplet size={18} />
                Register as a Donor
              </>
            )}
          </button>

          {/* Back to Home */}
          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#B90019]"
            >
              <ArrowLeft size={15} />
              Back to Home
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
