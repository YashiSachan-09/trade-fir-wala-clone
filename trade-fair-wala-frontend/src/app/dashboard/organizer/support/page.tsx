"use client";

import { useEffect, useState } from "react";
import { getApiBase } from "@/lib/api";
import { authHeaders } from "@/lib/authFetch";

type Ticket = {
  id: string;
  subject: string;
  status: string;
  priority: string;
  assignedToUserId: string | null;
  createdAt: string;
  updatedAt: string;
};

export default function OrganizerSupportPage() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [priority, setPriority] = useState<"low" | "normal" | "high">("normal");
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  async function load() {
    setErr(null);
    const r = await fetch(`${getApiBase()}/support/tickets/me`, { headers: { ...authHeaders() } });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Failed to load");
    setTickets(j.tickets ?? []);
  }

  async function create() {
    setErr(null);
    setOk(null);
    const r = await fetch(`${getApiBase()}/support/tickets`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ subject, body, priority }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Failed to create");
    setOk(`Created (id=${j.id})`);
    setSubject("");
    setBody("");
    await load();
  }

  useEffect(() => {
    load().catch((e) => setErr(String(e?.message || e)));
  }, []);

  return (
    <main style={{ padding: 16 }}>
      <h1 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>Support</h1>

      <div style={{ display: "grid", gap: 8, maxWidth: 760, marginBottom: 14 }}>
        <input
          placeholder="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={{ padding: 8 }}
        />
        <textarea
          placeholder="describe your issue"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={5}
          style={{ padding: 8 }}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value as "low" | "normal" | "high")} style={{ padding: 8 }}>
          <option value="low">low</option>
          <option value="normal">normal</option>
          <option value="high">high</option>
        </select>
        <button onClick={() => create().catch((e) => setErr(String(e?.message || e)))}>Create ticket</button>
        {err ? <div style={{ color: "crimson" }}>{err}</div> : null}
        {ok ? <div style={{ color: "green" }}>{ok}</div> : null}
      </div>

      <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>My tickets</h2>
      <div style={{ display: "grid", gap: 8 }}>
        {tickets.map((t) => (
          <div key={t.id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 10 }}>
            <div style={{ fontWeight: 700 }}>{t.subject}</div>
            <div style={{ marginTop: 6 }}>
              status: {t.status} • priority: {t.priority}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

