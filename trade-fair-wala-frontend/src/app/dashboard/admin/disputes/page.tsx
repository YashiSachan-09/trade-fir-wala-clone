"use client";

import { useEffect, useMemo, useState } from "react";
import { apiJson } from "@/lib/authFetch";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { formatInrFromMinor } from "@/lib/format";

type Dispute = {
  id: string;
  paymentId: string | null;
  status: "open" | "resolved" | "closed";
  createdAt: string;
  payment: {
    payerUserId: string | null;
    amountMinor: string | null;
    currency: string | null;
    paymentStatus: string | null;
  } | null;
};

export default function AdminDisputesPage() {
  const [status, setStatus] = useState<string>("");
  const [items, setItems] = useState<Dispute[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  const qs = useMemo(() => {
    const p = new URLSearchParams();
    if (status.trim()) p.set("status", status.trim());
    const s = p.toString();
    return s ? `?${s}` : "";
  }, [status]);

  async function load() {
    setErr(null);
    const j = await apiJson<{ disputes: Dispute[] }>(`/admin/disputes${qs}`);
    setItems(j.disputes ?? []);
  }

  async function patch(id: string, next: "resolved" | "closed") {
    setErr(null);
    setOk(null);
    await apiJson(`/admin/disputes/${id}`, { method: "PATCH", body: JSON.stringify({ status: next }) });
    setOk(`Dispute #${id} updated.`);
    await load();
  }

  useEffect(() => {
    load().catch((e) => setErr(e instanceof Error ? e.message : "Failed"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qs]);

  return (
    <div>
      <PageHeader
        title="Disputes"
        description="Track payment disputes and mark them resolved/closed. (Phase 2 stub workflow)"
      />

      <div className="mt-6 flex flex-wrap gap-3">
        <input
          placeholder="Filter: open / resolved / closed"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-80 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        />
      </div>

      {err ? (
        <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          {err}
        </p>
      ) : null}
      {ok ? (
        <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/20 dark:text-emerald-200">
          {ok}
        </p>
      ) : null}

      <ul className="mt-8 grid gap-4">
        {items.map((d) => (
          <li key={d.id}>
            <Card className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Dispute #{d.id}</div>
                  <div className="mt-1 text-xs text-zinc-500">
                    {new Date(d.createdAt).toLocaleString()} · payment: {d.paymentId ?? "—"}
                  </div>
                  {d.payment?.amountMinor ? (
                    <div className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                      Amount: {formatInrFromMinor(d.payment.amountMinor)} {d.payment.currency ?? ""}
                      {d.payment.paymentStatus ? ` · payment status: ${d.payment.paymentStatus}` : ""}
                    </div>
                  ) : null}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-zinc-200 px-2 py-1 text-xs text-zinc-700 dark:border-zinc-700 dark:text-zinc-200">
                    {d.status}
                  </span>
                  {d.status === "open" ? (
                    <>
                      <Button variant="primary" type="button" onClick={() => void patch(d.id, "resolved")}>
                        Mark resolved
                      </Button>
                      <Button variant="outline" type="button" onClick={() => void patch(d.id, "closed")}>
                        Close
                      </Button>
                    </>
                  ) : null}
                </div>
              </div>
            </Card>
          </li>
        ))}
        {items.length === 0 && !err ? <li className="text-sm text-zinc-500">No disputes.</li> : null}
      </ul>
    </div>
  );
}

