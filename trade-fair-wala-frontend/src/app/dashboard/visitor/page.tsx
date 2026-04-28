export const metadata = {
  title: "Visitor — Trade Fair Wala",
};

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

export default function VisitorDashboardPage() {
  return (
    <div>
      <PageHeader
        title="Visitor"
        description="Browse upcoming fairs, manage passes, and keep your visit details in one place."
        actions={
          <>
            <Button href="/visitor/events" variant="primary">
              Browse events <span aria-hidden>→</span>
            </Button>
            <Button href="/visitor/tickets" variant="outline">
              My tickets
            </Button>
          </>
        }
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Tickets & passes</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">See your QR passes and keep them handy for entry.</p>
          <div className="mt-4">
            <Link href="/visitor/tickets" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
              Open tickets <span aria-hidden>→</span>
            </Link>
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Receipts</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Download receipts for purchases and reimbursements.</p>
          <div className="mt-4">
            <Link href="/visitor/receipts" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
              View receipts <span aria-hidden>→</span>
            </Link>
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Marketplace bookings</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Track service bookings made via the marketplace.</p>
          <div className="mt-4">
            <Link
              href="/dashboard/marketplace/my-bookings"
              className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
            >
              My bookings <span aria-hidden>→</span>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
