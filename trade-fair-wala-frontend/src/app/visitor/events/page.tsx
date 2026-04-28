import Link from "next/link";
import { PublicEvents } from "./ui";

export const metadata = {
  title: "Browse events — Trade Fair Wala",
};

export default function VisitorEventsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Published events</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Browse and book visitor tickets (sign in required to purchase).</p>
      <div className="mt-8">
        <PublicEvents />
      </div>
      <p className="mt-8 text-sm text-zinc-500">
        <Link href="/login" className="text-emerald-700 hover:underline dark:text-emerald-400">
          Sign in
        </Link>{" "}
        to buy tickets.
      </p>
    </div>
  );
}
