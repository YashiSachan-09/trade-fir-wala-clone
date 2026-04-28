import Link from "next/link";
import { Suspense } from "react";
import { ExhibitorBookFlow } from "./ui";

export const metadata = {
  title: "Book stalls — Trade Fair Wala",
};

export default function ExhibitorBookPage() {
  return (
    <div>
      <Link href="/dashboard/exhibitor" className="text-sm text-emerald-700 hover:underline dark:text-emerald-400">
        ← Exhibitor
      </Link>
      <h1 className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Book stalls</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Choose a published event, select available stalls, pay with Razorpay (test keys in backend `.env`).
      </p>
      <div className="mt-8">
        <Suspense fallback={<p className="text-zinc-500">Loading…</p>}>
          <ExhibitorBookFlow />
        </Suspense>
      </div>
    </div>
  );
}
