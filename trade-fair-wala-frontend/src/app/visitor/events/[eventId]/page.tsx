import { VisitorEventDetail } from "./ui";

export const metadata = {
  title: "Event — Trade Fair Wala",
};

export default function VisitorEventPage({ params }: { params: Promise<{ eventId: string }> }) {
  return <VisitorEventDetail params={params} />;
}
