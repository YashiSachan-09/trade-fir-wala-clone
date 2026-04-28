"use client";

import { useEffect, useMemo, useState } from "react";
import { getApiBase } from "@/lib/api";
import { authHeaders } from "@/lib/authFetch";

type User = {
  id: string;
  email: string;
  fullName: string;
  phone: string | null;
  status: string;
  createdAt: string;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const qs = useMemo(() => {
    const p = new URLSearchParams();
    if (search.trim()) p.set("search", search.trim());
    if (role.trim()) p.set("role", role.trim());
    if (status.trim()) p.set("status", status.trim());
    const s = p.toString();
    return s ? `?${s}` : "";
  }, [search, role, status]);

  async function load() {
    setErr(null);
    const r = await fetch(`${getApiBase()}/admin/users${qs}`, { headers: { ...authHeaders() } });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Failed to load users");
    setUsers(j.users ?? []);
  }

  async function setUserStatus(id: string, st: string) {
    setErr(null);
    const r = await fetch(`${getApiBase()}/admin/users/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ status: st }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Failed to update");
    await load();
  }

  async function assignRole(id: string, roleCode: string) {
    setErr(null);
    const r = await fetch(`${getApiBase()}/admin/users/${id}/roles`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ roleCode }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error || "Failed to assign role");
    await load();
  }

  useEffect(() => {
    load().catch((e) => setErr(String(e?.message || e)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qs]);

  return (
    <main style={{ padding: 16 }}>
      <h1 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>Users</h1>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
        <input
          placeholder="search email/name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: 8, minWidth: 220 }}
        />
        <input
          placeholder="role code (optional)"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ padding: 8, minWidth: 160 }}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: 8 }}>
          <option value="">any status</option>
          <option value="active">active</option>
          <option value="inactive">inactive</option>
          <option value="blocked">blocked</option>
        </select>
      </div>

      {err ? <div style={{ color: "crimson", marginBottom: 10 }}>{err}</div> : null}

      <div style={{ display: "grid", gap: 8 }}>
        {users.map((u) => (
          <div key={u.id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 10 }}>
            <div style={{ fontWeight: 700 }}>{u.fullName}</div>
            <div style={{ opacity: 0.8 }}>{u.email}</div>
            <div style={{ marginTop: 6 }}>status: {u.status}</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
              <button onClick={() => setUserStatus(u.id, "active")}>Set active</button>
              <button onClick={() => setUserStatus(u.id, "inactive")}>Set inactive</button>
              <button onClick={() => setUserStatus(u.id, "blocked")}>Block</button>
              <button onClick={() => assignRole(u.id, "SUB_ADMIN")}>Make Sub-admin</button>
              <button onClick={() => assignRole(u.id, "SUPER_ADMIN")}>Make Super-admin</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

