import { redirect } from "next/navigation";

export default async function BookingsRedirect({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  redirect(`/dashboard/organizer/events/${eventId}`);
}
