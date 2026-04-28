"use client";

import { useState } from "react";
import { getApiBase } from "@/lib/api";
import { authHeaders } from "@/lib/authFetch";

export default function AdminSettingsPage() {
  const [key, setKey] = useState("fees.gst");
  const [jsonValue, setJsonValue] = useState('{"enabled":true,"percent":18}');
  const [out, setOut] = useState<string>("");
  const [err, setErr] = useState<string | null>(null);

  async function getOne() {
    setErr(null);
    setOut("");
    const r = await fetch(`${getApiBase()}/admin/settings/${encodeURIComponent(key.trim())}`, {
      headers: { ...authHeaders() },
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Failed to get");
    setOut(JSON.stringify(j.setting, null, 2));
  }

  async function putOne() {
    setErr(null);
    setOut("");
    let val: unknown;
    try {
      val = JSON.parse(jsonValue);
    } catch {
      throw new Error("Invalid JSON");
    }
    const r = await fetch(`${getApiBase()}/admin/settings/${encodeURIComponent(key.trim())}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ value: val }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Failed to save");
    setOut(JSON.stringify({ ok: true }, null, 2));
  }

  return (
    <main style={{ padding: 16 }}>
      <h1 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>Settings</h1>
      <div style={{ display: "grid", gap: 8, maxWidth: 720 }}>
        <input value={key} onChange={(e) => setKey(e.target.value)} style={{ padding: 8 }} />
        <textarea
          value={jsonValue}
          onChange={(e) => setJsonValue(e.target.value)}
          rows={6}
          style={{ padding: 8, fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" }}
        />
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => getOne().catch((e) => setErr(String(e?.message || e)))}>Get</button>
          <button onClick={() => putOne().catch((e) => setErr(String(e?.message || e)))}>Save</button>
        </div>
        {err ? <div style={{ color: "crimson" }}>{err}</div> : null}
        {out ? (
          <pre style={{ background: "#111", color: "#ddd", padding: 12, borderRadius: 8, overflow: "auto" }}>
            {out}
          </pre>
        ) : null}
      </div>
    </main>
  );
}

