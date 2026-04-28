"use client";

import { useEffect, useState } from "react";
import { getApiBase } from "@/lib/api";
import { authHeaders } from "@/lib/authFetch";

type Ticket = {
  id: string;
  subject: string;
  body: string;
  status: string;
  priority: string;
  creatorUserId: string;
  creatorEmail: string;
  assignedToUserId: string | null;
  assigneeEmail: string | null;
  createdAt: string;
  updatedAt: string;
};

export default function AdminSupportPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [assignTo, setAssignTo] = useState("");

  async function load() {
    setErr(null);
    const r = await fetch(`${getApiBase()}/admin/support/tickets`, { headers: { ...authHeaders() } });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Failed to load tickets");
    setTickets(j.tickets ?? []);
  }

  async function patch(id: string, body: Record<string, unknown>) {
    setErr(null);
    const r = await fetch(`${getApiBase()}/admin/support/tickets/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify(body),
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Update failed");
    await load();
  }

  useEffect(() => {
    load().catch((e) => setErr(String(e?.message || e)));
  }, []);

  return (
    <main style={{ padding: 16 }}>
      <h1 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>Support tickets</h1>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
        <input
          placeholder="assignToUserId (used for next assign)"
          value={assignTo}
          onChange={(e) => setAssignTo(e.target.value)}
          style={{ padding: 8, minWidth: 240 }}
        />
        <button onClick={() => load().catch((e) => setErr(String(e?.message || e)))}>Refresh</button>
      </div>

      {err ? <div style={{ color: "crimson", marginBottom: 10 }}>{err}</div> : null}

      <div style={{ display: "grid", gap: 8 }}>
        {tickets.map((t) => (
          <div key={t.id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 10 }}>
            <div style={{ fontWeight: 700 }}>{t.subject}</div>
            <div style={{ opacity: 0.85, marginTop: 4 }}>{t.body}</div>
            <div style={{ marginTop: 6 }}>
              status: {t.status} • priority: {t.priority}
            </div>
            <div style={{ marginTop: 6, opacity: 0.85 }}>
              creator: {t.creatorEmail} • assignee: {t.assigneeEmail ?? "-"}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
              <button onClick={() => patch(t.id, { status: "open" })}>Open</button>
              <button onClick={() => patch(t.id, { status: "in_progress" })}>In progress</button>
              <button onClick={() => patch(t.id, { status: "resolved" })}>Resolved</button>
              <button onClick={() => patch(t.id, { status: "closed" })}>Closed</button>
              <button
                onClick={() =>
                  patch(t.id, { assignedToUserId: assignTo.trim() ? assignTo.trim() : null })
                }
              >
                Assign
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

