import Link from "next/link";
import { RegisterForm } from "./ui";
import { Card } from "@/components/ui/Card";

export const metadata = {
  title: "Create account — Trade Fair Wala",
};

export default function RegisterPage() {
  return (
    <Card className="p-8">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Create account</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Pick how you will use the app — we assign the right access (visitor tickets, exhibitor stall booking, or organizer tools).
        Super-admin access is still assigned separately.
      </p>
      <div className="mt-8">
        <RegisterForm />
      </div>
      <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
        Already registered?{" "}
        <Link href="/login" className="font-medium text-emerald-700 hover:underline dark:text-emerald-400">
          Sign in
        </Link>
      </p>
    </Card>
  );
}
