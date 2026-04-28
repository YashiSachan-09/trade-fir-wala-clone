"use client";

import { useCallback, useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";

declare global {
  interface Window {
    Razorpay?: new (opts: {
      key: string;
      order_id: string;
      amount: number;
      currency: string;
      name: string;
      handler: (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) => void;
    }) => { open: () => void };
  }
}

export default function MyServiceBookingsPage() {
  const [rows, setRows] = useState<{ id: string; serviceTitle: string; amountMinor: string; status: string }[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const load = useCallback(async () => {
    const j = await apiJson<{ bookings: typeof rows }>("/marketplace/my-bookings");
    setRows(j.bookings);
  }, []);

  useEffect(() => {
    void load().catch((e) => setMsg(e instanceof Error ? e.message : "Load failed"));
  }, [load]);

  async function pay(bookingId: string) {
    setMsg(null);
    try {
      const order = await apiJson<{
        razorpayOrderId: string;
        razorpayKeyId: string;
        amountMinor: string;
        currency: string;
      }>(`/marketplace/service-bookings/${bookingId}/pay-order`, { method: "POST" });

      await new Promise<void>((resolve, reject) => {
        const R = window.Razorpay;
        if (!R) {
          reject(new Error("Razorpay script not loaded"));
          return;
        }
        const rzp = new R({
          key: order.razorpayKeyId,
          order_id: order.razorpayOrderId,
          amount: Number(order.amountMinor),
          currency: order.currency,
          name: "Trade Fair Wala",
          handler: async (response) => {
            try {
              await apiJson(`/marketplace/service-bookings/${bookingId}/verify-pay`, {
                method: "POST",
                body: JSON.stringify({
                  razorpayOrderId: response.razorpay_order_id,
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpaySignature: response.razorpay_signature,
                }),
              });
              await load();
              resolve();
            } catch (err) {
              reject(err);
            }
          },
        });
        rzp.open();
      });
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Payment failed");
    }
  }

  useEffect(() => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.async = true;
    document.body.appendChild(s);
    return () => {
      s.parentNode?.removeChild(s);
    };
  }, []);

  return (
    <div>
      <h1 className="text-xl font-semibold">My service bookings</h1>
      <ul className="mt-4 space-y-3 text-sm">
        {rows.map((b) => (
          <li key={b.id} className="rounded border border-zinc-200 p-3 dark:border-zinc-800">
            <strong>{b.serviceTitle}</strong> — ₹{(Number(b.amountMinor) / 100).toFixed(2)} — {b.status}
            {b.status === "pending_payment" ? (
              <button type="button" className="ml-3 text-emerald-700" onClick={() => void pay(b.id)}>
                Pay
              </button>
            ) : null}
          </li>
        ))}
      </ul>
      {rows.length === 0 ? <p className="mt-4 text-zinc-500">No bookings.</p> : null}
      {msg ? <p className="mt-4 text-sm text-red-600">{msg}</p> : null}
    </div>
  );
}
