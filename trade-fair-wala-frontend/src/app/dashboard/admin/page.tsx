import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata = {
  title: "Admin Dashboard",
};

type Card = {
  href: string;
  title: string;
  desc: string;
};

export default function AdminDashboardPage() {
  const cards: Card[] = [
    { href: "/dashboard/admin/analytics", title: "Analytics", desc: "GMV, refunds, growth and activity snapshots." },
    { href: "/dashboard/admin/transactions", title: "Transactions", desc: "Ledger view and CSV export." },
    { href: "/dashboard/admin/monetization", title: "Monetization", desc: "Commission/subscription and refund approvals." },
    { href: "/dashboard/admin/users", title: "Users", desc: "Search users, status changes, and role assignment." },
    { href: "/dashboard/admin/roles", title: "Role permissions", desc: "Configure which permissions each role gets." },
    { href: "/dashboard/admin/kyc", title: "KYC Review", desc: "Approve/reject documents with remarks." },
    { href: "/dashboard/admin/support", title: "Support", desc: "Assign tickets, track status and priority." },
    { href: "/dashboard/admin/notifications", title: "Notifications", desc: "Templates, broadcast, and delivery history." },
    { href: "/dashboard/admin/disputes", title: "Disputes", desc: "Track disputed payments and outcomes." },
    { href: "/dashboard/admin/moderation", title: "Moderation", desc: "Approve/reject flagged content." },
    { href: "/dashboard/admin/featured", title: "Featured listings", desc: "Manage promoted items and visibility windows." },
    { href: "/dashboard/admin/settings", title: "Settings", desc: "Platform fees, GST/taxes, branding, contact info." },
    { href: "/dashboard/admin/sub-admins", title: "Sub-admin scopes", desc: "Restrict modules for sub-admin accounts." },
  ];

  return (
    <div>
      <PageHeader
        title="Admin"
        description="Manage the platform end-to-end — users, compliance, payments, moderation, and settings."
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

