"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";

import { authClient } from "@/lib/auth-client";

/** Requirement route alias → existing donor My Requests workspace. */
export default function MyDonationRequestsRedirectPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) {
      router.replace(
        "/sign-in?redirect=%2Fdashboard%2Fmy-donation-requests",
      );
      return;
    }
    router.replace(
      session.user.role === "donor"
        ? "/dashboard/donor/my-requests"
        : "/dashboard/donor",
    );
  }, [isPending, session, router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F8F7]">
      <LoaderCircle size={22} className="animate-spin text-[#C90019]" />
    </main>
  );
}
