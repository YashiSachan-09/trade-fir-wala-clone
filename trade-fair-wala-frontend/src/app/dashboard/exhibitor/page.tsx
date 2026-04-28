export const metadata = {
  title: "Exhibitor — Trade Fair Wala",
};

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

export default function ExhibitorDashboardPage() {
  return (
    <div>
      <PageHeader
        title="Exhibitor"
        description="Discover events, apply for stalls, and track bookings — exhibitor workflows will expand here over time."
        actions={
          <>
            <Button href="/dashboard/exhibitor/book" variant="primary">
              Book stalls <span aria-hidden>→</span>
            </Button>
            <Button href="/dashboard/exhibitor/events" variant="outline">
              Discover events
            </Button>
            <Button href="/dashboard/exhibitor/bookings" variant="outline">
              My bookings
            </Button>
          </>
        }
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Company profile</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Keep your details updated for smoother approvals.</p>
          <div className="mt-4">
            <Link href="/dashboard/exhibitor/profile" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
              Edit profile <span aria-hidden>→</span>
            </Link>
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Payments</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Track successful payments, pending items, and refunds.</p>
          <div className="mt-4">
            <Link href="/dashboard/exhibitor/payments" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
              View payments <span aria-hidden>→</span>
            </Link>
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">KYC & support</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Complete compliance once and raise help tickets when needed.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/dashboard/exhibitor/kyc" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
              KYC <span aria-hidden>→</span>
            </Link>
            <Link href="/dashboard/exhibitor/support" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
              Support <span aria-hidden>→</span>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
