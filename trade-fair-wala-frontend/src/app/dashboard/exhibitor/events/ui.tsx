"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getApiBase } from "@/lib/api";

type Ev = {
  id: string;
  title: string;
  venueName: string;
  startsAt: string;
};

export function ExhibitorEventDiscovery() {
  const [items, setItems] = useState<Ev[] | null>(null);

  useEffect(() => {
    let c = false;
    void (async () => {
      try {
        const res = await fetch(`${getApiBase()}/events`);
        const data = (await res.json()) as { events?: Ev[] };
        if (!c) setItems(data.events ?? []);
      } catch {
        if (!c) setItems([]);
      }
    })();
    return () => {
      c = true;
    };
  }, []);

  if (!items) return <p className="text-zinc-500">Loading…</p>;
  if (!items.length) return <p className="text-zinc-600">No published events.</p>;

  return (
    <ul className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
      {items.map((e) => (
        <li key={e.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
          <div>
            <p className="font-medium text-zinc-900 dark:text-zinc-50">{e.title}</p>
            <p className="text-xs text-zinc-500">
              {e.venueName} · {new Date(e.startsAt).toLocaleString()}
            </p>
          </div>
          <Link
            href={`/dashboard/exhibitor/book?event=${e.id}`}
            className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Book stalls
          </Link>
        </li>
      ))}
    </ul>
  );
}
