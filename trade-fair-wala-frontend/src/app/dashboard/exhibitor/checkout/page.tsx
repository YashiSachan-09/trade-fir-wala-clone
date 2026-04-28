import { redirect } from "next/navigation";

export default function ExhibitorCheckoutRedirect() {
  redirect("/dashboard/exhibitor/book");
}
