import { getApiBase } from "./api";

/** Plain object headers so `fetch` / spread typing stays valid everywhere. */
export function authHeaders(): Record<string, string> {
  if (typeof window === "undefined") return { "Content-Type": "application/json" };
  const t = localStorage.getItem("accessToken");
  const h: Record<string, string> = { "Content-Type": "application/json" };
  if (t) h.Authorization = `Bearer ${t}`;
  return h;
}

type JsonErr = { error?: string; message?: string };

let refreshInFlight: Promise<boolean> | null = null;

async function refreshSessionOnce(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  const rt = localStorage.getItem("refreshToken");
  if (!rt) return false;

  if (!refreshInFlight) {
    refreshInFlight = (async () => {
      try {
        const res = await fetch(`${getApiBase()}/auth/refresh`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refreshToken: rt }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          accessToken?: string;
          refreshToken?: string;
        } & JsonErr;
        if (!res.ok || !data.accessToken || !data.refreshToken) {
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          return false;
        }
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);
        return true;
      } catch {
        return false;
      } finally {
        refreshInFlight = null;
      }
    })();
  }

  return refreshInFlight;
}

function pickErrorMessage(status: number, data: JsonErr): string {
  return typeof data.message === "string"
    ? data.message
    : typeof data.error === "string"
      ? data.error
      : `HTTP ${status}`;
}

export async function apiJson<T = unknown>(path: string, init?: RequestInit): Promise<T> {
  const url = `${getApiBase()}${path}`;

  async function doFetch(): Promise<Response> {
    return fetch(url, {
      ...init,
      headers: { ...authHeaders(), ...init?.headers },
    });
  }

  let res = await doFetch();
  let data = (await res.json().catch(() => ({}))) as JsonErr;

  // Auto-refresh on 401 and retry once.
  if (res.status === 401 && typeof window !== "undefined") {
    const ok = await refreshSessionOnce();
    if (ok) {
      res = await doFetch();
      data = (await res.json().catch(() => ({}))) as JsonErr;
    }
  }

  if (!res.ok) throw new Error(pickErrorMessage(res.status, data));
  return data as T;
}
