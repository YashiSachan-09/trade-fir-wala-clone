import Link from "next/link";
import { OrganizerEventsList } from "./ui-list";

export const metadata = {
  title: "My events — Trade Fair Wala",
};

export default function OrganizerEventsPage() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Events</h1>
        <Link
          href="/dashboard/organizer/events/new"
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          New event
        </Link>
      </div>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Create and publish fairs; add stall types, stalls, tickets, and gate scanning from each event.
      </p>
      <div className="mt-8">
        <OrganizerEventsList />
      </div>
    </div>
  );
}
