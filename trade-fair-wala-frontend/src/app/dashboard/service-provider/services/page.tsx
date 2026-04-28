"use client";

import { useCallback, useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";

type Cat = { id: number; name: string };

export default function ServiceProviderServicesPage() {
  const [categories, setCategories] = useState<Cat[]>([]);
  const [rows, setRows] = useState<
    { id: string; title: string; priceMinor: string; status: string; categoryName: string }[]
  >([]);
  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [priceInr, setPriceInr] = useState("1000");
  const [status, setStatus] = useState<string | null>(null);

  const load = useCallback(async () => {
    const [c, s] = await Promise.all([
      apiJson<{ categories: Cat[] }>("/service-categories"),
      apiJson<{ services: typeof rows }>("/provider/services"),
    ]);
    setCategories(c.categories);
    setRows(s.services);
  }, []);

  useEffect(() => {
    void load().catch((e) => setStatus(e instanceof Error ? e.message : "Load failed"));
  }, [load]);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const minor = Math.round(Number(priceInr) * 100);
    if (!Number.isFinite(minor) || minor < 0) {
      setStatus("Invalid price");
      return;
    }
    try {
      await apiJson("/provider/services", {
        method: "POST",
        body: JSON.stringify({
          categoryId: Number(categoryId),
          title,
          description: null,
          priceMinor: minor,
          status: "published",
        }),
      });
      setTitle("");
      await load();
      setStatus("Created.");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Failed");
    }
  }

  return (
    <div>
      <h1 className="text-xl font-semibold">Your services</h1>
      <ul className="mt-4 space-y-2">
        {rows.map((r) => (
          <li key={r.id} className="rounded border border-zinc-200 p-3 text-sm dark:border-zinc-800">
            <strong>{r.title}</strong> — {r.categoryName} — ₹{(Number(r.priceMinor) / 100).toFixed(2)} —{" "}
            <span className="text-zinc-500">{r.status}</span>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 font-medium">Add service</h2>
      <form onSubmit={(e) => void create(e)} className="mt-4 max-w-md space-y-2">
        <select
          required
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="w-full rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
        >
          <option value="">Category</option>
          {categories.map((c) => (
            <option key={c.id} value={String(c.id)}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          required
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
        />
        <input
          type="number"
          min={0}
          step="0.01"
          placeholder="Price (INR)"
          value={priceInr}
          onChange={(e) => setPriceInr(e.target.value)}
          className="w-full rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
        />
        <button type="submit" className="rounded bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
          Publish
        </button>
      </form>
      {status ? <p className="mt-4 text-sm">{status}</p> : null}
    </div>
  );
}
