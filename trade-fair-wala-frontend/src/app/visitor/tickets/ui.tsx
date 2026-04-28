"use client";

import { useEffect, useState } from "react";
import QRCode from "react-qr-code";
import { apiJson } from "@/lib/authFetch";
import { Button } from "@/components/ui/Button";

type Row = {
  id: string;
  eventTitle: string;
  status: string;
  qrPayload: string | null;
};

export function MyTickets() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [demoLoading, setDemoLoading] = useState(false);
  const [demoErr, setDemoErr] = useState<string | null>(null);

  const showDemoButton =
    process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_DEMO_TICKET_BUTTON === "1";

  useEffect(() => {
    let c = false;
    (async () => {
      try {
        const data = await apiJson<{ tickets: Row[] }>("/visitor/tickets");
        if (!c) setRows(data.tickets);
      } catch (e) {
        if (!c) setErr(e instanceof Error ? e.message : "Failed");
      }
    })();
    return () => {
      c = true;
    };
  }, []);

  async function createDemoTicket() {
    setDemoErr(null);
    setDemoLoading(true);
    try {
      await apiJson("/visitor/tickets/demo", { method: "POST" });
      const data = await apiJson<{ tickets: Row[] }>("/visitor/tickets");
      setRows(data.tickets);
    } catch (e) {
      setDemoErr(e instanceof Error ? e.message : "Failed");
    } finally {
      setDemoLoading(false);
    }
  }

  if (err) {
    return <p className="text-red-600">{err}</p>;
  }
  if (!rows) {
    return <p className="text-zinc-500">Loading…</p>;
  }
  if (!rows.length) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-6 dark:border-zinc-800 dark:bg-zinc-900/30">
        <p className="font-medium text-zinc-900 dark:text-zinc-50">No tickets yet</p>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Tickets appear here after you complete a booking from an event page (free or paid). On local dev you can also
          create a demo pass with a QR.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button href="/visitor/events" variant="primary">
            Browse events
          </Button>
          {showDemoButton ? (
            <Button
              type="button"
              variant="outline"
              disabled={demoLoading}
              onClick={() => void createDemoTicket()}
            >
              {demoLoading ? "Creating…" : "Create demo ticket + QR"}
            </Button>
          ) : null}
        </div>
        {demoErr ? <p className="mt-3 text-sm text-red-600 dark:text-red-400">{demoErr}</p> : null}
      </div>
    );
  }

  function whatsappHref(text: string) {
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  function mailtoHref(text: string) {
    const subject = "My Trade Fair pass";
    return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  }

  async function copyText(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((v) => (v === id ? null : v)), 1200);
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((v) => (v === id ? null : v)), 1200);
    }
  }

  async function nativeShare(text: string) {
    if (typeof navigator === "undefined") return false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const nav: any = navigator;
    if (!nav.share) return false;
    try {
      await nav.share({ text });
      return true;
    } catch {
      return false;
    }
  }

  return (
    <ul className="space-y-6">
      {rows.map((t) => (
        <li key={t.id} className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
          <p className="font-medium text-zinc-900 dark:text-zinc-50">{t.eventTitle}</p>
          <p className="text-xs text-zinc-500">{t.status}</p>
          {t.qrPayload && (
            <div className="mt-4 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <div className="rounded-lg bg-white p-2">
                <QRCode value={t.qrPayload} size={160} />
              </div>
              <div className="w-full">
                <p className="max-w-xl break-all font-mono text-xs text-zinc-600 dark:text-zinc-400">{t.qrPayload}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    variant="primary"
                    type="button"
                    onClick={() => {
                      void (async () => {
                        const did = await nativeShare(t.qrPayload!);
                        if (!did) await copyText(t.id, t.qrPayload!);
                      })();
                    }}
                  >
                    Share
                  </Button>
                  <Button variant="outline" type="button" onClick={() => void copyText(t.id, t.qrPayload!)}>
                    {copiedId === t.id ? "Copied" : "Copy"}
                  </Button>
                  <a
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 transition-all duration-300 ease-in-out hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800"
                    href={whatsappHref(t.qrPayload)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 transition-all duration-300 ease-in-out hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800"
                    href={mailtoHref(t.qrPayload)}
                  >
                    Email
                  </a>
                </div>
              </div>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
