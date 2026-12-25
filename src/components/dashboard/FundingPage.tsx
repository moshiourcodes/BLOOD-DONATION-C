"use client";

import { useCallback, useEffect, useState } from "react";
import { LoaderCircle, Plus, Wallet, X } from "lucide-react";

import {
  apiRequest,
  formatFundingDate,
  runInEffect,
  type FundingRecord,
} from "@/lib/dashboard-api";

/** Private funding workspace: real MongoDB contributions (requirements §15). */
export default function FundingPage() {
  const [records, setRecords] = useState<FundingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiRequest<FundingRecord[]>("/api/v1/funding");
      setRecords(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load funding records.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    runInEffect(load);
  }, [load]);

  const giveFund = async () => {
    setSubmitting(true);
    setError("");
    try {
      await apiRequest("/api/v1/funding", {
        method: "POST",
        body: JSON.stringify({ amount: Number(amount) }),
      });
      setAmount("");
      setModalOpen(false);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to record contribution.");
    } finally {
      setSubmitting(false);
    }
  };

  const total = records.reduce((sum, record) => sum + record.amount, 0);

  return (
    <div>
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-400">
            Community support
          </p>
          <h1 className="text-[32px] font-medium tracking-tight text-[#222222] sm:text-[38px]">
            Funding
          </h1>
          <p className="mt-3 text-[14px] text-gray-500 sm:text-[15px]">
            Contributions recorded for blood donation support.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex h-[52px] items-center justify-center gap-2 self-start rounded-xl bg-[#C90019] px-6 text-sm font-bold text-white shadow-sm transition hover:brightness-95 sm:self-center"
        >
          <Plus size={18} />
          Give Fund
        </button>
      </div>

      <div className="mb-7 flex items-center gap-4 rounded-xl border border-[#EEEEEE] bg-white px-6 py-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
        <div className="flex h-[53px] w-[53px] items-center justify-center rounded-xl bg-[#EDF8F1] text-[#39865C]">
          <Wallet size={20} />
        </div>
        <div>
          <h2 className="text-[25px] font-bold tracking-tight text-[#252525]">
            ৳{total.toLocaleString("en-BD")}
          </h2>
          <p className="mt-1 text-xs text-gray-400">Total funding</p>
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

      <section className="rounded-xl border border-[#EEEEEE] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)] sm:p-7">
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
                    <td className="px-4 py-4">৳{record.amount.toLocaleString("en-BD")}</td>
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

      {modalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-[420px] rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="text-lg font-semibold text-[#252525]">Give Fund</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>
            <label className="mb-2 block text-xs font-semibold text-[#333333]">
              Funding amount (৳)
            </label>
            <input
              type="number"
              min="1"
              max="1000000"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="h-11 w-full rounded-lg border border-[#E5E1E7] px-3 text-sm outline-none focus:border-[#C90019]"
            />
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="h-10 rounded-lg border border-gray-200 px-4 text-xs font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={submitting || !amount || Number(amount) < 1}
                onClick={() => void giveFund()}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#C90019] px-5 text-xs font-bold text-white hover:brightness-95 disabled:opacity-60"
              >
                {submitting && <LoaderCircle size={14} className="animate-spin" />}
                Confirm contribution
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
