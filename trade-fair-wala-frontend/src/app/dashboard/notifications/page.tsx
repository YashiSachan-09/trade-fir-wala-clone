"use client";

import { useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";

type Notif = {
  id: string;
  channel: string;
  status: string;
  createdAt: string;
  template: { code: string; title: string; body: string } | null;
  payload: unknown;
};

export default function NotificationsInboxPage() {
  const [items, setItems] = useState<Notif[]>([]);
  const [err, setErr] = useState<string | null>(null);

  async function load() {
    setErr(null);
    const j = await apiJson<{ notifications: Notif[] }>("/notifications/me");
    setItems(j.notifications ?? []);
  }

  useEffect(() => {
    load().catch((e) => setErr(e instanceof Error ? e.message : "Failed"));
  }, []);

  return (
    <div>
      <PageHeader title="Notifications" description="Your in-app updates and announcements." />

      {err ? (
        <p className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          {err}
        </p>
      ) : null}

      <ul className="mt-8 grid gap-4">
        {items.map((n) => (
          <li key={n.id}>
            <Card className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {n.template?.title ?? "Notification"}
                  </div>
                  <div className="mt-1 text-xs text-zinc-500">
                    #{n.id} · {new Date(n.createdAt).toLocaleString()} · {n.channel}
                  </div>
                </div>
                <span className="rounded-full border border-zinc-200 px-2 py-1 text-xs text-zinc-700 dark:border-zinc-700 dark:text-zinc-200">
                  {n.status}
                </span>
              </div>
              {n.template?.body ? (
                <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{n.template.body}</p>
              ) : null}
            </Card>
          </li>
        ))}
        {items.length === 0 && !err ? <li className="text-sm text-zinc-500">No notifications yet.</li> : null}
      </ul>
    </div>
  );
}

