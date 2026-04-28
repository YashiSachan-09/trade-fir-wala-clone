"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getApiBase } from "@/lib/api";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";

type Cat = { id: number; name: string; slug: string };
type Svc = {
  id: string;
  title: string;
  priceMinor: string;
  currency: string;
  categoryName: string;
  companyName: string | null;
};

export default function MarketplacePage() {
  const [categories, setCategories] = useState<Cat[]>([]);
  const [services, setServices] = useState<Svc[]>([]);
  const [categoryId, setCategoryId] = useState<string>("");
  const [search, setSearch] = useState("");
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const r = await fetch(`${getApiBase()}/service-categories`);
        const j = (await r.json()) as { categories: Cat[] };
        setCategories(j.categories ?? []);
      } catch {
        setCategories([]);
      }
    })();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      void (async () => {
        setErr(null);
        try {
          const p = new URLSearchParams();
          if (categoryId) p.set("categoryId", categoryId);
          if (search.trim()) p.set("search", search.trim());
          const r = await fetch(`${getApiBase()}/services?${p.toString()}`);
          const j = (await r.json()) as { services: Svc[] };
          setServices(j.services ?? []);
        } catch {
          setErr("Could not load services");
        }
      })();
    }, 300);
    return () => clearTimeout(t);
  }, [categoryId, search]);

  return (
    <div>
      <PageHeader
        title="Service marketplace"
        description="Browse published services from providers. Sign in as exhibitor or visitor to send an enquiry."
        actions={
          <Button href="/dashboard/marketplace/my-bookings" variant="outline">
            My bookings
          </Button>
        }
      />
      <div className="mt-6 flex flex-wrap gap-3">
        <input
          type="search"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-xs rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        />
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="w-full max-w-xs rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={String(c.id)}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      {err ? <p className="mt-4 text-sm text-red-600">{err}</p> : null}
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {services.map((s) => (
          <li key={s.id}>
            <Link
              href={`/dashboard/marketplace/${s.id}`}
              className="group block rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <p className="text-xs uppercase text-zinc-500">{s.categoryName}</p>
              <h2 className="mt-1 font-medium text-zinc-900 dark:text-zinc-50">{s.title}</h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {s.companyName ?? "Independent provider"}
              </p>
              <p className="mt-3 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                ₹{(Number(s.priceMinor) / 100).toFixed(2)} {s.currency}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      {services.length === 0 && !err ? (
        <p className="mt-8 text-sm text-zinc-500">No published services yet.</p>
      ) : null}
    </div>
  );
}
