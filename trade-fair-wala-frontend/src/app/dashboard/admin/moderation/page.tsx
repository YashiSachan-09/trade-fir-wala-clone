"use client";

import { useEffect, useMemo, useState } from "react";
import { apiJson } from "@/lib/authFetch";

type Flag = {
  id: string;
  entityType: string;
  entityId: string;
  status: string;
  createdAt: string;
};

export default function AdminModerationPage() {
  const [status, setStatus] = useState("");
  const [flags, setFlags] = useState<Flag[]>([]);
  const [err, setErr] = useState<string | null>(null);

  const qs = useMemo(() => {
    const p = new URLSearchParams();
    if (status.trim()) p.set("status", status.trim());
    const s = p.toString();
    return s ? `?${s}` : "";
  }, [status]);

  async function load() {
    setErr(null);
    const j = await apiJson<{ flags: Flag[] }>(`/admin/moderation/flags${qs}`);
    setFlags(j.flags ?? []);
  }

  async function patch(id: string, next: "approved" | "rejected") {
    setErr(null);
    await apiJson(`/admin/moderation/flags/${id}`, { method: "PATCH", body: JSON.stringify({ status: next }) });
    await load();
  }

  useEffect(() => {
    load().catch((e) => setErr(e instanceof Error ? e.message : "Failed"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qs]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Moderation</h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Approve or reject flagged content.</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <input
          placeholder="Filter by status: open / approved / rejected"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-80 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        />
      </div>

      {err ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          {err}
        </p>
      ) : null}

      <ul className="mt-6 grid max-w-4xl gap-3">
        {flags.map((f) => (
          <li key={f.id} className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                  Flag #{f.id}{" "}
                  <span className="ml-2 rounded-full border border-zinc-200 px-2 py-0.5 text-xs text-zinc-700 dark:border-zinc-700 dark:text-zinc-200">
                    {f.status}
                  </span>
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  {f.entityType}:{f.entityId} · {new Date(f.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  onClick={() => void patch(f.id, "approved")}
                >
                  Approve
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-900 hover:border-red-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
                  onClick={() => void patch(f.id, "rejected")}
                >
                  Reject
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {flags.length === 0 && !err ? <p className="mt-6 text-sm text-zinc-500">No flags.</p> : null}
    </div>
  );
}

