import Link from "next/link";
import { LoginForm } from "./ui";
import { Card } from "@/components/ui/Card";

export const metadata = {
  title: "Sign in — Trade Fair Wala",
};

export default function LoginPage() {
  return (
    <Card className="p-8">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Sign in</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Use your account to access the dashboard.
      </p>
      <div className="mt-8">
        <LoginForm />
      </div>
      <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
        No account?{" "}
        <Link href="/register" className="font-medium text-emerald-700 hover:underline dark:text-emerald-400">
          Create one
        </Link>
      </p>
    </Card>
  );
}
