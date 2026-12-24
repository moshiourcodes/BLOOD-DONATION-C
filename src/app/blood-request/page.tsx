"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Droplet,
  FileText,
  Heart,
  Hospital,
  Info,
  LoaderCircle,
  MapPin,
  Phone,
  Rocket,
  Send,
  UserRound,
  X,
  Zap,
} from "lucide-react";

type TabType = "request" | "donate";

interface RequestForm {
  patientName: string;
  patientAge: string;
  gender: string;
  bloodGroup: string;
  unitsNeeded: string;
  patientType: string;
  hospitalName: string;
  location: string;
  requiredDate: string;
  urgency: string;
  additionalInformation: string;
}

interface DonateForm {
  name: string;
  phone: string;
  bloodGroup: string;
  gender: string;
  district: string;
  upazila: string;
  availableDate: string;
  additionalInformation: string;
}

const initialRequestForm: RequestForm = {
  patientName: "",
  patientAge: "",
  gender: "",
  bloodGroup: "",
  unitsNeeded: "",
  patientType: "",
  hospitalName: "",
  location: "",
  requiredDate: "",
  urgency: "Emergency",
  additionalInformation: "",
};

const BLOOD_REQUEST_API_URL =
  "http://localhost:8080/api/v1/blood-requests";

interface BloodRequestApiResponse {
  success?: boolean;
  message?: string;
  data?: { id?: string; _id?: string };
}

const hasSavedId = (data?: BloodRequestApiResponse["data"]): boolean =>
  Boolean(data?.id || data?._id);

const initialDonateForm: DonateForm = {
  name: "",
  phone: "",
  bloodGroup: "",
  gender: "",
  district: "",
  upazila: "",
  availableDate: "",
  additionalInformation: "",
};

const inputClass =
  "h-10 w-full rounded-lg border border-[#E5E1E7] bg-white px-3 text-xs text-[#171827] outline-none transition placeholder:text-gray-400 hover:border-[#D9AAB1] focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10";

const labelClass = "mb-1.5 block text-xs font-semibold text-[#171827]";

function FormField({
  label,
  required = false,
  icon,
  children,
}: {
  label: string;
  required?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label className={labelClass}>
        {label} {required && <span className="text-[#C90019]">*</span>}
      </label>

      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-gray-500">
            {icon}
          </span>
        )}
        {children}
      </div>
    </div>
  );
}

function SelectField({
  value,
  onChange,
  placeholder,
  options,
  icon,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  options: string[];
  icon?: React.ReactNode;
}) {
  return (
    <div className="relative">
      {icon && (
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
          {icon}
        </span>
      )}

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClass} appearance-none pr-8 ${icon ? "pl-9" : ""}`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <ChevronDown
        size={15}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
      />
    </div>
  );
}

export default function BloodRequestPage() {
  const [activeTab, setActiveTab] = useState<TabType>("request");

  const [requestForm, setRequestForm] =
    useState<RequestForm>(initialRequestForm);

  const [donateForm, setDonateForm] = useState<DonateForm>(initialDonateForm);

  const [successMessage, setSuccessMessage] = useState("");
  const [requestSubmitting, setRequestSubmitting] = useState(false);
  const [requestFeedback, setRequestFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const updateRequest = <K extends keyof RequestForm>(
    field: K,
    value: RequestForm[K],
  ) => {
    setRequestForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const updateDonate = <K extends keyof DonateForm>(
    field: K,
    value: DonateForm[K],
  ) => {
    setDonateForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleRequestSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    if (requestSubmitting) return;

    setRequestFeedback(null);

    const requiredFields: (keyof RequestForm)[] = [
      "patientName",
      "patientAge",
      "gender",
      "bloodGroup",
      "unitsNeeded",
      "patientType",
      "hospitalName",
      "location",
      "requiredDate",
      "urgency",
    ];

    if (
      requiredFields.some((field) => !String(requestForm[field]).trim())
    ) {
      setRequestFeedback({
        type: "error",
        text: "Please complete all required fields.",
      });
      return;
    }

    const age = Number(requestForm.patientAge);
    const units = Number(requestForm.unitsNeeded);
    if (!Number.isInteger(age) || age < 0 || age > 120) {
      setRequestFeedback({
        type: "error",
        text: "Patient age must be between 0 and 120.",
      });
      return;
    }
    if (!Number.isInteger(units) || units < 1 || units > 100) {
      setRequestFeedback({
        type: "error",
        text: "Units needed must be between 1 and 100.",
      });
      return;
    }

    setRequestSubmitting(true);

    try {
      const response = await fetch(BLOOD_REQUEST_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName: requestForm.patientName.trim(),
          patientAge: age,
          gender: requestForm.gender,
          bloodGroup: requestForm.bloodGroup,
          unitsNeeded: units,
          patientType: requestForm.patientType,
          hospitalName: requestForm.hospitalName.trim(),
          location: requestForm.location.trim(),
          requiredDate: requestForm.requiredDate,
          urgency: requestForm.urgency,
          additionalInformation: requestForm.additionalInformation.trim(),
        }),
      });

      let result: BloodRequestApiResponse | null = null;
      try {
        result = (await response.json()) as BloodRequestApiResponse;
      } catch {
        result = null;
      }

      if (!response.ok || !result?.success || !hasSavedId(result.data)) {
        setRequestFeedback({
          type: "error",
          text:
            result?.message ||
            `Blood request could not be submitted (HTTP ${response.status}). Please try again.`,
        });
        return;
      }

      setRequestFeedback({
        type: "success",
        text: "Your blood request has been saved successfully.",
      });
      setRequestForm(initialRequestForm);
    } catch {
      setRequestFeedback({
        type: "error",
        text: "Unable to connect to the server. Please check your connection and try again.",
      });
    } finally {
      setRequestSubmitting(false);
    }
  };

  const handleDonateSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage(
      "Your donor availability form passed frontend validation. Backend integration will be added in the next phase.",
    );
  };

  const resetForms = () => {
    setRequestForm(initialRequestForm);
    setDonateForm(initialDonateForm);
    setSuccessMessage("");
    setRequestFeedback(null);
  };

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  return (
    <main className="min-h-screen bg-[#FFFAFB]">
      {/* Compact Hero */}
      <section className="relative overflow-hidden border-b border-[#F8E5E8] bg-gradient-to-r from-white via-[#FFF8F9] to-[#FFF0F2]">
        <div className="absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[#FCE4E9]/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 pb-5 pt-5 sm:px-6">
          <Link
            href="/"
            className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C90019] hover:text-[#A90015]"
          >
            <ArrowRight size={14} className="rotate-180" />
            Back to Home
          </Link>

          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#151C28] sm:text-3xl">
                Blood <span className="text-[#C90019]">Request</span>
              </h1>

              <p className="mt-1 max-w-xl text-xs leading-5 text-gray-600 sm:text-sm">
                Request blood from our verified donor community and get help
                quickly.
              </p>
            </div>

            <div className="hidden h-16 w-16 items-center justify-center rounded-2xl bg-[#FFE5E9] text-[#C90019] sm:flex">
              <Droplet size={34} className="fill-current" />
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-5 grid max-w-xl grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveTab("request");
                setSuccessMessage("");
                setRequestFeedback(null);
              }}
              className={`flex h-11 items-center justify-center gap-2 rounded-lg px-3 text-xs font-bold transition sm:text-sm ${
                activeTab === "request"
                  ? "bg-[#C90019] text-white shadow-sm"
                  : "border border-gray-200 bg-white text-[#151C28] hover:border-[#C90019] hover:text-[#C90019]"
              }`}
            >
              <Droplet size={17} />
              Request Blood
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("donate");
                setSuccessMessage("");
                setRequestFeedback(null);
              }}
              className={`flex h-11 items-center justify-center gap-2 rounded-lg px-3 text-xs font-bold transition sm:text-sm ${
                activeTab === "donate"
                  ? "bg-[#C90019] text-white shadow-sm"
                  : "border border-gray-200 bg-white text-[#151C28] hover:border-[#C90019] hover:text-[#C90019]"
              }`}
            >
              <Heart size={17} />
              Donate Blood
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-4 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(250px,0.8fr)]">
        {/* Form Card */}
        <div className="overflow-hidden rounded-xl border border-[#EEE7EB] bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-3 sm:px-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF0F2] text-[#C90019]">
              {activeTab === "request" ? (
                <FileText size={19} />
              ) : (
                <Heart size={19} />
              )}
            </div>

            <div>
              <h2 className="text-base font-extrabold text-[#151C28] sm:text-lg">
                {activeTab === "request"
                  ? "Create a Blood Request"
                  : "Register as a Blood Donor"}
              </h2>

              <p className="mt-0.5 text-[11px] text-gray-500 sm:text-xs">
                {activeTab === "request"
                  ? "Provide patient and hospital details."
                  : "Provide your information to become a donor."}
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5">
            {(activeTab === "request"
              ? requestFeedback?.text
              : successMessage) && (
              <div
                role={activeTab === "request" && requestFeedback?.type === "error" ? "alert" : "status"}
                className={`mb-4 flex items-start gap-2 rounded-lg border p-3 ${
                  activeTab === "request" && requestFeedback?.type === "error"
                    ? "border-red-200 bg-red-50"
                    : "border-green-200 bg-green-50"
                }`}
              >
                <CheckCircle2
                  size={18}
                  className={`mt-0.5 shrink-0 ${
                    activeTab === "request" && requestFeedback?.type === "error"
                      ? "text-red-600"
                      : "text-green-600"
                  }`}
                />

                <div>
                  <p
                    className={`text-xs font-bold ${
                      activeTab === "request" && requestFeedback?.type === "error"
                        ? "text-red-800"
                        : "text-green-800"
                    }`}
                  >
                    {activeTab === "request"
                      ? requestFeedback?.type === "error"
                        ? "Unable to submit blood request"
                        : "Blood request submitted"
                      : "Frontend validation successful"}
                  </p>
                  <p
                    className={`mt-1 text-[11px] leading-5 ${
                      activeTab === "request" && requestFeedback?.type === "error"
                        ? "text-red-700"
                        : "text-green-700"
                    }`}
                  >
                    {activeTab === "request"
                      ? requestFeedback?.text
                      : successMessage}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    activeTab === "request"
                      ? setRequestFeedback(null)
                      : setSuccessMessage("")
                  }
                  className="ml-auto text-green-700"
                  aria-label="Dismiss message"
                >
                  <X size={15} />
                </button>
              </div>
            )}

            {/* Request Form */}
            {activeTab === "request" && (
              <form onSubmit={handleRequestSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
                  <div className="lg:col-span-3">
                    <FormField
                      label="Patient Name"
                      required
                      icon={<UserRound size={16} />}
                    >
                      <input
                        required
                        type="text"
                        value={requestForm.patientName}
                        onChange={(event) =>
                          updateRequest("patientName", event.target.value)
                        }
                        placeholder="Patient's full name"
                        className={`${inputClass} pl-9`}
                      />
                    </FormField>
                  </div>

                  <div className="lg:col-span-2">
                    <FormField
                      label="Patient Age"
                      required
                      icon={<CalendarDays size={16} />}
                    >
                      <input
                        required
                        type="number"
                        min="0"
                        max="120"
                        value={requestForm.patientAge}
                        onChange={(event) =>
                          updateRequest("patientAge", event.target.value)
                        }
                        placeholder="e.g. 28"
                        className={`${inputClass} pl-9`}
                      />
                    </FormField>
                  </div>

                  <div className="lg:col-span-1">
                    <FormField label="Gender" required>
                      <SelectField
                        value={requestForm.gender}
                        onChange={(value) => updateRequest("gender", value)}
                        placeholder="Select"
                        options={["Male", "Female", "Other"]}
                      />
                    </FormField>
                  </div>

                  <div className="lg:col-span-2">
                    <FormField label="Blood Group" required>
                      <SelectField
                        value={requestForm.bloodGroup}
                        onChange={(value) => updateRequest("bloodGroup", value)}
                        placeholder="Select group"
                        options={bloodGroups}
                        icon={<Droplet size={16} />}
                      />
                    </FormField>
                  </div>

                  <div className="lg:col-span-2">
                    <FormField label="Units Needed" required>
                      <input
                        required
                        type="number"
                        min="1"
                        max="100"
                        value={requestForm.unitsNeeded}
                        onChange={(event) =>
                          updateRequest("unitsNeeded", event.target.value)
                        }
                        placeholder="e.g. 2"
                        className={inputClass}
                      />
                    </FormField>
                  </div>

                  <div className="lg:col-span-2">
                    <FormField label="Patient Type" required>
                      <SelectField
                        value={requestForm.patientType}
                        onChange={(value) =>
                          updateRequest("patientType", value)
                        }
                        placeholder="Select type"
                        options={[
                          "General Patient",
                          "Accident Patient",
                          "Surgery Patient",
                          "Pregnant Patient",
                          "Thalassemia Patient",
                          "Other",
                        ]}
                      />
                    </FormField>
                  </div>

                  <div className="lg:col-span-3">
                    <FormField
                      label="Hospital Name"
                      required
                      icon={<Hospital size={16} />}
                    >
                      <input
                        required
                        type="text"
                        value={requestForm.hospitalName}
                        onChange={(event) =>
                          updateRequest("hospitalName", event.target.value)
                        }
                        placeholder="Hospital name"
                        className={`${inputClass} pl-9`}
                      />
                    </FormField>
                  </div>

                  <div className="lg:col-span-3">
                    <FormField
                      label="Location"
                      required
                      icon={<MapPin size={16} />}
                    >
                      <input
                        required
                        type="text"
                        value={requestForm.location}
                        onChange={(event) =>
                          updateRequest("location", event.target.value)
                        }
                        placeholder="Area, city or district"
                        className={`${inputClass} pl-9`}
                      />
                    </FormField>
                  </div>

                  <div className="lg:col-span-3">
                    <FormField
                      label="Required Date"
                      required
                      icon={<CalendarDays size={16} />}
                    >
                      <input
                        required
                        type="date"
                        onFocus={(event) => {
                          event.currentTarget.min = new Date()
                            .toISOString()
                            .split("T")[0];
                        }}
                        value={requestForm.requiredDate}
                        onChange={(event) =>
                          updateRequest("requiredDate", event.target.value)
                        }
                        className={`${inputClass} pl-9`}
                      />
                    </FormField>
                  </div>

                  <div className="lg:col-span-3">
                    <label className={labelClass}>
                      Urgency <span className="text-[#C90019]">*</span>
                    </label>

                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        {
                          value: "Emergency",
                          color: "border-[#C90019] bg-[#FFF0F2] text-[#C90019]",
                        },
                        {
                          value: "Urgent",
                          color: "border-[#F0A33A] bg-[#FFF7E8] text-[#B66A00]",
                        },
                        {
                          value: "Normal",
                          color: "border-[#B9DDBF] bg-[#EFF9F0] text-[#16803D]",
                        },
                      ].map((item) => {
                        const active = requestForm.urgency === item.value;

                        return (
                          <button
                            key={item.value}
                            type="button"
                            onClick={() => updateRequest("urgency", item.value)}
                            className={`flex h-10 items-center justify-center gap-1 rounded-lg border px-1 text-[10px] font-bold transition sm:text-xs ${
                              active
                                ? item.color
                                : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                            }`}
                          >
                            {active ? (
                              <CheckCircle2 size={13} />
                            ) : (
                              <span className="h-3 w-3 rounded-full border border-gray-300" />
                            )}
                            {item.value}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Additional Information</label>

                  <textarea
                    rows={3}
                    maxLength={500}
                    value={requestForm.additionalInformation}
                    onChange={(event) =>
                      updateRequest("additionalInformation", event.target.value)
                    }
                    placeholder="Describe the patient's condition or important details..."
                    className="w-full resize-none rounded-lg border border-[#E5E1E7] bg-white p-3 text-xs text-[#171827] outline-none transition placeholder:text-gray-400 focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10"
                  />

                  <p className="mt-1 text-right text-[10px] text-gray-500">
                    {requestForm.additionalInformation.length} / 500
                  </p>
                </div>

                <div className="flex flex-col-reverse justify-between gap-2 border-t border-gray-100 pt-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={resetForms}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 text-xs font-bold text-gray-600 transition hover:bg-gray-50"
                  >
                    <X size={15} />
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={requestSubmitting}
                    aria-busy={requestSubmitting}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#C90019] px-6 text-xs font-bold text-white shadow-sm transition hover:bg-[#A90015] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {requestSubmitting ? (
                      <>
                        <LoaderCircle size={15} className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Submit Blood Request
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Donate Form */}
            {activeTab === "donate" && (
              <form onSubmit={handleDonateSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <FormField
                    label="Full Name"
                    required
                    icon={<UserRound size={16} />}
                  >
                    <input
                      required
                      type="text"
                      value={donateForm.name}
                      onChange={(event) =>
                        updateDonate("name", event.target.value)
                      }
                      placeholder="Your full name"
                      className={`${inputClass} pl-9`}
                    />
                  </FormField>

                  <FormField
                    label="Phone Number"
                    required
                    icon={<Phone size={16} />}
                  >
                    <input
                      required
                      type="tel"
                      pattern="01[3-9][0-9]{8}"
                      value={donateForm.phone}
                      onChange={(event) =>
                        updateDonate("phone", event.target.value)
                      }
                      placeholder="01XXXXXXXXX"
                      className={`${inputClass} pl-9`}
                    />
                  </FormField>

                  <FormField label="Blood Group" required>
                    <SelectField
                      value={donateForm.bloodGroup}
                      onChange={(value) => updateDonate("bloodGroup", value)}
                      placeholder="Select blood group"
                      options={bloodGroups}
                      icon={<Droplet size={16} />}
                    />
                  </FormField>

                  <FormField label="Gender" required>
                    <SelectField
                      value={donateForm.gender}
                      onChange={(value) => updateDonate("gender", value)}
                      placeholder="Select gender"
                      options={["Male", "Female", "Other"]}
                    />
                  </FormField>

                  <FormField
                    label="District"
                    required
                    icon={<MapPin size={16} />}
                  >
                    <input
                      required
                      type="text"
                      value={donateForm.district}
                      onChange={(event) =>
                        updateDonate("district", event.target.value)
                      }
                      placeholder="Your district"
                      className={`${inputClass} pl-9`}
                    />
                  </FormField>

                  <FormField
                    label="Upazila"
                    required
                    icon={<MapPin size={16} />}
                  >
                    <input
                      required
                      type="text"
                      value={donateForm.upazila}
                      onChange={(event) =>
                        updateDonate("upazila", event.target.value)
                      }
                      placeholder="Your upazila"
                      className={`${inputClass} pl-9`}
                    />
                  </FormField>

                  <FormField
                    label="Available Donation Date"
                    icon={<CalendarDays size={16} />}
                  >
                    <input
                      type="date"
                      value={donateForm.availableDate}
                      onChange={(event) =>
                        updateDonate("availableDate", event.target.value)
                      }
                      className={`${inputClass} pl-9`}
                    />
                  </FormField>
                </div>

                <div>
                  <label className={labelClass}>Additional Information</label>

                  <textarea
                    rows={3}
                    maxLength={500}
                    value={donateForm.additionalInformation}
                    onChange={(event) =>
                      updateDonate("additionalInformation", event.target.value)
                    }
                    placeholder="Tell us about your availability..."
                    className="w-full resize-none rounded-lg border border-[#E5E1E7] bg-white p-3 text-xs outline-none focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10"
                  />

                  <p className="mt-1 text-right text-[10px] text-gray-500">
                    {donateForm.additionalInformation.length} / 500
                  </p>
                </div>

                <div className="flex flex-col-reverse justify-between gap-2 border-t border-gray-100 pt-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={resetForms}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 text-xs font-bold text-gray-600 hover:bg-gray-50"
                  >
                    <X size={15} />
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#C90019] px-6 text-xs font-bold text-white shadow-sm hover:bg-[#A90015]"
                  >
                    <Heart size={15} />
                    Register as Donor
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Compact Sidebar */}
        <aside className="space-y-4">
          {/* Guidelines */}
          <div className="overflow-hidden rounded-xl border border-[#F4E1E5] bg-white shadow-sm">
            <div className="flex items-center gap-2.5 bg-[#FFF0F2] px-4 py-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#C90019]">
                <Droplet size={17} className="fill-current" />
              </div>

              <h3 className="text-base font-bold text-[#151C28]">
                {activeTab === "request"
                  ? "Request Guidelines"
                  : "Donor Guidelines"}
              </h3>
            </div>

            <div className="space-y-3 p-4">
              {(activeTab === "request"
                ? [
                    "Provide accurate and complete information.",
                    "Use the correct hospital name and location.",
                    "Mention the exact blood group and units needed.",
                    "Choose the right urgency level.",
                    "Keep your contact information active.",
                  ]
                : [
                    "Provide your correct contact information.",
                    "Select your actual blood group.",
                    "Enter your current location.",
                    "Keep your availability updated.",
                    "Only register if you are willing to donate.",
                  ]
              ).map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 fill-[#C90019] text-white"
                  />
                  <p className="text-xs leading-5 text-[#252535]">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Urgency Levels */}
          <div className="overflow-hidden rounded-xl border border-[#F4E1E5] bg-white shadow-sm">
            <div className="flex items-center gap-2.5 bg-[#FFF0F2] px-4 py-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#C90019]">
                <Zap size={17} />
              </div>

              <h3 className="text-base font-bold text-[#151C28]">
                Urgency Levels
              </h3>
            </div>

            <div className="divide-y divide-gray-100 px-4">
              <div className="flex items-center gap-2 py-3">
                <span className="inline-flex min-w-24 items-center gap-1.5 rounded-lg bg-[#FFF0F2] px-2 py-1.5 text-[11px] font-bold text-[#C90019]">
                  <Rocket size={14} />
                  Emergency
                </span>
                <p className="text-[11px] leading-4 text-gray-600">
                  Immediate need (within a few hours)
                </p>
              </div>

              <div className="flex items-center gap-2 py-3">
                <span className="inline-flex min-w-24 items-center gap-1.5 rounded-lg bg-[#FFF5E5] px-2 py-1.5 text-[11px] font-bold text-[#B66A00]">
                  <Clock3 size={14} />
                  Urgent
                </span>
                <p className="text-[11px] leading-4 text-gray-600">
                  Needed within 1–2 days
                </p>
              </div>

              <div className="flex items-center gap-2 py-3">
                <span className="inline-flex min-w-24 items-center gap-1.5 rounded-lg bg-[#EAF7EC] px-2 py-1.5 text-[11px] font-bold text-[#16803D]">
                  <CalendarDays size={14} />
                  Normal
                </span>
                <p className="text-[11px] leading-4 text-gray-600">
                  Can be donated within a few days
                </p>
              </div>
            </div>
          </div>

          {/* Help Card */}
          <div className="rounded-xl border border-[#F4E1E5] bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF0F2] text-[#C90019]">
                <Info size={17} />
              </div>

              <h3 className="text-sm font-bold text-[#151C28]">Need Help?</h3>
            </div>

            <p className="mt-2 text-xs leading-5 text-gray-600">
              Accurate information helps connect donors with people who need
              blood.
            </p>

            <Link
              href="/contact"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#C90019] hover:text-[#A90015]"
            >
              Contact Us
              <ArrowRight size={14} />
            </Link>
          </div>
        </aside>
      </section>
    </main>
  );
}
