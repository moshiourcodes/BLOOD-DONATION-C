"use client";

import { useCallback, useEffect, useState } from "react";

import { apiRequest, runInEffect, type UserProfile } from "@/lib/dashboard-api";

/** Load the authenticated user's own database profile for dashboard pages. */
export const useDashboardUser = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiRequest<UserProfile>("/api/v1/users/me");
      setUser(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load profile.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    runInEffect(reload);
  }, [reload]);

  return { user, loading, error, reload };
};
