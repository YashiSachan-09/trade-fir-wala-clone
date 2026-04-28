 "use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card as UICard } from "@/components/ui/Card";

type Me = { email: string; roles: string[] };

type Card = { href: string; title: string; desc: string };

export default function DashboardHomePage() {
  const [me, setMe] = useState<Me | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const j = await apiJson<{ email: string; roles: string[] }>("/auth/me");
        setMe({ email: j.email, roles: j.roles ?? [] });
      } catch {
        setMe(null);
      }
    })();
  }, []);

  const cards: Card[] = [
    { href: "/dashboard/organizer", title: "Organizer", desc: "Create events, stalls, entry scans and logs." },
    { href: "/dashboard/exhibitor", title: "Exhibitor", desc: "Browse events, book stalls, payments & refunds." },
    { href: "/dashboard/visitor", title: "Visitor", desc: "Tickets, QR passes, receipts." },
    { href: "/dashboard/marketplace", title: "Marketplace", desc: "Browse services, enquire and pay for bookings." },
    { href: "/dashboard/service-provider", title: "Service provider", desc: "Publish services, manage enquiries & bookings." },
    { href: "/dashboard/admin", title: "Admin", desc: "Analytics, transactions, moderation and settings." },
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Choose a workspace. Access unlocks automatically as you use the app (and as roles are assigned)."
        actions={
          me ? (
            <UICard className="px-4 py-3">
              <div className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Signed in</div>
              <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{me.email}</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {(me.roles ?? []).slice(0, 6).map((r) => (
                  <span
                    key={r}
                    className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
                  >
                    {r}
                  </span>
                ))}
                {(me.roles?.length ?? 0) > 6 ? (
                  <span className="text-xs text-zinc-500">+{(me.roles?.length ?? 0) - 6} more</span>
                ) : null}
              </div>
            </UICard>
          ) : null
        }
      />

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <li key={c.href}>
            <Link
              href={c.href}
              className="group block rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500/30 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-700"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-medium text-zinc-900 transition group-hover:text-emerald-700 dark:text-zinc-50 dark:group-hover:text-emerald-400">
                    {c.title}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{c.desc}</p>
                </div>
                <span className="mt-1 text-zinc-400 transition group-hover:text-emerald-600 dark:text-zinc-500 dark:group-hover:text-emerald-400">
                  →
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
