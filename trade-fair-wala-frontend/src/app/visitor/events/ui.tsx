"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getApiBase } from "@/lib/api";

type Ev = {
  id: string;
  title: string;
  venueName: string;
  startsAt: string;
  isB2b?: boolean;
  isB2c?: boolean;
};

type Cat = { id: number; name: string; slug: string };

export function PublicEvents() {
  const [items, setItems] = useState<Ev[] | null>(null);
  const [categories, setCategories] = useState<Cat[] | null>(null);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [b2cOnly, setB2cOnly] = useState(false);
  const [b2bOnly, setB2bOnly] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    let c = false;
    (async () => {
      try {
        const r = await fetch(`${getApiBase()}/events/categories`);
        const d = (await r.json()) as { categories?: Cat[] };
        if (!c) setCategories(d.categories ?? []);
      } catch {
        if (!c) setCategories([]);
      }
    })();
    return () => {
      c = true;
    };
  }, []);

  useEffect(() => {
    let c = false;
    void (async () => {
      try {
        setErr(null);
        const q = new URLSearchParams();
        if (debouncedSearch.trim()) q.set("search", debouncedSearch.trim());
        if (categoryId) q.set("categoryId", categoryId);
        if (b2cOnly) q.set("b2c", "1");
        if (b2bOnly) q.set("b2b", "1");
        const qs = q.toString();
        const res = await fetch(`${getApiBase()}/events${qs ? `?${qs}` : ""}`);
        const data = (await res.json()) as { events?: Ev[] };
        if (!res.ok) throw new Error("Failed to load");
        if (!c) setItems(data.events ?? []);
      } catch (e) {
        if (!c) setErr(e instanceof Error ? e.message : "Error");
      }
    })();
    return () => {
      c = true;
    };
  }, [debouncedSearch, categoryId, b2cOnly, b2bOnly]);

  if (err && !items) {
    return <p className="text-red-600">{err}</p>;
  }
  if (!items) {
    return <p className="text-zinc-500">Loading…</p>;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3 rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
        <label className="text-sm">
          <span className="text-zinc-600 dark:text-zinc-400">Search</span>
          <input
            className="mt-1 block min-w-[180px] rounded border border-zinc-300 bg-white px-2 py-1 text-sm dark:border-zinc-600 dark:bg-zinc-950"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Title or description"
          />
        </label>
        <label className="text-sm">
          <span className="text-zinc-600 dark:text-zinc-400">Category</span>
          <select
            className="mt-1 block rounded border border-zinc-300 bg-white px-2 py-1 text-sm dark:border-zinc-600 dark:bg-zinc-950"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="">All</option>
            {(categories ?? []).map((c) => (
              <option key={c.id} value={String(c.id)}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
          <input type="checkbox" checked={b2cOnly} onChange={(e) => setB2cOnly(e.target.checked)} />
          B2C
        </label>
        <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
          <input type="checkbox" checked={b2bOnly} onChange={(e) => setB2bOnly(e.target.checked)} />
          B2B
        </label>
      </div>

      {!items.length ? (
        <p className="text-zinc-600">No published events match your filters.</p>
      ) : (
        <ul className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
          {items.map((e) => (
            <li key={e.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
              <div>
                <p className="font-medium text-zinc-900 dark:text-zinc-50">{e.title}</p>
                <p className="text-xs text-zinc-500">
                  {e.venueName} · {new Date(e.startsAt).toLocaleString()}
                  {e.isB2b || e.isB2c ? (
                    <span className="ml-2">
                      [{e.isB2b ? "B2B" : ""}
                      {e.isB2b && e.isB2c ? " · " : ""}
                      {e.isB2c ? "B2C" : ""}]
                    </span>
                  ) : null}
                </p>
              </div>
              <Link
                href={`/visitor/events/${e.id}`}
                className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
              >
                View
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
