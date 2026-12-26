import { authClient } from "@/lib/auth-client";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export type DonationStatus = "pending" | "inprogress" | "done" | "canceled";
/** Exactly three roles per docs/requirements.md §6. */
export type UserRole = "donor" | "volunteer" | "admin";
export type NormalRole = "donor" | "volunteer";
export type UserStatus = "active" | "blocked";

export interface DonationRequest {
  id: string;
  requesterName: string;
  requesterEmail: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  requestMessage: string;
  status: DonationStatus;
  donorName?: string;
  donorEmail?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PaginatedRequests<T> {
  requests: T[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

/** Defer an initial async fetch out of the synchronous effect body. */
export const runInEffect = (task: () => Promise<void>): void => {
  void Promise.resolve().then(task);
};

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  role: UserRole;
  baseRole: NormalRole | null;
  status: UserStatus;
  bloodGroup: string | null;
  district: string | null;
  upazila: string | null;
  createdAt?: string;
}

export interface FundingRecord {
  id: string;
  contributorName: string;
  amount: number;
  fundingDate: string;
}

export interface DashboardOverview {
  totalUsers: number;
  totalDonors: number;
  totalVolunteers: number;
  totalAdmins: number;
  totalFunding: number;
  totalDonationRequests: number;
  pendingRequests: number;
  inprogressRequests: number;
  doneRequests: number;
  recentRequests: DonationRequest[];
}

export interface ApiResult<T> {
  success: boolean;
  message?: string;
  data?: T;
}

/** Attach the Better Auth JWT required by all private dashboard APIs. */
export const getAuthHeaders = async (): Promise<HeadersInit> => {
  const result = await authClient.token();
  const token = result.data?.token;
  if (!token) throw new Error("Unable to obtain an authentication token.");
  return { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
};

export const apiRequest = async <T>(
  path: string,
  options: RequestInit = {},
): Promise<T> => {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { ...headers, ...(options.headers as Record<string, string>) },
    cache: "no-store",
  });

  const text = await response.text();
  let body: ApiResult<T> | null = null;
  try {
    body = text ? (JSON.parse(text) as ApiResult<T>) : null;
  } catch {
    body = null;
  }

  if (!response.ok || !body?.success) {
    throw new Error(body?.message || `Request failed (${response.status})`);
  }
  return body.data as T;
};

export const getStatusStyle = (status: DonationStatus): string => {
  switch (status) {
    case "pending":
      return "bg-[#FFF4D9] text-[#A16207]";
    case "inprogress":
      return "bg-[#E0F2FE] text-[#0369A1]";
    case "done":
      return "bg-[#DCFCE7] text-[#15803D]";
    case "canceled":
      return "bg-[#FEE2E2] text-[#B91C1C]";
  }
};

export const formatStatus = (status: DonationStatus): string =>
  status === "inprogress" ? "In Progress" : status.charAt(0).toUpperCase() + status.slice(1);

export const formatFundingDate = (value: string): string => {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const getInitials = (name?: string | null): string =>
  (name || "U")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
