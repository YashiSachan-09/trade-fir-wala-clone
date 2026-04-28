import Link from "next/link";
import { ExhibitorEventDiscovery } from "./ui";

export const metadata = {
  title: "Discover events — Exhibitor",
};

export default function ExhibitorEventsPage() {
  return (
    <div>
      <Link href="/dashboard/exhibitor" className="text-sm text-emerald-700 hover:underline dark:text-emerald-400">
        ← Exhibitor
      </Link>
      <h1 className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Published events</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Browse events and book stalls from Book stalls.</p>
      <div className="mt-8">
        <ExhibitorEventDiscovery />
      </div>
    </div>
  );
}
