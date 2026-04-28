"use client";

import { useEffect, useState } from "react";
import { getApiBase } from "@/lib/api";
import { authHeaders } from "@/lib/authFetch";

export default function AdminSubAdminsPage() {
  const [userId, setUserId] = useState("");
  const [subAdminId, setSubAdminId] = useState("");
  const [scopes, setScopes] = useState("kyc,support,settings");
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  useEffect(() => {
    setErr(null);
    setOk(null);
  }, [userId, subAdminId, scopes]);

  async function createSubAdmin() {
    setErr(null);
    setOk(null);
    const r = await fetch(`${getApiBase()}/admin/sub-admins`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ userId: userId.trim() }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Failed to create sub-admin");
    setOk("Sub-admin role assigned.");
  }

  async function putScopes() {
    setErr(null);
    setOk(null);
    const arr = scopes
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const r = await fetch(`${getApiBase()}/admin/sub-admins/${subAdminId.trim()}/scopes`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ scopes: arr }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Failed to set scopes");
    setOk("Scopes saved.");
  }

  return (
    <main style={{ padding: 16 }}>
      <h1 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>Sub-admin scopes</h1>

      <div style={{ display: "grid", gap: 10, maxWidth: 640 }}>
        <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 10 }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>Promote user to SUB_ADMIN</div>
          <input
            placeholder="userId"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            style={{ padding: 8, minWidth: 220 }}
          />{" "}
          <button onClick={() => createSubAdmin().catch((e) => setErr(String(e?.message || e)))}>
            Create sub-admin
          </button>
        </div>

        <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 10 }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>Replace scopes for SUB_ADMIN</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input
              placeholder="subAdmin userId"
              value={subAdminId}
              onChange={(e) => setSubAdminId(e.target.value)}
              style={{ padding: 8, minWidth: 220 }}
            />
            <input
              placeholder="scopes csv (kyc,support,settings)"
              value={scopes}
              onChange={(e) => setScopes(e.target.value)}
              style={{ padding: 8, minWidth: 320 }}
            />
            <button onClick={() => putScopes().catch((e) => setErr(String(e?.message || e)))}>
              Save scopes
            </button>
          </div>
        </div>

        {err ? <div style={{ color: "crimson" }}>{err}</div> : null}
        {ok ? <div style={{ color: "green" }}>{ok}</div> : null}
      </div>
    </main>
  );
}

