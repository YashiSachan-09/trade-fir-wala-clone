"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { apiJson } from "@/lib/authFetch";

export default function MarketplaceServiceDetailPage() {
  const params = useParams();
  const serviceId = typeof params.serviceId === "string" ? params.serviceId : "";
  const [detail, setDetail] = useState<{
    service: {
      id: string;
      title: string;
      description: string | null;
      priceMinor: string;
      currency: string;
      companyName: string | null;
      categoryName: string;
    };
    reviews: { rating: number; comment: string | null; reviewerName: string; createdAt: string }[];
  } | null>(null);
  const [msg, setMsg] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!serviceId) return;
    void (async () => {
      try {
        const j = await apiJson<{
          service: {
            id: string;
            title: string;
            description: string | null;
            priceMinor: string;
            currency: string;
            companyName: string | null;
            categoryName: string;
          };
          reviews: { rating: number; comment: string | null; reviewerName: string; createdAt: string }[];
        }>(`/services/${serviceId}`);
        setDetail(j);
      } catch {
        setDetail(null);
      }
    })();
  }, [serviceId]);

  async function sendEnquiry() {
    setStatus(null);
    if (!msg.trim()) {
      setStatus("Enter a message.");
      return;
    }
    try {
      await apiJson(`/marketplace/services/${serviceId}/requests`, {
        method: "POST",
        body: JSON.stringify({ message: msg }),
      });
      setStatus("Enquiry sent.");
      setMsg("");
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Failed");
    }
  }

  if (!detail) {
    return (
      <p className="text-sm text-zinc-600">
        {serviceId ? "Loading or not found…" : "Invalid service."}{" "}
        <Link href="/dashboard/marketplace" className="text-emerald-700 underline">
          Back
        </Link>
      </p>
    );
  }

  const { service, reviews } = detail;

  return (
    <div>
      <Link href="/dashboard/marketplace" className="text-sm text-emerald-700 hover:underline">
        ← Marketplace
      </Link>
      <p className="mt-2 text-xs uppercase text-zinc-500">{service.categoryName}</p>
      <h1 className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{service.title}</h1>
      <p className="mt-2 text-lg font-semibold text-emerald-700 dark:text-emerald-400">
        ₹{(Number(service.priceMinor) / 100).toFixed(2)} {service.currency}
      </p>
      <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">{service.description ?? "—"}</p>
      <p className="mt-2 text-sm text-zinc-500">Provider: {service.companyName ?? "—"}</p>

      <section className="mt-10 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <h2 className="font-medium text-zinc-900 dark:text-zinc-50">Send enquiry</h2>
        <textarea
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          rows={4}
          className="mt-2 w-full max-w-xl rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
          placeholder="Describe what you need…"
        />
        <button
          type="button"
          onClick={() => void sendEnquiry()}
          className="mt-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Submit enquiry
        </button>
        {status ? <p className="mt-2 text-sm text-zinc-600">{status}</p> : null}
      </section>

      <section className="mt-10">
        <h2 className="font-medium text-zinc-900 dark:text-zinc-50">Reviews</h2>
        <ul className="mt-4 space-y-3">
          {reviews.map((r) => (
            <li key={`${r.createdAt}-${r.reviewerName}`} className="rounded-lg border border-zinc-200 p-3 text-sm dark:border-zinc-800">
              <span className="font-medium">{r.rating}/5</span> — {r.reviewerName}
              {r.comment ? <p className="mt-1 text-zinc-600">{r.comment}</p> : null}
            </li>
          ))}
        </ul>
        {reviews.length === 0 ? <p className="mt-2 text-sm text-zinc-500">No reviews yet.</p> : null}
      </section>
    </div>
  );
}
