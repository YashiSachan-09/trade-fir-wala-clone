/** API base path. Default `/api/v1` is proxied by Next.js to the Express backend (see next.config). */
export function getApiBase(): string {
  const env =
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ?? process.env.NEXT_PUBLIC_API_URL?.trim();
  if (env) return env.replace(/\/$/, "");
  return "/api/v1";
}
