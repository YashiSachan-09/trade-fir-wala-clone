import Link from "next/link";
import { ExhibitorProfileForm } from "./ui";

export const metadata = {
  title: "Exhibitor profile — Trade Fair Wala",
};

export default function ExhibitorProfilePage() {
  return (
    <div>
      <Link href="/dashboard/exhibitor" className="text-sm text-emerald-700 hover:underline dark:text-emerald-400">
        ← Exhibitor
      </Link>
      <h1 className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Company profile</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Used for stall bookings and organizer communication.</p>
      <div className="mt-8 max-w-lg">
        <ExhibitorProfileForm />
      </div>
    </div>
  );
}
