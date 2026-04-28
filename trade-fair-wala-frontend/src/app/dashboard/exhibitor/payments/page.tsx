import Link from "next/link";
import { ExhibitorPayments } from "./ui";

export const metadata = {
  title: "Payments — Exhibitor",
};

export default function ExhibitorPaymentsPage() {
  return (
    <div>
      <Link href="/dashboard/exhibitor" className="text-sm text-emerald-700 hover:underline dark:text-emerald-400">
        ← Exhibitor
      </Link>
      <h1 className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Transaction history</h1>
      <div className="mt-8">
        <ExhibitorPayments />
      </div>
    </div>
  );
}
