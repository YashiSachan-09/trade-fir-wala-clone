import Image from "next/image";
import Link from "next/link";

type LandingCardProps = {
  title: string;
  body: string;
  href: string;
  bgClass: string;
  iconBgClass: string;
  iconRingClass: string;
  accentTextClass: string;
  iconSrc: string;
  illuSrc: string;
};

function LandingCard(props: LandingCardProps) {
  return (
    <Link
      href={props.href}
      aria-label={`${props.title} — learn more`}
      className={[
        "group relative overflow-hidden rounded-2xl p-6 shadow-md transition-all duration-300 ease-in-out",
        "hover:scale-[1.04] hover:shadow-xl",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white",
        props.bgClass,
      ].join(" ")}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-white/60 blur-2xl"
      />
      <div className="flex items-start justify-between gap-4">
        <div>
          <div
            className={[
              "inline-flex h-11 w-11 items-center justify-center rounded-2xl border shadow-sm",
              "transition-all duration-300 ease-in-out group-hover:-translate-y-0.5 group-hover:shadow-md",
              props.iconBgClass,
              props.iconRingClass,
            ].join(" ")}
          >
            <Image src={props.iconSrc} alt="" width={24} height={24} className="drop-shadow-[0_6px_14px_rgba(0,0,0,0.08)]" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-zinc-900">{props.title}</h2>
          <p className="mt-2 max-w-[18rem] text-sm leading-relaxed text-zinc-600">{props.body}</p>
        </div>

        <div className="relative hidden h-28 w-40 shrink-0 sm:block">
          <Image src={props.illuSrc} alt="" fill className="object-contain opacity-80" />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <span className={["text-sm font-medium", props.accentTextClass].join(" ")}>
          Learn more <span aria-hidden>→</span>
        </span>
        <span
          aria-hidden
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white/70 text-zinc-500 shadow-sm transition-all duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:shadow-md"
        >
          →
        </span>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-emerald-50/40">
      <header className="border-b border-zinc-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-3 transition-opacity hover:opacity-90"
          >
            <Image
              src="/logo-mark.png"
              alt=""
              width={48}
              height={48}
              priority
              className="h-10 w-10 shrink-0"
            />
            <span className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Trade Fair Wala
            </span>
          </Link>
          <nav className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/visitor/events"
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-all duration-300 ease-in-out hover:bg-zinc-100 hover:text-zinc-900"
            >
              Browse events
            </Link>
            <Link
              href="/login"
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-all duration-300 ease-in-out hover:bg-zinc-100 hover:text-zinc-900"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="rounded-xl bg-gradient-to-r from-emerald-700 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg"
            >
              Register
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs font-medium text-emerald-800">
            <Image src="/landing/icon-shield.svg" alt="" width={18} height={18} />
            Trusted by 500+ Organizers &amp; 10,000+ Exhibitors
          </div>
          <h1 className="mt-8 text-balance text-4xl font-extrabold leading-[1.06] tracking-tight text-zinc-900 sm:text-6xl">
            Trade fairs, stalls, and{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent">
              growth
            </span>
            — in one place.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-zinc-600 sm:text-lg">
            Plan exhibitions, manage exhibitors and visitors, and run your fair operations with a clear, modern experience built
            for teams on the ground.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex min-w-[10rem] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-xl"
            >
              Get Started <span aria-hidden>→</span>
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex min-w-[10rem] items-center justify-center rounded-xl border border-zinc-300 bg-white px-7 py-3 text-sm font-semibold text-zinc-900 transition-all duration-300 ease-in-out hover:bg-zinc-50"
            >
              Dashboard
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-3">
          <LandingCard
            title="Organizers"
            body="Control events, layouts, and approvals from one dashboard."
            href="/dashboard/organizer"
            bgClass="bg-emerald-50/80"
            iconBgClass="bg-emerald-100/80"
            iconRingClass="border-emerald-200/80"
            accentTextClass="text-emerald-800 hover:text-emerald-900"
            iconSrc="/landing/icon-calendar.svg"
            illuSrc="/landing/illu-organizers.svg"
          />
          <LandingCard
            title="Exhibitors"
            body="Apply for stalls and manage your presence at each fair."
            href="/dashboard/exhibitor"
            bgClass="bg-sky-50/80"
            iconBgClass="bg-sky-100/80"
            iconRingClass="border-sky-200/80"
            accentTextClass="text-sky-800 hover:text-sky-900"
            iconSrc="/landing/icon-store.svg"
            illuSrc="/landing/illu-exhibitors.svg"
          />
          <LandingCard
            title="Visitors"
            body="Discover fairs, register, and plan your visits easily."
            href="/dashboard/visitor"
            bgClass="bg-violet-50/80"
            iconBgClass="bg-violet-100/80"
            iconRingClass="border-violet-200/80"
            accentTextClass="text-violet-800 hover:text-violet-900"
            iconSrc="/landing/icon-users.svg"
            illuSrc="/landing/illu-visitors.svg"
          />
        </div>
      </main>

      <footer className="border-t border-zinc-200/80 py-10 text-center text-sm text-zinc-500">
        © {new Date().getFullYear()} Trade Fair Wala. All rights reserved.
        <div className="mt-3 flex flex-wrap justify-center gap-4 text-xs text-zinc-500">
          <a className="hover:text-zinc-700" href="#">
            Privacy Policy
          </a>
          <a className="hover:text-zinc-700" href="#">
            Terms &amp; Conditions
          </a>
          <a className="hover:text-zinc-700" href="#">
            Support
          </a>
        </div>
      </footer>
    </div>
  );
}
