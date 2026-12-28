"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Heart, LoaderCircle, Plus, Wallet } from "lucide-react";

import Navbar from "@/app/components/Nabvar";
import {
  apiRequestOptional,
  formatFundingDate,
  runInEffect,
  type FundingListResponse,
} from "@/lib/dashboard-api";

/** Public Funding page backed by the same shared `funding` collection. */
export default function PublicFundingPage() {
  const [records, setRecords] = useState<FundingListResponse["records"]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiRequestOptional<FundingListResponse>(
        "/api/v1/funding?limit=1000",
      );
      setRecords(data.records);
      setTotal(data.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load funding records.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    runInEffect(load);
  }, [load]);

  return (
    <div className="min-h-screen bg-[#FFF5F7] text-[#1D2433]">
      <Navbar />

      <main className="px-4 pb-16 pt-[104px] sm:px-6">
        <div className="mx-auto max-w-[960px]">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE3E8] px-4 py-1.5 text-[12px] font-semibold text-[#B90019]">
                <Heart size={14} className="fill-[#C90019] text-[#C90019]" />
                Support BloodBondu
              </span>
              <h1 className="mt-4 text-[32px] font-extrabold tracking-tight text-[#1D2433] sm:text-[38px]">
                Funding
              </h1>
              <p className="mt-2 text-[14px] text-[#5B6070]">
                Every contribution helps us maintain the platform and connect blood
                with those in need.
              </p>
            </div>

            <Link
              href="/funding/give"
              className="inline-flex h-[52px] items-center justify-center gap-2 self-start rounded-xl bg-[#C90019] px-6 text-sm font-bold text-white shadow-sm transition hover:bg-[#B90019] sm:self-center"
            >
              <Plus size={18} />
              Give Fund
            </Link>
          </div>

          <div className="mb-7 flex items-center gap-4 rounded-xl border border-[#F3E2E6] bg-white px-6 py-5 shadow-[0_2px_12px_rgba(160,20,45,0.04)]">
            <div className="flex h-[53px] w-[53px] items-center justify-center rounded-xl bg-[#EDF8F1] text-[#39865C]">
              <Wallet size={20} />
            </div>
            <div>
              <h2 className="text-[25px] font-bold tracking-tight text-[#252525]">
                ৳{total.toLocaleString("en-BD")}
              </h2>
              <p className="mt-1 text-xs text-gray-400">Total successful funding</p>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <section className="rounded-xl border border-[#F3E2E6] bg-white p-5 shadow-[0_2px_12px_rgba(160,20,45,0.04)] sm:p-7">
            <h2 className="mb-5 text-[21px] font-medium text-[#252525]">
              Contributions
            </h2>

            {loading ? (
              <div className="flex items-center gap-3 py-10 text-sm text-gray-500">
                <LoaderCircle size={20} className="animate-spin text-[#C90019]" />
                Loading contributions...
              </div>
            ) : records.length === 0 ? (
              <p className="py-10 text-center text-sm text-gray-400">
                No contributions recorded yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#FAF9F7] text-[11px] font-semibold text-gray-400">
                      <th className="px-4 py-4">Contributor</th>
                      <th className="px-4 py-4">Amount</th>
                      <th className="px-4 py-4">Funding date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map((record) => (
                      <tr
                        key={record.id}
                        className="border-b border-gray-100 text-sm text-gray-600"
                      >
                        <td className="px-4 py-4 font-medium text-[#333333]">
                          {record.contributorName}
                        </td>
                        <td className="px-4 py-4">
                          ৳{record.amount.toLocaleString("en-BD")}
                        </td>
                        <td className="px-4 py-4 text-xs text-gray-500">
                          {formatFundingDate(record.fundingDate)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
