"use client";

import { useCallback, useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";

export default function ServiceProviderBookingsPage() {
  const [rows, setRows] = useState<
    {
      id: string;
      serviceTitle: string;
      customerName: string;
      amountMinor: string;
      status: string;
      customerUserId: string;
    }[]
  >([]);
  const [form, setForm] = useState({ serviceId: "", customerUserId: "", amountInr: "1000", requestId: "" });
  const [status, setStatus] = useState<string | null>(null);

  const load = useCallback(async () => {
    const j = await apiJson<{ bookings: typeof rows }>("/provider/service-bookings");
    setRows(j.bookings);
  }, []);

  useEffect(() => {
    void load().catch((e) => setStatus(e instanceof Error ? e.message : "Load failed"));
  }, [load]);

  async function createBooking(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const minor = Math.round(Number(form.amountInr) * 100);
    try {
      await apiJson("/provider/service-bookings", {
        method: "POST",
        body: JSON.stringify({
          serviceId: form.serviceId,
          customerUserId: form.customerUserId,
          serviceRequestId: form.requestId.trim() || null,
          amountMinor: minor,
        }),
      });
      setForm({ serviceId: "", customerUserId: "", amountInr: "1000", requestId: "" });
      await load();
      setStatus("Booking created (customer can pay from their bookings).");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Failed");
    }
  }

  async function patchBooking(id: string, st: string) {
    try {
      await apiJson(`/provider/service-bookings/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: st }),
      });
      await load();
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Failed");
    }
  }

  return (
    <div>
      <h1 className="text-xl font-semibold">Bookings</h1>
      <ul className="mt-4 space-y-3">
        {rows.map((b) => (
          <li key={b.id} className="rounded border border-zinc-200 p-3 text-sm dark:border-zinc-800">
            <strong>{b.serviceTitle}</strong> — {b.customerName} — ₹{(Number(b.amountMinor) / 100).toFixed(2)} — {b.status}
            <div className="mt-2 flex flex-wrap gap-2">
              <button type="button" className="text-xs text-emerald-700" onClick={() => void patchBooking(b.id, "completed")}>
                Complete
              </button>
              <button type="button" className="text-xs text-zinc-600" onClick={() => void patchBooking(b.id, "cancelled")}>
                Cancel
              </button>
            </div>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 font-medium">Create booking for customer</h2>
      <form onSubmit={(e) => void createBooking(e)} className="mt-2 max-w-md space-y-2 text-sm">
        <input
          placeholder="Service ID"
          value={form.serviceId}
          onChange={(e) => setForm((f) => ({ ...f, serviceId: e.target.value }))}
          className="w-full rounded border px-2 py-1 dark:border-zinc-700"
        />
        <input
          placeholder="Customer user ID"
          value={form.customerUserId}
          onChange={(e) => setForm((f) => ({ ...f, customerUserId: e.target.value }))}
          className="w-full rounded border px-2 py-1 dark:border-zinc-700"
        />
        <input
          placeholder="Optional request ID"
          value={form.requestId}
          onChange={(e) => setForm((f) => ({ ...f, requestId: e.target.value }))}
          className="w-full rounded border px-2 py-1 dark:border-zinc-700"
        />
        <input
          type="number"
          placeholder="Amount INR"
          value={form.amountInr}
          onChange={(e) => setForm((f) => ({ ...f, amountInr: e.target.value }))}
          className="w-full rounded border px-2 py-1 dark:border-zinc-700"
        />
        <button type="submit" className="rounded bg-emerald-600 px-3 py-1 text-white">
          Create
        </button>
      </form>
      {status ? <p className="mt-4 text-sm">{status}</p> : null}
    </div>
  );
}
