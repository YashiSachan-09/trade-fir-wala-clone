import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata = {
  title: "Service provider — Trade Fair Wala",
};

export default function ServiceProviderHomePage() {
  return (
    <div>
      <PageHeader
        title="Service provider"
        description="Manage your company profile, published services, enquiries, and bookings."
      />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        <li>
          <Link
            href="/dashboard/service-provider/profile"
            className="block rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <h2 className="font-medium text-zinc-900 dark:text-zinc-50">Profile</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Company name & portfolio</p>
          </Link>
        </li>
        <li>
          <Link
            href="/dashboard/service-provider/services"
            className="block rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <h2 className="font-medium text-zinc-900 dark:text-zinc-50">Services</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Create & publish listings</p>
          </Link>
        </li>
        <li>
          <Link
            href="/dashboard/service-provider/requests"
            className="block rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <h2 className="font-medium text-zinc-900 dark:text-zinc-50">Enquiries</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Respond to leads</p>
          </Link>
        </li>
        <li>
          <Link
            href="/dashboard/service-provider/bookings"
            className="block rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <h2 className="font-medium text-zinc-900 dark:text-zinc-50">Bookings</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Track jobs & status</p>
          </Link>
        </li>
      </ul>
    </div>
  );
}
