export const metadata = {
  title: "Organizer — Trade Fair Wala",
};

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

export default function OrganizerDashboardPage() {
  return (
    <div>
      <PageHeader
        title="Organizer"
        description="Configure events, stall types, bookings, and on-site entry — organizer controls will grow in this workspace."
        actions={
          <>
            <Button href="/dashboard/organizer/events" variant="primary">
              Manage events <span aria-hidden>→</span>
            </Button>
            <Button href="/dashboard/organizer/kyc" variant="outline">
              KYC
            </Button>
            <Button href="/dashboard/organizer/support" variant="outline">
              Support
            </Button>
          </>
        }
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Create and manage</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Launch new fairs, define stall types, publish inventory, and keep bookings organized.
          </p>
          <div className="mt-4">
            <Link href="/dashboard/organizer/events" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
              Go to events <span aria-hidden>→</span>
            </Link>
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">On-site entry</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Scan tickets and track entry logs per event to keep operations smooth at the gate.
          </p>
          <div className="mt-4">
            <Link href="/dashboard/organizer/events" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
              Open event tools <span aria-hidden>→</span>
            </Link>
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Compliance</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Submit KYC once and reuse it across events; get faster access to payments and approvals.
          </p>
          <div className="mt-4">
            <Link href="/dashboard/organizer/kyc" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
              View KYC <span aria-hidden>→</span>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
