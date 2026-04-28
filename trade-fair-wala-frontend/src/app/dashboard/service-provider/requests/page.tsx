"use client";

import { useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";

type Req = {
  id: string;
  serviceTitle: string;
  fromName: string;
  fromEmail: string;
  message: string;
  status: string;
  providerResponse: string | null;
};

export default function ServiceProviderRequestsPage() {
  const [rows, setRows] = useState<Req[]>([]);
  const [reply, setReply] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<string | null>(null);

  async function load() {
    const j = await apiJson<{ requests: Req[] }>("/provider/service-requests");
    setRows(j.requests);
  }

  useEffect(() => {
    void load().catch((e) => setStatus(e instanceof Error ? e.message : "Load failed"));
  }, []);

  async function patch(id: string, nextStatus: "in_progress" | "closed") {
    setStatus(null);
    try {
      await apiJson(`/provider/service-requests/${id}`, {
        method: "PATCH",
        body: JSON.stringify({
          status: nextStatus,
          providerResponse: reply[id] ?? null,
        }),
      });
      await load();
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Failed");
    }
  }

  return (
    <div>
      <h1 className="text-xl font-semibold">Enquiries</h1>
      <ul className="mt-4 space-y-4">
        {rows.map((r) => (
          <li key={r.id} className="rounded border border-zinc-200 p-4 text-sm dark:border-zinc-800">
            <p className="font-medium">{r.serviceTitle}</p>
            <p className="text-zinc-500">
              {r.fromName} &lt;{r.fromEmail}&gt;
            </p>
            <p className="mt-2">{r.message}</p>
            <p className="mt-1 text-xs uppercase text-zinc-500">{r.status}</p>
            <textarea
              placeholder="Your reply…"
              value={reply[r.id] ?? ""}
              onChange={(e) => setReply((x) => ({ ...x, [r.id]: e.target.value }))}
              className="mt-2 w-full rounded border border-zinc-300 px-2 py-1 dark:border-zinc-700"
              rows={2}
            />
            <div className="mt-2 flex gap-2">
              <button type="button" className="text-sm text-emerald-700" onClick={() => void patch(r.id, "in_progress")}>
                Mark in progress
              </button>
              <button type="button" className="text-sm text-emerald-700" onClick={() => void patch(r.id, "closed")}>
                Close
              </button>
            </div>
          </li>
        ))}
      </ul>
      {rows.length === 0 ? <p className="mt-4 text-sm text-zinc-500">No enquiries yet.</p> : null}
      {status ? <p className="mt-4 text-sm text-red-600">{status}</p> : null}
    </div>
  );
}
