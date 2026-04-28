"use client";

import { useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";

type Profile = {
  companyName: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  interests: string[] | null;
};

export function ExhibitorProfileForm() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [companyName, setCompanyName] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("India");
  const [interests, setInterests] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    let c = false;
    void (async () => {
      try {
        const data = await apiJson<{ profile: Profile | null }>("/exhibitor/profile");
        if (!c) {
          const p = data.profile;
          setProfile(
            p ?? {
              companyName: null,
              city: null,
              state: null,
              country: null,
              interests: null,
            }
          );
          setCompanyName(p?.companyName ?? "");
          setCity(p?.city ?? "");
          setState(p?.state ?? "");
          setCountry(p?.country ?? "India");
          setInterests((p?.interests ?? []).join(", "));
        }
      } catch {
        if (!c)
          setProfile({
            companyName: null,
            city: null,
            state: null,
            country: null,
            interests: null,
          });
      }
    })();
    return () => {
      c = true;
    };
  }, []);

  return (
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setMsg(null);
        try {
          const interestList = interests
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
          await apiJson("/exhibitor/profile", {
            method: "PATCH",
            body: JSON.stringify({
              companyName: companyName || null,
              city: city || null,
              state: state || null,
              country: country || null,
              interests: interestList.length ? interestList : null,
            }),
          });
          setMsg("Saved.");
        } catch (ex) {
          setMsg(ex instanceof Error ? ex.message : "Failed");
        }
      }}
    >
      <label className="block text-sm">
        <span className="text-zinc-600 dark:text-zinc-400">Company</span>
        <input
          className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-950"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />
      </label>
      <label className="block text-sm">
        <span className="text-zinc-600 dark:text-zinc-400">City</span>
        <input
          className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-950"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </label>
      <label className="block text-sm">
        <span className="text-zinc-600 dark:text-zinc-400">State</span>
        <input
          className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-950"
          value={state}
          onChange={(e) => setState(e.target.value)}
        />
      </label>
      <label className="block text-sm">
        <span className="text-zinc-600 dark:text-zinc-400">Country</span>
        <input
          className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-950"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />
      </label>
      <label className="block text-sm">
        <span className="text-zinc-600 dark:text-zinc-400">Interests (comma-separated)</span>
        <input
          className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-950"
          value={interests}
          onChange={(e) => setInterests(e.target.value)}
        />
      </label>
      <button type="submit" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
        Save
      </button>
      {msg && <p className="text-sm text-zinc-600 dark:text-zinc-400">{msg}</p>}
      {profile === null && <p className="text-sm text-zinc-500">Loading…</p>}
    </form>
  );
}
