"use client";

import { useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";

export default function ServiceProviderProfilePage() {
  const [companyName, setCompanyName] = useState("");
  const [tagline, setTagline] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const j = await apiJson<{ profile: { companyName: string; tagline: string | null; city: string | null; state: string | null } | null }>(
          "/provider/profile"
        );
        if (j.profile) {
          setCompanyName(j.profile.companyName);
          setTagline(j.profile.tagline ?? "");
          setCity(j.profile.city ?? "");
          setState(j.profile.state ?? "");
        }
      } catch (e) {
        setStatus(e instanceof Error ? e.message : "Load failed");
      }
    })();
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    try {
      await apiJson("/provider/profile", {
        method: "PUT",
        body: JSON.stringify({
          companyName,
          tagline: tagline || null,
          city: city || null,
          state: state || null,
          bookingEnabled: true,
        }),
      });
      setStatus("Saved.");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Failed");
    }
  }

  return (
    <div>
      <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Provider profile</h1>
      <form onSubmit={(e) => void save(e)} className="mt-6 max-w-md space-y-3">
        <label className="flex flex-col gap-1 text-sm">
          <span>Company name</span>
          <input
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span>Tagline</span>
          <input value={tagline} onChange={(e) => setTagline(e.target.value)} className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950" />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span>City</span>
          <input value={city} onChange={(e) => setCity(e.target.value)} className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950" />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span>State</span>
          <input value={state} onChange={(e) => setState(e.target.value)} className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950" />
        </label>
        <button type="submit" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
          Save
        </button>
      </form>
      {status ? <p className="mt-4 text-sm text-zinc-600">{status}</p> : null}
    </div>
  );
}
