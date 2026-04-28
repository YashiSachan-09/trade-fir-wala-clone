"use client";

import { useEffect, useMemo, useState } from "react";
import { getApiBase } from "@/lib/api";
import { authHeaders } from "@/lib/authFetch";

type KycItem = {
  id: string;
  userId: string;
  userEmail: string;
  userFullName: string;
  roleCode: string;
  docType: string;
  docUrl: string;
  status: string;
  remarks: string | null;
  createdAt: string;
};

export default function AdminKycPage() {
  const [items, setItems] = useState<KycItem[]>([]);
  const [status, setStatus] = useState("");
  const [roleCode, setRoleCode] = useState("");
  const [remarks, setRemarks] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const qs = useMemo(() => {
    const p = new URLSearchParams();
    if (status) p.set("status", status);
    if (roleCode.trim()) p.set("roleCode", roleCode.trim());
    const s = p.toString();
    return s ? `?${s}` : "";
  }, [status, roleCode]);

  async function load() {
    setErr(null);
    const r = await fetch(`${getApiBase()}/admin/kyc${qs}`, { headers: { ...authHeaders() } });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Failed to load kyc");
    setItems(j.kyc ?? []);
  }

  async function review(docId: string, decision: "approved" | "rejected") {
    setErr(null);
    const r = await fetch(`${getApiBase()}/admin/kyc/${docId}/review`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ decision, remarks: remarks.trim() ? remarks.trim() : null }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Review failed");
    await load();
  }

  useEffect(() => {
    load().catch((e) => setErr(String(e?.message || e)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qs]);

  return (
    <main style={{ padding: 16 }}>
      <h1 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>KYC Review</h1>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: 8 }}>
          <option value="">any status</option>
          <option value="submitted">submitted</option>
          <option value="approved">approved</option>
          <option value="rejected">rejected</option>
        </select>
        <input
          placeholder="roleCode (optional)"
          value={roleCode}
          onChange={(e) => setRoleCode(e.target.value)}
          style={{ padding: 8, minWidth: 160 }}
        />
        <input
          placeholder="remarks (used for next action)"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          style={{ padding: 8, minWidth: 280 }}
        />
      </div>

      {err ? <div style={{ color: "crimson", marginBottom: 10 }}>{err}</div> : null}

      <div style={{ display: "grid", gap: 8 }}>
        {items.map((k) => (
          <div key={k.id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 10 }}>
            <div style={{ fontWeight: 700 }}>
              {k.userFullName} ({k.userEmail})
            </div>
            <div style={{ marginTop: 4 }}>
              role: {k.roleCode} • status: {k.status}
            </div>
            <div style={{ marginTop: 6 }}>
              {k.docType}:{" "}
              <a href={k.docUrl} target="_blank" rel="noreferrer">
                open document
              </a>
            </div>
            <div style={{ marginTop: 6, opacity: 0.85 }}>remarks: {k.remarks ?? "-"}</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
              <button onClick={() => review(k.id, "approved")}>Approve</button>
              <button onClick={() => review(k.id, "rejected")}>Reject</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

