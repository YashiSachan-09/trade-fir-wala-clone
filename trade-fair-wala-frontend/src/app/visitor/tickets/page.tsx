import { MyTickets } from "./ui";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata = {
  title: "My tickets — Trade Fair Wala",
};

export default function VisitorTicketsPage() {
  return (
    <div>
      <PageHeader title="My tickets" description="Open your QR passes and share them if needed." />
      <div className="mt-8">
        <MyTickets />
      </div>
    </div>
  );
}
