import Link from "next/link";
import { EventManage } from "./ui-manage";

export const metadata = {
  title: "Manage event — Trade Fair Wala",
};

export default function OrganizerEventDetailPage({ params }: { params: Promise<{ eventId: string }> }) {
  return (
    <div>
      <Link href="/dashboard/organizer/events" className="text-sm text-emerald-700 hover:underline dark:text-emerald-400">
        ← Events
      </Link>
      <EventManage params={params} />
    </div>
  );
}
