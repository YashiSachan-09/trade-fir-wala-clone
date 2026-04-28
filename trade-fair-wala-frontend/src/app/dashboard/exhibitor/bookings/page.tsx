import Link from "next/link";
import { ExhibitorBookingsList } from "./ui";

export const metadata = {
  title: "My bookings — Exhibitor",
};

export default function ExhibitorBookingsPage() {
  return (
    <div>
      <Link href="/dashboard/exhibitor" className="text-sm text-emerald-700 hover:underline dark:text-emerald-400">
        ← Exhibitor
      </Link>
      <h1 className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">My bookings</h1>
      <div className="mt-6">
        <ExhibitorBookingsList />
      </div>
    </div>
  );
}
