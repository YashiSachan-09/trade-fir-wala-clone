import Link from "next/link";
import { VisitorReceipts } from "./ui";

export const metadata = {
  title: "Receipts — Trade Fair Wala",
};

export default function VisitorReceiptsPage() {
  return (
    <div>
      <Link href="/visitor/events" className="text-sm text-emerald-700 hover:underline dark:text-emerald-400">
        ← Events
      </Link>
      <h1 className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Payment receipts</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Invoice numbers are generated when a payment is captured.</p>
      <div className="mt-8">
        <VisitorReceipts />
      </div>
    </div>
  );
}
