"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useCallback, useEffect, useState } from "react";
import { getApiBase } from "@/lib/api";
import { apiJson } from "@/lib/authFetch";

type Ev = {
  id: string;
  title: string;
  venueName: string;
  description: string | null;
  startsAt: string;
};

type TicketType = {
  id: string;
  name: string;
  priceMinor: string;
  quota: number;
  soldCount: number;
};

export function VisitorEventDetail({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = use(params);
  const router = useRouter();
  const [payload, setPayload] = useState<{
    event: Ev;
    media: { id: string; url: string; mediaType: string }[];
    announcements: { id: string; title: string; body: string }[];
    ticketTypes: TicketType[];
  } | null>(null);
  const [ticketTypeId, setTicketTypeId] = useState("");
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState<string | null>(null);
  const [rzpReady, setRzpReady] = useState(false);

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

  useEffect(() => {
    let c = false;
    (async () => {
      try {
        const res = await fetch(`${getApiBase()}/events/${eventId}`);
        const data = (await res.json()) as {
          event?: Ev;
          media?: { id: string; url: string; mediaType: string }[];
          announcements?: { id: string; title: string; body: string }[];
          ticketTypes?: TicketType[];
        };
        if (!res.ok) throw new Error("Not found");
        if (!c && data.event) {
          setPayload({
            event: data.event,
            media: data.media ?? [],
            announcements: data.announcements ?? [],
            ticketTypes: data.ticketTypes ?? [],
          });
          const first = data.ticketTypes?.[0]?.id;
          if (first) setTicketTypeId(first);
        }
      } catch {
        if (!c) setPayload(null);
      }
    })();
    return () => {
      c = true;
    };
  }, [eventId]);

  const payWithRazorpay = useCallback(
    async (data: {
      ticketOrderId: string;
      totalMinor: string;
      razorpayOrderId: string;
      razorpayKeyId: string;
    }) => {
      if (!rzpReady || typeof window === "undefined") {
        setMsg("Razorpay script loading — try again.");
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
        amount: Number(data.totalMinor),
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
              await apiJson(`/visitor/ticket-orders/${data.ticketOrderId}/pay/verify`, {
                method: "POST",
                body: JSON.stringify({
                  razorpayOrderId: response.razorpay_order_id,
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpaySignature: response.razorpay_signature,
                }),
              });
              setMsg("Payment successful — your tickets are in My tickets.");
              router.push("/visitor/tickets");
            } catch (ex) {
              setMsg(ex instanceof Error ? ex.message : "Verify failed");
            }
          })();
        },
        theme: { color: "#059669" },
      });
      rzp.open();
    },
    [router, rzpReady]
  );

  if (payload === null && !msg) {
    return <p className="text-zinc-500">Loading…</p>;
  }
  if (!payload) {
    return <p className="text-red-600">Event not found or not published.</p>;
  }

  const ev = payload.event;

  return (
    <div>
      <Link href="/visitor/events" className="text-sm text-emerald-700 hover:underline dark:text-emerald-400">
        ← All events
      </Link>
      <h1 className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{ev.title}</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        {ev.venueName} · {new Date(ev.startsAt).toLocaleString()}
      </p>
      {ev.description && <p className="mt-4 text-zinc-700 dark:text-zinc-300">{ev.description}</p>}

      {payload.media.length > 0 && (
        <div className="mt-6">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">Gallery</h2>
          <ul className="mt-2 flex flex-wrap gap-3">
            {payload.media.map((m) => (
              <li key={m.id} className="max-w-xs text-sm">
                {m.mediaType === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.url} alt="" className="max-h-40 rounded-lg border border-zinc-200 object-cover dark:border-zinc-700" />
                ) : (
                  <a href={m.url} className="text-emerald-700 underline dark:text-emerald-400" target="_blank" rel="noreferrer">
                    {m.url}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {payload.announcements.length > 0 && (
        <div className="mt-6 space-y-3">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">Updates</h2>
          {payload.announcements.map((a) => (
            <div key={a.id} className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-sm dark:border-zinc-700 dark:bg-zinc-900/50">
              {a.title ? <p className="font-medium text-zinc-900 dark:text-zinc-50">{a.title}</p> : null}
              <p className="text-zinc-700 dark:text-zinc-300">{a.body}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">Book tickets</h2>
        <p className="text-xs text-zinc-500">
          Free tickets (₹0) confirm immediately. Paid orders open Razorpay Checkout (configure keys in backend).
        </p>
        <form
          className="mt-4 flex flex-wrap items-end gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            setMsg(null);
            try {
              const data = await apiJson<{
                tickets: { qrPayload: string }[];
                razorpayOrderId: string | null;
                ticketOrderId: string;
                totalMinor: string;
                razorpayKeyId: string;
              }>(`/visitor/events/${eventId}/ticket-orders`, {
                method: "POST",
                body: JSON.stringify({
                  ticketTypeId,
                  quantity: qty,
                }),
              });
              if (data.tickets?.length) {
                setMsg(`Booked! You can see QR codes under My tickets.`);
                router.push("/visitor/tickets");
              } else if (data.razorpayOrderId) {
                await payWithRazorpay({
                  ticketOrderId: data.ticketOrderId,
                  totalMinor: data.totalMinor,
                  razorpayOrderId: data.razorpayOrderId,
                  razorpayKeyId: data.razorpayKeyId,
                });
              }
              router.refresh();
            } catch (ex) {
              setMsg(ex instanceof Error ? ex.message : "Failed");
            }
          }}
        >
          <select
            className="min-w-[200px] rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            value={ticketTypeId}
            onChange={(e) => setTicketTypeId(e.target.value)}
            required
          >
            <option value="">— Ticket type —</option>
            {payload.ticketTypes.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} — ₹{(Number(t.priceMinor) / 100).toFixed(2)} ({t.soldCount}/{t.quota} sold)
              </option>
            ))}
          </select>
          <input
            type="number"
            min={1}
            max={20}
            className="w-20 rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
          />
          <button type="submit" className="rounded bg-emerald-600 px-3 py-1 text-sm text-white">
            Order
          </button>
        </form>
        {msg && <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">{msg}</p>}
      </div>

      <div className="mt-6 flex flex-wrap gap-4">
        <Link href="/visitor/tickets" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
          My tickets
        </Link>
        <Link href="/visitor/receipts" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
          Receipts
        </Link>
      </div>
    </div>
  );
}
