"use client";

import { useEffect, useMemo, useState } from "react";
import { apiJson } from "@/lib/authFetch";

type Role = { id: number; code: string; name: string };
type Perm = { id: number; code: string; description: string | null };

export default function AdminRolePermissionsPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [perms, setPerms] = useState<Perm[]>([]);
  const [roleId, setRoleId] = useState<string>("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const selectedRoleId = useMemo(() => {
    const n = Number(roleId);
    return Number.isFinite(n) && n > 0 ? n : null;
  }, [roleId]);

  async function loadBase() {
    const [r, p] = await Promise.all([
      apiJson<{ roles: Role[] }>("/admin/roles"),
      apiJson<{ permissions: Perm[] }>("/admin/permissions"),
    ]);
    setRoles(r.roles ?? []);
    setPerms(p.permissions ?? []);
    if (!roleId && (r.roles?.length ?? 0) > 0) setRoleId(String(r.roles[0].id));
  }

  async function loadRolePerms(id: number) {
    const j = await apiJson<{ permissionCodes: string[]; roleCode: string }>(`/admin/roles/${id}/permissions`);
    setSelected(new Set(j.permissionCodes ?? []));
  }

  useEffect(() => {
    setErr(null);
    setOk(null);
    loadBase().catch((e) => setErr(e instanceof Error ? e.message : "Load failed"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!selectedRoleId) return;
    setErr(null);
    setOk(null);
    loadRolePerms(selectedRoleId).catch((e) => setErr(e instanceof Error ? e.message : "Failed"));
  }, [selectedRoleId]);

  function toggle(code: string) {
    setSelected((prev) => {
      const n = new Set(prev);
      if (n.has(code)) n.delete(code);
      else n.add(code);
      return n;
    });
  }

  async function save() {
    if (!selectedRoleId) return;
    setErr(null);
    setOk(null);
    try {
      const permissionCodes = Array.from(selected).sort();
      await apiJson(`/admin/roles/${selectedRoleId}/permissions`, {
        method: "PUT",
        body: JSON.stringify({ permissionCodes }),
      });
      setOk("Saved.");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Save failed");
    }
  }

  const filteredPerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return perms;
    return perms.filter((p) => p.code.toLowerCase().includes(q) || (p.description ?? "").toLowerCase().includes(q));
  }, [perms, query]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Role permissions</h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Manage what each role can access.</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <select
          value={roleId}
          onChange={(e) => setRoleId(e.target.value)}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        >
          {roles.map((r) => (
            <option key={r.id} value={String(r.id)}>
              {r.name} ({r.code}) — #{r.id}
            </option>
          ))}
        </select>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search permissions…"
          className="w-72 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        />
        <button
          type="button"
          onClick={() => void save()}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Save
        </button>
        <span className="text-xs text-zinc-500">{selected.size} selected</span>
      </div>

      {err ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          {err}
        </p>
      ) : null}
      {ok ? <p className="mt-4 text-sm text-emerald-700 dark:text-emerald-400">{ok}</p> : null}

      <div className="mt-6 grid max-w-4xl gap-2">
        {filteredPerms.map((p) => (
          <label
            key={p.id}
            className="flex gap-3 rounded-xl border border-zinc-200 bg-white p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
          >
            <input type="checkbox" checked={selected.has(p.code)} onChange={() => toggle(p.code)} className="mt-1" />
            <div>
              <div className="font-mono text-xs text-zinc-900 dark:text-zinc-50">{p.code}</div>
              {p.description ? <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{p.description}</div> : null}
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}

