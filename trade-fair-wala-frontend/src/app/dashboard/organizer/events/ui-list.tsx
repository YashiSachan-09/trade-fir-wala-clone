"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";

type Ev = {
  id: string;
  title: string;
  status: string;
  startsAt: string;
  venueName: string;
};

export function OrganizerEventsList() {
  const [items, setItems] = useState<Ev[] | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await apiJson<{ events: Ev[] }>("/organizer/events");
        if (!cancelled) setItems(data.events);
      } catch (e) {
        if (!cancelled) setErr(e instanceof Error ? e.message : "Failed to load");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (err) {
    return (
      <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
        {err} — ensure your user has the ORGANIZER role and you are signed in.
      </p>
    );
  }
  if (!items) {
    return <p className="text-sm text-zinc-500">Loading…</p>;
  }
  if (!items.length) {
    return <p className="text-sm text-zinc-600 dark:text-zinc-400">No events yet. Create one to get started.</p>;
  }

  return (
    <ul className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
      {items.map((e) => (
        <li key={e.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
          <div>
            <p className="font-medium text-zinc-900 dark:text-zinc-50">{e.title}</p>
            <p className="text-xs text-zinc-500">
              {e.status} · {new Date(e.startsAt).toLocaleString()} · {e.venueName}
            </p>
          </div>
          <Link
            href={`/dashboard/organizer/events/${e.id}`}
            className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Manage
          </Link>
        </li>
      ))}
    </ul>
  );
}
