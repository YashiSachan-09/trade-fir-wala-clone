"use client";

import { useEffect, useState } from "react";
import { getApiBase } from "@/lib/api";
import { authHeaders } from "@/lib/authFetch";

type KycItem = {
  id: string;
  roleCode: string;
  docType: string;
  docUrl: string;
  status: string;
  remarks: string | null;
  createdAt: string;
};

export default function OrganizerKycPage() {
  const [docType, setDocType] = useState("gst");
  const [docUrl, setDocUrl] = useState("");
  const [items, setItems] = useState<KycItem[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  async function load() {
    setErr(null);
    const r = await fetch(`${getApiBase()}/kyc/me`, { headers: { ...authHeaders() } });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Failed to load");
    setItems(j.kyc ?? []);
  }

  async function submit() {
    setErr(null);
    setOk(null);
    const r = await fetch(`${getApiBase()}/kyc/documents`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ roleCode: "ORGANIZER", docType, docUrl, meta: null }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Submit failed");
    setOk(`Submitted (id=${j.id})`);
    setDocUrl("");
    await load();
  }

  useEffect(() => {
    load().catch((e) => setErr(String(e?.message || e)));
  }, []);

  return (
    <main style={{ padding: 16 }}>
      <h1 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>Organizer KYC</h1>
      <div style={{ display: "grid", gap: 8, maxWidth: 760, marginBottom: 14 }}>
        <input value={docType} onChange={(e) => setDocType(e.target.value)} placeholder="docType" style={{ padding: 8 }} />
        <input value={docUrl} onChange={(e) => setDocUrl(e.target.value)} placeholder="docUrl" style={{ padding: 8 }} />
        <button onClick={() => submit().catch((e) => setErr(String(e?.message || e)))}>Submit</button>
        {err ? <div style={{ color: "crimson" }}>{err}</div> : null}
        {ok ? <div style={{ color: "green" }}>{ok}</div> : null}
      </div>

      <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>My submissions</h2>
      <div style={{ display: "grid", gap: 8 }}>
        {items.map((k) => (
          <div key={k.id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 10 }}>
            <div style={{ fontWeight: 700 }}>
              {k.docType} • {k.status}
            </div>
            <a href={k.docUrl} target="_blank" rel="noreferrer">
              open document
            </a>
            <div style={{ marginTop: 6, opacity: 0.85 }}>remarks: {k.remarks ?? "-"}</div>
          </div>
        ))}
      </div>
    </main>
  );
}

