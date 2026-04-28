import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";

export function SiteShell(props: { variant: "public" | "visitor" | "dashboard"; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-emerald-50/30 dark:from-zinc-950 dark:via-zinc-950 dark:to-emerald-950/10">
      <SiteHeader variant={props.variant} />
      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8">{props.children}</main>
      {props.variant !== "dashboard" ? (
        <footer className="border-t border-zinc-200/80 py-10 text-center text-sm text-zinc-500 dark:border-zinc-800">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            © {new Date().getFullYear()} Trade Fair Wala. All rights reserved.
            <div className="mt-3 flex flex-wrap justify-center gap-4 text-xs text-zinc-500">
              <a className="hover:text-zinc-700 dark:hover:text-zinc-300" href="#">
                Privacy Policy
              </a>
              <a className="hover:text-zinc-700 dark:hover:text-zinc-300" href="#">
                Terms & Conditions
              </a>
              <a className="hover:text-zinc-700 dark:hover:text-zinc-300" href="#">
                Support
              </a>
            </div>
          </div>
        </footer>
      ) : null}
    </div>
  );
}

