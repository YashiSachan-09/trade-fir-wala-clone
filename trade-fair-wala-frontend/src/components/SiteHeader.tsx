"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/Button";

type NavItem = { href: string; label: string };

function NavLink({ href, label }: NavItem) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/" && pathname?.startsWith(href));
  return (
    <Link
      href={href}
      className={[
        "rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/30",
        active
          ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50"
          : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50",
      ].join(" ")}
    >
      {label}
    </Link>
  );
}

export function SiteHeader(props: { variant: "public" | "visitor" | "dashboard" }) {
  const nav: NavItem[] =
    props.variant === "public"
      ? [
          { href: "/visitor/events", label: "Browse events" },
          { href: "/login", label: "Sign in" },
        ]
      : props.variant === "visitor"
        ? [
            { href: "/visitor/events", label: "Browse events" },
            { href: "/dashboard", label: "Dashboard" },
          ]
        : [
            { href: "/dashboard/organizer", label: "Organizer" },
            { href: "/dashboard/exhibitor", label: "Exhibitor" },
            { href: "/dashboard/visitor", label: "Visitor" },
            { href: "/dashboard/marketplace", label: "Marketplace" },
            { href: "/dashboard/service-provider", label: "Service provider" },
            { href: "/dashboard/admin", label: "Admin" },
          ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/75 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href={props.variant === "dashboard" ? "/dashboard" : "/"} className="flex items-center gap-3 hover:opacity-90">
          <Image src="/logo-mark.png" alt="" width={44} height={44} className="h-10 w-10 shrink-0" priority />
          <span className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Trade Fair Wala</span>
        </Link>

        <nav className="hidden items-center gap-1 sm:flex">
          {nav.map((x) => (
            <NavLink key={x.href} href={x.href} label={x.label} />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {props.variant === "public" ? (
            <Button href="/register" variant="primary" className="px-5 py-2.5">
              Register <span aria-hidden>+</span>
            </Button>
          ) : (
            <Link
              href="/"
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
            >
              Home
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

