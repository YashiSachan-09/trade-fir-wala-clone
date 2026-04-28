"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, use } from "react";
import { apiJson } from "@/lib/authFetch";

type EventDto = {
  id: string;
  title: string;
  status: string;
  venueName: string;
};

export function EventManage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = use(params);
  const router = useRouter();
  const [ev, setEv] = useState<EventDto | null>(null);
  const [stallCode, setStallCode] = useState("STD");
  const [stallName, setStallName] = useState("Standard");
  const [stallPrice, setStallPrice] = useState("100000");
  const [stallLabel, setStallLabel] = useState("A1");
  const [stallTypeId, setStallTypeId] = useState("");
  const [ticketName, setTicketName] = useState("General");
  const [ticketPrice, setTicketPrice] = useState("0");
  const [ticketQuota, setTicketQuota] = useState("500");
  const [scanPayload, setScanPayload] = useState("");
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaList, setMediaList] = useState<{ id: string; url: string; mediaType: string }[] | null>(null);
  const [annTitle, setAnnTitle] = useState("");
  const [annBody, setAnnBody] = useState("");
  const [annAudience, setAnnAudience] = useState<"both" | "exhibitors" | "visitors">("both");
  const [announcements, setAnnouncements] = useState<
    { id: string; audience: string; title: string; body: string; createdAt: string }[] | null
  >(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let c = false;
    (async () => {
      try {
        const data = await apiJson<{ event: EventDto }>(`/organizer/events/${eventId}`);
        if (!c) setEv(data.event);
      } catch (e) {
        if (!c) setErr(e instanceof Error ? e.message : "Load failed");
      }
    })();
    return () => {
      c = true;
    };
  }, [eventId]);

  useEffect(() => {
    if (!ev) return;
    let c = false;
    void (async () => {
      try {
        const [m, a] = await Promise.all([
          apiJson<{ media: { id: string; url: string; mediaType: string }[] }>(`/organizer/events/${eventId}/media`),
          apiJson<{
            announcements: { id: string; audience: string; title: string; body: string; createdAt: string }[];
          }>(`/organizer/events/${eventId}/announcements`),
        ]);
        if (!c) {
          setMediaList(m.media);
          setAnnouncements(a.announcements);
        }
      } catch {
        if (!c) {
          setMediaList([]);
          setAnnouncements([]);
        }
      }
    })();
    return () => {
      c = true;
    };
  }, [eventId, ev]);

  if (err && !ev) {
    return <p className="text-red-600">{err}</p>;
  }
  if (!ev) {
    return <p className="text-zinc-500">Loading…</p>;
  }

  return (
    <div className="mt-4 space-y-10">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{ev.title}</h1>
        <p className="text-sm text-zinc-500">
          {ev.status} · {ev.venueName}
        </p>
      </div>

      <section className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">Stall type</h2>
        <form
          className="mt-3 flex flex-wrap items-end gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            setErr(null);
            try {
              await apiJson(`/organizer/events/${eventId}/stall-types`, {
                method: "POST",
                body: JSON.stringify({
                  code: stallCode,
                  name: stallName,
                  priceMinor: Number(stallPrice),
                  currency: "INR",
                }),
              });
              router.refresh();
            } catch (ex) {
              setErr(ex instanceof Error ? ex.message : "Error");
            }
          }}
        >
          <input
            className="rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="code"
            value={stallCode}
            onChange={(e) => setStallCode(e.target.value)}
          />
          <input
            className="rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="name"
            value={stallName}
            onChange={(e) => setStallName(e.target.value)}
          />
          <input
            className="rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="price (paise)"
            value={stallPrice}
            onChange={(e) => setStallPrice(e.target.value)}
          />
          <button type="submit" className="rounded bg-zinc-800 px-3 py-1 text-sm text-white dark:bg-zinc-200 dark:text-zinc-900">
            Add stall type
          </button>
        </form>
      </section>

      <section className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">Stall</h2>
        <p className="text-xs text-zinc-500">Paste stall type id from API or DB after creating a type.</p>
        <form
          className="mt-3 flex flex-wrap items-end gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            setErr(null);
            try {
              await apiJson(`/organizer/events/${eventId}/stalls`, {
                method: "POST",
                body: JSON.stringify({
                  stallTypeId,
                  label: stallLabel,
                }),
              });
              router.refresh();
            } catch (ex) {
              setErr(ex instanceof Error ? ex.message : "Error");
            }
          }}
        >
          <input
            className="rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="stall type id"
            value={stallTypeId}
            onChange={(e) => setStallTypeId(e.target.value)}
          />
          <input
            className="rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="label e.g. A1"
            value={stallLabel}
            onChange={(e) => setStallLabel(e.target.value)}
          />
          <button type="submit" className="rounded bg-zinc-800 px-3 py-1 text-sm text-white dark:bg-zinc-200 dark:text-zinc-900">
            Add stall
          </button>
        </form>
      </section>

      <section className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">Visitor ticket type</h2>
        <form
          className="mt-3 flex flex-wrap items-end gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            setErr(null);
            try {
              await apiJson(`/organizer/events/${eventId}/ticket-types`, {
                method: "POST",
                body: JSON.stringify({
                  name: ticketName,
                  priceMinor: Number(ticketPrice),
                  quota: Number(ticketQuota),
                }),
              });
              router.refresh();
            } catch (ex) {
              setErr(ex instanceof Error ? ex.message : "Error");
            }
          }}
        >
          <input
            className="rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            value={ticketName}
            onChange={(e) => setTicketName(e.target.value)}
          />
          <input
            className="rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="paise"
            value={ticketPrice}
            onChange={(e) => setTicketPrice(e.target.value)}
          />
          <input
            className="rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="quota"
            value={ticketQuota}
            onChange={(e) => setTicketQuota(e.target.value)}
          />
          <button type="submit" className="rounded bg-zinc-800 px-3 py-1 text-sm text-white dark:bg-zinc-200 dark:text-zinc-900">
            Add ticket type
          </button>
        </form>
      </section>

      <section className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">Entry scan (QR)</h2>
        <form
          className="mt-3 flex flex-wrap gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            setScanResult(null);
            try {
              const data = await apiJson<{ result: string }>(`/organizer/events/${eventId}/entry/scan`, {
                method: "POST",
                body: JSON.stringify({ payload: scanPayload }),
              });
              setScanResult(data.result);
            } catch (ex) {
              setScanResult(ex instanceof Error ? ex.message : "Error");
            }
          }}
        >
          <input
            className="min-w-[240px] flex-1 rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="Paste TFW1… payload"
            value={scanPayload}
            onChange={(e) => setScanPayload(e.target.value)}
          />
          <button type="submit" className="rounded bg-emerald-600 px-3 py-1 text-sm text-white">
            Scan
          </button>
        </form>
        {scanResult && <p className="mt-2 text-sm font-medium text-emerald-800 dark:text-emerald-300">{scanResult}</p>}
      </section>

      <section className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">Event media (URLs)</h2>
        <form
          className="mt-3 flex flex-wrap gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            setErr(null);
            try {
              await apiJson(`/organizer/events/${eventId}/media`, {
                method: "POST",
                body: JSON.stringify({ url: mediaUrl, mediaType: "image" }),
              });
              setMediaUrl("");
              const m = await apiJson<{ media: { id: string; url: string; mediaType: string }[] }>(
                `/organizer/events/${eventId}/media`
              );
              setMediaList(m.media);
              router.refresh();
            } catch (ex) {
              setErr(ex instanceof Error ? ex.message : "Error");
            }
          }}
        >
          <input
            className="min-w-[240px] flex-1 rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="Image or video URL"
            value={mediaUrl}
            onChange={(e) => setMediaUrl(e.target.value)}
          />
          <button type="submit" className="rounded bg-zinc-800 px-3 py-1 text-sm text-white dark:bg-zinc-200 dark:text-zinc-900">
            Add
          </button>
        </form>
        {mediaList && mediaList.length > 0 && (
          <ul className="mt-3 space-y-2 text-sm">
            {mediaList.map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-2">
                <span className="truncate text-zinc-700 dark:text-zinc-300">{m.url}</span>
                <button
                  type="button"
                  className="shrink-0 text-red-600 hover:underline"
                  onClick={async () => {
                    try {
                      await apiJson(`/organizer/events/${eventId}/media/${m.id}`, { method: "DELETE" });
                      setMediaList((prev) => (prev ? prev.filter((x) => x.id !== m.id) : prev));
                    } catch (ex) {
                      setErr(ex instanceof Error ? ex.message : "Delete failed");
                    }
                  }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">Broadcast / announcements</h2>
        <form
          className="mt-3 space-y-2"
          onSubmit={async (e) => {
            e.preventDefault();
            setErr(null);
            try {
              await apiJson(`/organizer/events/${eventId}/announcements`, {
                method: "POST",
                body: JSON.stringify({ title: annTitle, body: annBody, audience: annAudience }),
              });
              setAnnTitle("");
              setAnnBody("");
              const a = await apiJson<{
                announcements: { id: string; audience: string; title: string; body: string; createdAt: string }[];
              }>(`/organizer/events/${eventId}/announcements`);
              setAnnouncements(a.announcements);
              router.refresh();
            } catch (ex) {
              setErr(ex instanceof Error ? ex.message : "Error");
            }
          }}
        >
          <select
            className="rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            value={annAudience}
            onChange={(e) => setAnnAudience(e.target.value as "both" | "exhibitors" | "visitors")}
          >
            <option value="both">Exhibitors + visitors</option>
            <option value="exhibitors">Exhibitors only</option>
            <option value="visitors">Visitors only</option>
          </select>
          <input
            className="block w-full rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="Title (optional)"
            value={annTitle}
            onChange={(e) => setAnnTitle(e.target.value)}
          />
          <textarea
            className="block w-full rounded border px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="Message"
            rows={3}
            required
            value={annBody}
            onChange={(e) => setAnnBody(e.target.value)}
          />
          <button type="submit" className="rounded bg-emerald-600 px-3 py-1 text-sm text-white">
            Post
          </button>
        </form>
        {announcements && announcements.length > 0 && (
          <ul className="mt-4 space-y-2 border-t border-zinc-200 pt-4 text-sm dark:border-zinc-800">
            {announcements.map((x) => (
              <li key={x.id} className="text-zinc-600 dark:text-zinc-400">
                <span className="font-medium text-zinc-800 dark:text-zinc-200">{x.title || "(no title)"}</span> ·{" "}
                {x.audience} · {new Date(x.createdAt).toLocaleString()}
                <p className="mt-1 whitespace-pre-wrap text-zinc-700 dark:text-zinc-300">{x.body}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <OrganizerEventLists eventId={eventId} refreshSignal={scanResult} />

      {err && <p className="text-sm text-red-600">{err}</p>}
    </div>
  );
}

type BookingRow = {
  id: string;
  exhibitorEmail: string;
  exhibitorName: string | null;
  status: string;
  subtotalMinor: string;
  currency: string;
  createdAt: string;
};

type TicketRow = {
  id: string;
  status: string;
  visitorEmail: string;
  visitorName: string | null;
  ticketTypeName: string;
  createdAt: string;
  usedAt: string | null;
};

type ScanRow = {
  id: string;
  ticketId: string | null;
  result: string;
  scannedAt: string;
  scannerEmail: string;
};

function OrganizerEventLists({
  eventId,
  refreshSignal,
}: {
  eventId: string;
  refreshSignal: string | null;
}) {
  const [bookings, setBookings] = useState<BookingRow[] | null>(null);
  const [tickets, setTickets] = useState<TicketRow[] | null>(null);
  const [scans, setScans] = useState<ScanRow[] | null>(null);
  const [listsErr, setListsErr] = useState<string | null>(null);

  useEffect(() => {
    let c = false;
    (async () => {
      setListsErr(null);
      try {
        const [b, t, s] = await Promise.all([
          apiJson<{ bookings: BookingRow[] }>(`/organizer/events/${eventId}/bookings`),
          apiJson<{ tickets: TicketRow[] }>(`/organizer/events/${eventId}/tickets`),
          apiJson<{ scans: ScanRow[] }>(`/organizer/events/${eventId}/entry-scans`),
        ]);
        if (!c) {
          setBookings(b.bookings);
          setTickets(t.tickets);
          setScans(s.scans);
        }
      } catch (e) {
        if (!c) setListsErr(e instanceof Error ? e.message : "Failed to load lists");
      }
    })();
    return () => {
      c = true;
    };
  }, [eventId, refreshSignal]);

  const money = (minor: string, cur: string) => `₹${(Number(minor) / 100).toFixed(2)} ${cur}`;

  if (listsErr) {
    return <p className="text-sm text-red-600">{listsErr}</p>;
  }
  if (bookings === null || tickets === null || scans === null) {
    return <p className="text-sm text-zinc-500">Loading event activity…</p>;
  }

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">Stall bookings</h2>
        {!bookings.length ? (
          <p className="mt-2 text-sm text-zinc-500">No bookings yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-zinc-200 dark:divide-zinc-800">
            {bookings.map((r) => (
              <li key={r.id} className="py-2 text-sm">
                <span className="font-medium text-zinc-900 dark:text-zinc-50">{r.exhibitorEmail}</span>
                {r.exhibitorName ? ` · ${r.exhibitorName}` : ""}
                <span className="text-zinc-500">
                  {" "}
                  · {r.status} · {money(r.subtotalMinor, r.currency)} · {new Date(r.createdAt).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">Visitor tickets</h2>
        {!tickets.length ? (
          <p className="mt-2 text-sm text-zinc-500">No tickets sold yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-zinc-200 dark:divide-zinc-800">
            {tickets.map((r) => (
              <li key={r.id} className="py-2 text-sm">
                <span className="font-medium text-zinc-900 dark:text-zinc-50">{r.ticketTypeName}</span>
                <span className="text-zinc-500">
                  {" "}
                  · {r.visitorEmail}
                  {r.visitorName ? ` (${r.visitorName})` : ""} · {r.status} ·{" "}
                  {new Date(r.createdAt).toLocaleString()}
                  {r.usedAt ? ` · used ${new Date(r.usedAt).toLocaleString()}` : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">Recent entry scans</h2>
        {!scans.length ? (
          <p className="mt-2 text-sm text-zinc-500">No scans recorded yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-zinc-200 dark:divide-zinc-800">
            {scans.map((r) => (
              <li key={r.id} className="py-2 text-sm">
                <span className="font-medium text-emerald-800 dark:text-emerald-300">{r.result}</span>
                <span className="text-zinc-500">
                  {" "}
                  · {new Date(r.scannedAt).toLocaleString()} · {r.scannerEmail}
                  {r.ticketId ? ` · ticket #${r.ticketId}` : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
