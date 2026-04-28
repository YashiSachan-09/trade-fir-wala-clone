import Link from "next/link";
import { NewEventForm } from "./ui";

export const metadata = {
  title: "New event — Trade Fair Wala",
};

export default function NewOrganizerEventPage() {
  return (
    <div className="max-w-xl">
      <Link href="/dashboard/organizer/events" className="text-sm text-emerald-700 hover:underline dark:text-emerald-400">
        ← Events
      </Link>
      <h1 className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">New event</h1>
      <div className="mt-6">
        <NewEventForm />
      </div>
    </div>
  );
}
