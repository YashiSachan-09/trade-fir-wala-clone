"use client";

import { useCallback, useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";

export default function AdminMonetizationPage() {
  const [mode, setMode] = useState<"commission" | "subscription">("commission");
  const [rules, setRules] = useState<{ id: number; scopeType: string; commissionBps: number; active: boolean }[]>([]);
  const [plans, setPlans] = useState<{ id: number; name: string; priceMinor: string; durationDays: number; active: boolean }[]>([]);
  const [refunds, setRefunds] = useState<{ id: string; paymentId: string; amountMinor: string; razorpayPaymentId: string | null }[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const load = useCallback(async () => {
    const [rm, r, p, rf] = await Promise.all([
      apiJson<{ revenueModel: { mode: string } }>("/admin/monetization/revenue-model"),
      apiJson<{ rules: typeof rules }>("/admin/monetization/commission-rules"),
      apiJson<{ plans: typeof plans }>("/admin/monetization/subscription-plans"),
      apiJson<{ refunds: typeof refunds }>("/admin/refunds/pending"),
    ]);
    if (rm.revenueModel?.mode === "subscription") setMode("subscription");
    else setMode("commission");
    setRules(r.rules);
    setPlans(p.plans);
    setRefunds(rf.refunds);
  }, []);

  useEffect(() => {
    void load().catch((e) => setMsg(e instanceof Error ? e.message : "Load failed"));
  }, [load]);

  async function saveMode() {
    setMsg(null);
    try {
      await apiJson("/admin/monetization/revenue-model", {
        method: "PUT",
        body: JSON.stringify({ mode }),
      });
      setMsg("Saved revenue model.");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Failed");
    }
  }

  async function approveRefund(id: string) {
    setMsg(null);
    try {
      await apiJson(`/admin/refunds/${id}/approve`, { method: "POST", body: JSON.stringify({}) });
      await load();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Failed");
    }
  }

  return (
    <div>
      <h1 className="text-xl font-semibold">Monetization</h1>

      <section className="mt-8">
        <h2 className="font-medium">Revenue model</h2>
        <p className="mt-1 text-sm text-zinc-600">
          In subscription mode, users with an active platform subscription pay 0% commission on service bookings (see commission rules otherwise).
        </p>
        <select value={mode} onChange={(e) => setMode(e.target.value as "commission" | "subscription")} className="mt-2 rounded border px-2 py-1">
          <option value="commission">Commission</option>
          <option value="subscription">Subscription (waives commission when subscribed)</option>
        </select>
        <button type="button" className="ml-2 rounded bg-emerald-600 px-3 py-1 text-sm text-white" onClick={() => void saveMode()}>
          Save
        </button>
      </section>

      <section className="mt-10">
        <h2 className="font-medium">Commission rules (basis points, 500 = 5%)</h2>
        <ul className="mt-2 text-sm">
          {rules.map((x) => (
            <li key={x.id}>
              #{x.id} {x.scopeType} — {x.commissionBps} bps — {x.active ? "on" : "off"}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-medium">Subscription plans</h2>
        <ul className="mt-2 text-sm">
          {plans.map((p) => (
            <li key={p.id}>
              {p.name} — ₹{(Number(p.priceMinor) / 100).toFixed(2)} / {p.durationDays}d — {p.active ? "active" : "inactive"}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-medium">Pending refunds</h2>
        <ul className="mt-2 space-y-2 text-sm">
          {refunds.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center gap-2">
              Refund #{r.id} payment {r.paymentId} — ₹{(Number(r.amountMinor) / 100).toFixed(2)}
              <button type="button" className="text-emerald-700" onClick={() => void approveRefund(r.id)}>
                Approve (Razorpay)
              </button>
            </li>
          ))}
        </ul>
        {refunds.length === 0 ? <p className="text-zinc-500">None</p> : null}
      </section>

      {msg ? <p className="mt-6 text-sm">{msg}</p> : null}
    </div>
  );
}
