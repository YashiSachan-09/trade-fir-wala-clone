"use client";

import { useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";

type Featured = {
  id: string;
  entityType: string;
  entityId: string;
  label: string | null;
  startsAt: string | null;
  endsAt: string | null;
  active: boolean;
  createdAt: string;
};

export default function AdminFeaturedPage() {
  const [items, setItems] = useState<Featured[]>([]);
  const [form, setForm] = useState({
    entityType: "service",
    entityId: "",
    label: "",
    startsAt: "",
    endsAt: "",
    active: true,
  });
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  async function load() {
    setErr(null);
    const j = await apiJson<{ featured: Featured[] }>("/admin/featured");
    setItems(j.featured ?? []);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setOk(null);
    try {
      await apiJson("/admin/featured", {
        method: "PUT",
        body: JSON.stringify({
          entityType: form.entityType,
          entityId: form.entityId,
          label: form.label || null,
          startsAt: form.startsAt || null,
          endsAt: form.endsAt || null,
          active: form.active,
        }),
      });
      setOk("Saved.");
      setForm({ entityType: "service", entityId: "", label: "", startsAt: "", endsAt: "", active: true });
      await load();
    } catch (e2) {
      setErr(e2 instanceof Error ? e2.message : "Failed");
    }
  }

  useEffect(() => {
    load().catch((e) => setErr(e instanceof Error ? e.message : "Failed"));
  }, []);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Featured listings</h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Pin promoted items (services/events) for visibility.</p>
        </div>
      </div>

      <form onSubmit={(e) => void save(e)} className="mt-6 grid max-w-2xl gap-3 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-zinc-700 dark:text-zinc-300">Entity type</span>
            <input
              value={form.entityType}
              onChange={(e) => setForm((f) => ({ ...f, entityType: e.target.value }))}
              placeholder="service / event"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-zinc-700 dark:text-zinc-300">Entity ID</span>
            <input
              value={form.entityId}
              onChange={(e) => setForm((f) => ({ ...f, entityId: e.target.value }))}
              placeholder="numeric/string id"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
            />
          </label>
        </div>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-zinc-700 dark:text-zinc-300">Label (optional)</span>
          <input
            value={form.label}
            onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
            placeholder="e.g. Featured this week"
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-zinc-700 dark:text-zinc-300">Starts at (ISO, optional)</span>
            <input
              value={form.startsAt}
              onChange={(e) => setForm((f) => ({ ...f, startsAt: e.target.value }))}
              placeholder="2026-04-16T10:00:00Z"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-zinc-700 dark:text-zinc-300">Ends at (ISO, optional)</span>
            <input
              value={form.endsAt}
              onChange={(e) => setForm((f) => ({ ...f, endsAt: e.target.value }))}
              placeholder="2026-05-16T10:00:00Z"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
            />
          </label>
        </div>
        <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
          <input
            type="checkbox"
            checked={form.active}
            onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))}
          />
          Active
        </label>
        <div className="flex items-center gap-3">
          <button type="submit" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">
            Save
          </button>
          {ok ? <span className="text-sm text-emerald-700 dark:text-emerald-400">{ok}</span> : null}
        </div>
        {err ? <p className="text-sm text-red-600 dark:text-red-400">{err}</p> : null}
      </form>

      <div className="mt-6 overflow-auto rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40">
        <table className="min-w-[900px] w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs uppercase text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Entity</th>
              <th className="px-4 py-3">Label</th>
              <th className="px-4 py-3">Window</th>
              <th className="px-4 py-3">Active</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {items.map((x) => (
              <tr key={x.id} className="hover:bg-zinc-50/60 dark:hover:bg-zinc-900">
                <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-50">#{x.id}</td>
                <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                  {x.entityType}:{x.entityId}
                </td>
                <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{x.label ?? "—"}</td>
                <td className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">
                  <div>{x.startsAt ? new Date(x.startsAt).toLocaleString() : "—"}</div>
                  <div>{x.endsAt ? new Date(x.endsAt).toLocaleString() : "—"}</div>
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full border border-zinc-200 px-2 py-1 text-xs text-zinc-700 dark:border-zinc-700 dark:text-zinc-200">
                    {x.active ? "yes" : "no"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {items.length === 0 && !err ? <p className="mt-6 text-sm text-zinc-500">No featured items yet.</p> : null}
    </div>
  );
}

