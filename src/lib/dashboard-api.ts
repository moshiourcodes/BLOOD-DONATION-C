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
  requesterId?: string;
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
  respondingDonorId?: string;
  respondingDonorName?: string;
  respondingDonorEmail?: string;
  respondingDonorPhone?: string;
  respondedAt?: string;
  completedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

/** Public pending-request projection used by All Donation Requests. */
export interface PublicDonationRequest {
  id: string;
  requesterId: string;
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
  createdAt?: string;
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

export interface DonorRegistration {
  id: string;
  userId: string | null;
  name: string;
  phone: string | null;
  bloodGroup: string | null;
  gender: string | null;
  district: string | null;
  upazila: string | null;
  donorLocation: string | null;
  donationDate: string | null;
  donationStatus: DonationStatus;
  donorInformation: string;
  registrationDate: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

/**
 * An individual donation submission created by the public
 * "Become a Blood Donor" form (collection `donorsubmissions`).
 */
export interface DonorSubmission {
  id: string;
  userId: string;
  donorName: string;
  donorEmail: string;
  phone: string;
  bloodGroup: string;
  gender?: string;
  district: string;
  upazila: string;
  donorInformation: string;
  donationDate: string | null;
  submissionDate: string;
  donationStatus: DonationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface DonorSubmissionListResponse {
  submissions: DonorSubmission[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

/** Shape of a record returned by `GET /api/v1/donors`. */
export interface DonorRecord {
  _id?: string;
  id?: string;
  name: string;
  donorLocation?: string | null;
  donarLocation?: string | null;
  bloodGroup?: string | null;
  donationDate?: string | null;
  donationStatus?: DonationStatus;
  donorInformation?: string | null;
  phone?: string | null;
  gender?: string | null;
  district?: string | null;
  upazila?: string | null;
  userId?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export type FundingPaymentStatus =
  | "pending"
  | "succeeded"
  | "failed"
  | "canceled"
  | "expired";

export interface FundingRecord {
  id: string;
  contributorName: string;
  amount: number;
  currency?: string;
  fundingDate: string;
  paymentStatus?: FundingPaymentStatus;
}

export interface FundingListResponse {
  records: FundingRecord[];
  total: number;
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export interface CheckoutSessionResult {
  url: string;
  sessionId: string;
  amount: number;
  currency: string;
}

export interface SessionFundingStatus {
  paymentStatus: FundingPaymentStatus;
  amount: number;
  currency: string;
  contributorName: string;
  contributorEmail: string;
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
  // `/api/auth/token` requires an authenticated session cookie; calling it
  // before a valid session exists returns 401 by design.
  const result = await authClient.token();
  const token = result.data?.token;
  if (!token) {
    throw new Error("Your session is missing or expired. Please sign in again.");
  }
  return { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
};

/**
 * Attach the Better Auth JWT when a session exists; otherwise send no auth
 * header so public funding contributions work without signing in.
 */
export const getOptionalAuthHeaders = async (): Promise<HeadersInit> => {
  try {
    return await getAuthHeaders();
  } catch {
    return { "Content-Type": "application/json" };
  }
};

export const apiRequestOptional = async <T>(
  path: string,
  options: RequestInit = {},
): Promise<T> => {
  const headers = await getOptionalAuthHeaders();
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

/**
 * Sole data source for Donor Overview and My Donation Requests: the
 * authenticated donor's own records from the `donationrequests` collection.
 * Never reads `donors` registrations or `bloodrequests`.
 */
export const fetchOwnDonationRequests = async (
  page = 1,
  limit = 100,
): Promise<PaginatedRequests<DonationRequest>> =>
  apiRequest<PaginatedRequests<DonationRequest>>(
    `/api/v1/donation-requests/my-requests?page=${page}&limit=${limit}`,
  );

/** Authenticated donor's own individual donation submissions. */
export const fetchMyDonorSubmissions = async (
  page = 1,
  limit = 100,
): Promise<DonorSubmissionListResponse> =>
  apiRequest<DonorSubmissionListResponse>(
    `/api/v1/donor-submissions/my-submissions?page=${page}&limit=${limit}`,
  );

/** Atomically respond to a pending request as the authenticated donor. */
export const respondToDonationRequest = async (
  id: string,
): Promise<DonationRequest> =>
  apiRequest<DonationRequest>(`/api/v1/donation-requests/${id}/respond`, {
    method: "POST",
  });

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
