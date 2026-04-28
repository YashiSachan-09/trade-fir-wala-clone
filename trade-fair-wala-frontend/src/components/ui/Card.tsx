import { cn } from "./cn";

export function Card(props: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-zinc-200 bg-white p-6 shadow-md shadow-zinc-900/5 transition-all duration-300 ease-in-out dark:border-zinc-800 dark:bg-zinc-900/60",
        props.className
      )}
    >
      {props.children}
    </div>
  );
}

