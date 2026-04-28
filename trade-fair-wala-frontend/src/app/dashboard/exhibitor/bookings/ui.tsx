"use client";

import { useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";

type Row = {
  id: string;
  eventTitle: string;
  status: string;
  subtotalMinor: string;
  currency: string;
  createdAt: string;
  refundRequestedAt: string | null;
};

export function ExhibitorBookingsList() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  async function reload() {
    const data = await apiJson<{ bookings: Row[] }>("/exhibitor/bookings");
    setRows(data.bookings);
  }

  useEffect(() => {
    let c = false;
    (async () => {
      try {
        await reload();
      } catch (e) {
        if (!c) setErr(e instanceof Error ? e.message : "Failed");
      }
    })();
    return () => {
      c = true;
    };
  }, []);

  if (err) {
    return <p className="text-red-600">{err}</p>;
  }
  if (!rows) {
    return <p className="text-zinc-500">Loading…</p>;
  }
  if (!rows.length) {
    return <p className="text-zinc-600">No bookings yet.</p>;
  }

  return (
    <ul className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
      {rows.map((r) => (
        <li key={r.id} className="px-4 py-3">
          <p className="font-medium text-zinc-900 dark:text-zinc-50">{r.eventTitle}</p>
          <p className="text-xs text-zinc-500">
            {r.status} · ₹{(Number(r.subtotalMinor) / 100).toFixed(2)} {r.currency} ·{" "}
            {new Date(r.createdAt).toLocaleString()}
          </p>
          {r.refundRequestedAt && (
            <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">
              Refund requested {new Date(r.refundRequestedAt).toLocaleString()}
            </p>
          )}
          {r.status === "confirmed" && !r.refundRequestedAt && (
            <button
              type="button"
              disabled={busy === r.id}
              className="mt-2 text-sm text-red-700 underline hover:no-underline disabled:opacity-50 dark:text-red-400"
              onClick={async () => {
                setBusy(r.id);
                setErr(null);
                try {
                  await apiJson(`/exhibitor/bookings/${r.id}/refund-request`, { method: "POST" });
                  await reload();
                } catch (e) {
                  setErr(e instanceof Error ? e.message : "Request failed");
                } finally {
                  setBusy(null);
                }
              }}
            >
              Request refund / cancellation (manual review)
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
