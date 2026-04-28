import { redirect } from "next/navigation";

export default async function StallTypesRedirect({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  redirect(`/dashboard/organizer/events/${eventId}`);
}
