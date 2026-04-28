"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { getApiBase } from "@/lib/api";
import { apiJson } from "@/lib/authFetch";

type PubEv = { id: string; title: string; venueName: string; startsAt: string };
type Stall = { id: string; label: string; status: string; stallTypeId: string };

export function ExhibitorBookFlow() {
  const searchParams = useSearchParams();
  const [events, setEvents] = useState<PubEv[] | null>(null);
  const [eventId, setEventId] = useState("");
  const [stalls, setStalls] = useState<Stall[] | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [msg, setMsg] = useState<string | null>(null);
  const [rzpReady, setRzpReady] = useState(false);

  useEffect(() => {
    let c = false;
    (async () => {
      try {
        const res = await fetch(`${getApiBase()}/events`);
        const data = (await res.json()) as { events?: PubEv[] };
        if (!c) setEvents(data.events ?? []);
      } catch {
        if (!c) setEvents([]);
      }
    })();
    return () => {
      c = true;
    };
  }, []);

  useEffect(() => {
    const e = searchParams.get("event");
    if (e) setEventId(e);
  }, [searchParams]);

  useEffect(() => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.async = true;
    s.onload = () => setRzpReady(true);
    document.body.appendChild(s);
    return () => {
      s.parentNode?.removeChild(s);
    };
  }, []);

  const loadCatalog = useCallback(async () => {
    if (!eventId) return;
    setMsg(null);
    try {
      const data = await apiJson<{ stalls: Stall[] }>(`/exhibitor/events/${eventId}/catalog`);
      setStalls(data.stalls.filter((x) => x.status === "available"));
      setSelected(new Set());
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Failed to load catalog");
      setStalls(null);
    }
  }, [eventId]);

  function toggle(id: string) {
    setSelected((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }

  async function book() {
    setMsg(null);
    if (!eventId || selected.size === 0) {
      setMsg("Select an event and at least one stall.");
      return;
    }
    try {
      const data = await apiJson<{
        bookingId: string;
        subtotalMinor: string;
        razorpayOrderId: string | null;
        razorpayKeyId: string;
      }>(`/exhibitor/events/${eventId}/bookings`, {
        method: "POST",
        body: JSON.stringify({ stallIds: Array.from(selected) }),
      });

      if (!data.razorpayOrderId) {
        setMsg(`Booking ${data.bookingId} confirmed (₹0).`);
        return;
      }

      if (!rzpReady || typeof window === "undefined") {
        setMsg("Razorpay script loading — try again in a second.");
        return;
      }

      const w = window as unknown as {
        Razorpay: new (opts: Record<string, unknown>) => { open: () => void };
      };
      if (!w.Razorpay) {
        setMsg("Razorpay not available");
        return;
      }

      const rzp = new w.Razorpay({
        key: data.razorpayKeyId,
        amount: Number(data.subtotalMinor),
        currency: "INR",
        name: "Trade Fair Wala",
        order_id: data.razorpayOrderId,
        handler(response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) {
          void (async () => {
            try {
              await apiJson(`/exhibitor/bookings/${data.bookingId}/pay/verify`, {
                method: "POST",
                body: JSON.stringify({
                  razorpayOrderId: response.razorpay_order_id,
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpaySignature: response.razorpay_signature,
                }),
              });
              setMsg("Payment verified. Booking confirmed.");
              await loadCatalog();
            } catch (ex) {
              setMsg(ex instanceof Error ? ex.message : "Verify failed");
            }
          })();
        },
        theme: { color: "#059669" },
      });
      rzp.open();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Booking failed");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Published event</label>
        <div className="mt-2 flex flex-wrap gap-2">
          <select
            className="min-w-[200px] rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            value={eventId}
            onChange={(e) => {
              setEventId(e.target.value);
              setStalls(null);
              setSelected(new Set());
            }}
          >
            <option value="">— Select —</option>
            {(events ?? []).map((e) => (
              <option key={e.id} value={e.id}>
                {e.title}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => void loadCatalog()}
            className="rounded-lg bg-zinc-800 px-4 py-2 text-sm text-white dark:bg-zinc-200 dark:text-zinc-900"
          >
            Load stalls
          </button>
        </div>
      </div>

      {stalls && (
        <div>
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">Available stalls</h2>
          <ul className="mt-3 space-y-2">
            {stalls.map((s) => (
              <li key={s.id}>
                <label className="flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={selected.has(s.id)}
                    onChange={() => toggle(s.id)}
                  />
                  <span>
                    {s.label} <span className="text-zinc-500">({s.status})</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
          {stalls.length === 0 && <p className="text-sm text-zinc-500">No available stalls.</p>}
          <button
            type="button"
            onClick={() => void book()}
            className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Book selected
          </button>
        </div>
      )}

      {msg && (
        <p className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200">
          {msg}
        </p>
      )}
    </div>
  );
}
