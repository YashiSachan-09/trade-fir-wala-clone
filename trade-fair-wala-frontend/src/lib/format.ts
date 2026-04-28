export function formatInrFromMinor(minor: string | number | bigint): string {
  const n = typeof minor === "bigint" ? Number(minor) : typeof minor === "string" ? Number(minor) : minor;
  const amt = Number.isFinite(n) ? n / 100 : 0;
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(amt);
}

export function formatInt(n: number): string {
  return new Intl.NumberFormat("en-IN").format(n);
}

