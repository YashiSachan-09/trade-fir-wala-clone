"use client";

import { useEffect, useMemo, useState } from "react";
import { getApiBase } from "@/lib/api";
import { apiJson } from "@/lib/authFetch";
import { formatInrFromMinor } from "@/lib/format";

type Row = {
  id: string;
  createdAt: string;
  payerUserId: string;
  amountMinor: string;
  currency: string;
  status: string;
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  bookingId: string | null;
  ticketOrderId: string | null;
  serviceBookingId: string | null;
  invoiceNumber: string | null;
};

export default function AdminTransactionsPage() {
  const [limit, setLimit] = useState("200");
  const [rows, setRows] = useState<Row[]>([]);
  const [err, setErr] = useState<string | null>(null);

  const qs = useMemo(() => {
    const p = new URLSearchParams();
    if (limit.trim()) p.set("limit", limit.trim());
    const s = p.toString();
    return s ? `?${s}` : "";
  }, [limit]);

  async function load() {
    setErr(null);
    const j = await apiJson<{ ledger: Row[] }>(`/admin/transactions/ledger${qs}`);
    setRows(j.ledger ?? []);
  }

  useEffect(() => {
    load().catch((e) => setErr(e instanceof Error ? e.message : "Failed"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qs]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Transactions</h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Latest payment ledger entries with CSV export.</p>
        </div>
        <a
          href={`${getApiBase()}/admin/reports/ledger.csv${qs}`}
          className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-900 shadow-sm hover:border-emerald-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
        >
          Export CSV
        </a>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <label className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
          Limit
          <input
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
            className="w-28 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
          />
        </label>
      </div>

      {err ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          {err}
        </p>
      ) : null}

      <div className="mt-6 overflow-auto rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40">
        <table className="min-w-[1050px] w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs uppercase text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3">Payer</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Refs</th>
              <th className="px-4 py-3">Invoice</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-zinc-50/60 dark:hover:bg-zinc-900">
                <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-50">#{r.id}</td>
                <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{new Date(r.createdAt).toLocaleString()}</td>
                <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{r.payerUserId}</td>
                <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-50">{formatInrFromMinor(r.amountMinor)}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full border border-zinc-200 px-2 py-1 text-xs text-zinc-700 dark:border-zinc-700 dark:text-zinc-200">
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">
                  {r.bookingId ? <div>booking: {r.bookingId}</div> : null}
                  {r.ticketOrderId ? <div>ticket: {r.ticketOrderId}</div> : null}
                  {r.serviceBookingId ? <div>service: {r.serviceBookingId}</div> : null}
                  {r.razorpayPaymentId ? <div>rzpPay: {r.razorpayPaymentId}</div> : null}
                </td>
                <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{r.invoiceNumber ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {rows.length === 0 && !err ? <p className="mt-6 text-sm text-zinc-500">No ledger entries yet.</p> : null}
    </div>
  );
}

