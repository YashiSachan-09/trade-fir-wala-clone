"use client";

import { useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";

type Row = {
  id: string;
  amountMinor: string;
  currency: string;
  status: string;
  createdAt: string;
  invoiceNumber: string | null;
  ticketOrderId: string | null;
  bookingId: string | null;
};

export function VisitorReceipts() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let c = false;
    (async () => {
      try {
        const data = await apiJson<{ receipts: Row[] }>("/visitor/receipts");
        if (!c) setRows(data.receipts);
      } catch (e) {
        if (!c) setErr(e instanceof Error ? e.message : "Failed");
      }
    })();
    return () => {
      c = true;
    };
  }, []);

  if (err) return <p className="text-red-600">{err}</p>;
  if (!rows) return <p className="text-zinc-500">Loading…</p>;
  if (!rows.length) return <p className="text-zinc-600">No payments yet.</p>;

  return (
    <ul className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
      {rows.map((r) => (
        <li key={r.id} className="px-4 py-3 text-sm">
          <p className="font-medium text-zinc-900 dark:text-zinc-50">
            {r.invoiceNumber ?? `Payment #${r.id}`}
          </p>
          <p className="text-zinc-500">
            ₹{(Number(r.amountMinor) / 100).toFixed(2)} {r.currency} · {r.status} ·{" "}
            {new Date(r.createdAt).toLocaleString()}
          </p>
          {r.ticketOrderId && <p className="text-xs text-zinc-500">Ticket order #{r.ticketOrderId}</p>}
        </li>
      ))}
    </ul>
  );
}
