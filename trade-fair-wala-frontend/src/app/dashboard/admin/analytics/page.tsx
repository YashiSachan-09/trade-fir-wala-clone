"use client";

import { useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";
import { formatInrFromMinor, formatInt } from "@/lib/format";

type Summary = {
  gmvMinor: string;
  platformFeeMinor: string;
  refundsMinor: string;
  netMinor: string;
  counts?: {
    paymentsCaptured?: number;
    refundsProcessed?: number;
    totalUsers?: number;
    newUsers30d?: number;
    stallBookings?: { confirmed?: number; pending?: number };
    ticketOrders?: { paid?: number; pending?: number };
    serviceBookings?: { confirmed?: number; pendingPayment?: number };
  };
};

export default function AdminAnalyticsPage() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [growth, setGrowth] = useState<{ day: string; count: number }[]>([]);
  const [err, setErr] = useState<string | null>(null);

  async function load() {
    setErr(null);
    const [s, g] = await Promise.all([
      apiJson<{ summary: Summary }>("/admin/analytics/summary"),
      apiJson<{ series: { day: string; count: number }[] }>("/admin/analytics/users-growth?days=30"),
    ]);
    setSummary(s.summary);
    setGrowth(g.series);
  }

  useEffect(() => {
    load().catch((e) => setErr(e instanceof Error ? e.message : "Failed"));
  }, []);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Analytics</h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">High-level metrics for payments, refunds, and activity.</p>
        </div>
      </div>
      {err ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          {err}
        </p>
      ) : null}
      {!summary ? (
        <p className="mt-6 text-sm text-zinc-500">Loading…</p>
      ) : (
        <div className="mt-6 grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-xs uppercase text-zinc-500">GMV</p>
              <p className="mt-1 text-xl font-semibold text-zinc-900 dark:text-zinc-50">{formatInrFromMinor(summary.gmvMinor)}</p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-xs uppercase text-zinc-500">Platform fee</p>
              <p className="mt-1 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                {formatInrFromMinor(summary.platformFeeMinor)}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-xs uppercase text-zinc-500">Refunds</p>
              <p className="mt-1 text-xl font-semibold text-zinc-900 dark:text-zinc-50">{formatInrFromMinor(summary.refundsMinor)}</p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-xs uppercase text-zinc-500">Net</p>
              <p className="mt-1 text-xl font-semibold text-zinc-900 dark:text-zinc-50">{formatInrFromMinor(summary.netMinor)}</p>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <h2 className="font-medium text-zinc-900 dark:text-zinc-50">Counts</h2>
              <dl className="mt-3 grid gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                <div className="flex items-center justify-between gap-4">
                  <dt>Payments captured</dt>
                  <dd className="font-medium text-zinc-900 dark:text-zinc-50">
                    {formatInt(Number(summary.counts?.paymentsCaptured ?? 0))}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt>Refunds processed</dt>
                  <dd className="font-medium text-zinc-900 dark:text-zinc-50">
                    {formatInt(Number(summary.counts?.refundsProcessed ?? 0))}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt>Total users</dt>
                  <dd className="font-medium text-zinc-900 dark:text-zinc-50">{formatInt(Number(summary.counts?.totalUsers ?? 0))}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt>New users (30d)</dt>
                  <dd className="font-medium text-zinc-900 dark:text-zinc-50">{formatInt(Number(summary.counts?.newUsers30d ?? 0))}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <h2 className="font-medium text-zinc-900 dark:text-zinc-50">Bookings</h2>
              <dl className="mt-3 grid gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                <div className="flex items-center justify-between gap-4">
                  <dt>Stall bookings (confirmed / pending)</dt>
                  <dd className="font-medium text-zinc-900 dark:text-zinc-50">
                    {formatInt(Number(summary.counts?.stallBookings?.confirmed ?? 0))} /{" "}
                    {formatInt(Number(summary.counts?.stallBookings?.pending ?? 0))}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt>Ticket orders (paid / pending)</dt>
                  <dd className="font-medium text-zinc-900 dark:text-zinc-50">
                    {formatInt(Number(summary.counts?.ticketOrders?.paid ?? 0))} /{" "}
                    {formatInt(Number(summary.counts?.ticketOrders?.pending ?? 0))}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt>Service bookings (confirmed / pending payment)</dt>
                  <dd className="font-medium text-zinc-900 dark:text-zinc-50">
                    {formatInt(Number(summary.counts?.serviceBookings?.confirmed ?? 0))} /{" "}
                    {formatInt(Number(summary.counts?.serviceBookings?.pendingPayment ?? 0))}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <h2 className="font-medium text-zinc-900 dark:text-zinc-50">User growth (30d)</h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Daily signups.</p>
              <pre className="mt-3 max-h-72 overflow-auto rounded-lg bg-zinc-950 p-3 text-xs text-zinc-100">
                {JSON.stringify(growth, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

