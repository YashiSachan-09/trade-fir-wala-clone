"use client";

import { useEffect, useMemo, useState } from "react";
import { apiJson } from "@/lib/authFetch";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

type Template = {
  id: string;
  code: string;
  title: string;
  body: string;
  audience: "all" | "organizers" | "exhibitors" | "visitors";
  createdAt: string;
};

type NotifRow = {
  id: string;
  toUserId: string | null;
  toEmail: string | null;
  channel: string;
  status: string;
  createdAt: string;
  templateCode: string | null;
  templateTitle: string | null;
};

export default function AdminNotificationsPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [notifications, setNotifications] = useState<NotifRow[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  const [tplId, setTplId] = useState("");
  const [code, setCode] = useState("ops.update");
  const [title, setTitle] = useState("Important update");
  const [body, setBody] = useState("We have an important update for you.");
  const [audience, setAudience] = useState<Template["audience"]>("all");

  const [sendTemplateId, setSendTemplateId] = useState<string>("");
  const [sendAudience, setSendAudience] = useState<Template["audience"]>("all");

  const recentQs = useMemo(() => "?limit=200", []);

  async function load() {
    setErr(null);
    const [t, n] = await Promise.all([
      apiJson<{ templates: Template[] }>("/admin/notification-templates"),
      apiJson<{ notifications: NotifRow[] }>(`/admin/notifications${recentQs}`),
    ]);
    setTemplates(t.templates ?? []);
    setNotifications(n.notifications ?? []);
  }

  useEffect(() => {
    load().catch((e) => setErr(e instanceof Error ? e.message : "Failed"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function saveTemplate() {
    setErr(null);
    setOk(null);
    const j = await apiJson<{ id: string }>("/admin/notification-templates", {
      method: "PUT",
      body: JSON.stringify({
        id: tplId.trim() || null,
        code: code.trim(),
        title: title.trim(),
        body: body.trim(),
        audience,
      }),
    });
    setOk(`Template saved (id: ${j.id}).`);
    setTplId(j.id);
    await load();
  }

  async function sendNow() {
    setErr(null);
    setOk(null);
    const templateId = sendTemplateId.trim() ? sendTemplateId.trim() : null;
    const j = await apiJson<{ ok: true; inserted: number }>("/admin/notifications/send", {
      method: "POST",
      body: JSON.stringify({
        templateId,
        audience: sendAudience,
        payload: null,
      }),
    });
    setOk(`Sent to ${j.inserted} users.`);
    await load();
  }

  return (
    <div>
      <PageHeader
        title="Notifications"
        description="Manage templates and send in-app notifications to audiences."
        actions={
          <Button href="/dashboard/notifications" variant="outline">
            My inbox
          </Button>
        }
      />

      {err ? (
        <p className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          {err}
        </p>
      ) : null}
      {ok ? (
        <p className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/20 dark:text-emerald-200">
          {ok}
        </p>
      ) : null}

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Template</h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Create or update a template.</p>

          <div className="mt-4 grid gap-3">
            <div className="grid gap-1 text-sm">
              <span className="font-medium text-zinc-700 dark:text-zinc-300">Template ID (optional)</span>
              <input
                value={tplId}
                onChange={(e) => setTplId(e.target.value)}
                className="rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
                placeholder="Leave empty to create new"
              />
            </div>
            <div className="grid gap-1 text-sm">
              <span className="font-medium text-zinc-700 dark:text-zinc-300">Code</span>
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
              />
            </div>
            <div className="grid gap-1 text-sm">
              <span className="font-medium text-zinc-700 dark:text-zinc-300">Title</span>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
              />
            </div>
            <div className="grid gap-1 text-sm">
              <span className="font-medium text-zinc-700 dark:text-zinc-300">Body</span>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={5}
                className="rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
              />
            </div>
            <div className="grid gap-1 text-sm">
              <span className="font-medium text-zinc-700 dark:text-zinc-300">Audience</span>
              <select
                value={audience}
                onChange={(e) => setAudience(e.target.value as Template["audience"])}
                className="rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
              >
                <option value="all">All</option>
                <option value="organizers">Organizers</option>
                <option value="exhibitors">Exhibitors</option>
                <option value="visitors">Visitors</option>
              </select>
            </div>

            <div className="mt-2 flex flex-wrap gap-2">
              <Button variant="primary" type="button" onClick={() => void saveTemplate()}>
                Save template
              </Button>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Send now</h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Broadcast an in-app message to an audience.</p>

          <div className="mt-4 grid gap-3">
            <div className="grid gap-1 text-sm">
              <span className="font-medium text-zinc-700 dark:text-zinc-300">Template ID (optional)</span>
              <input
                value={sendTemplateId}
                onChange={(e) => setSendTemplateId(e.target.value)}
                className="rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
                placeholder="If empty, sends without template"
              />
            </div>
            <div className="grid gap-1 text-sm">
              <span className="font-medium text-zinc-700 dark:text-zinc-300">Audience</span>
              <select
                value={sendAudience}
                onChange={(e) => setSendAudience(e.target.value as Template["audience"])}
                className="rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
              >
                <option value="all">All</option>
                <option value="organizers">Organizers</option>
                <option value="exhibitors">Exhibitors</option>
                <option value="visitors">Visitors</option>
              </select>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button variant="primary" type="button" onClick={() => void sendNow()}>
                Send
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Templates</h2>
          <ul className="mt-4 grid gap-3">
            {templates.map((t) => (
              <li key={t.id} className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{t.title}</div>
                    <div className="mt-1 text-xs text-zinc-500">
                      id: {t.id} · {t.code} · {t.audience}
                    </div>
                    <div className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{t.body}</div>
                  </div>
                  <Button
                    variant="outline"
                    type="button"
                    onClick={() => {
                      setTplId(t.id);
                      setCode(t.code);
                      setTitle(t.title);
                      setBody(t.body);
                      setAudience(t.audience);
                      setSendTemplateId(t.id);
                    }}
                  >
                    Use
                  </Button>
                </div>
              </li>
            ))}
            {templates.length === 0 ? <li className="text-sm text-zinc-500">No templates yet.</li> : null}
          </ul>
        </Card>

        <Card className="p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Recent notifications</h2>
          <div className="mt-4 overflow-auto rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950/40">
            <table className="min-w-[720px] w-full text-left text-sm">
              <thead className="bg-zinc-50 text-xs uppercase text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">To</th>
                  <th className="px-4 py-3">Template</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {notifications.map((n) => (
                  <tr key={n.id} className="hover:bg-zinc-50/60 dark:hover:bg-zinc-900">
                    <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-50">#{n.id}</td>
                    <td className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">
                      {n.toEmail ?? n.toUserId ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">
                      {n.templateTitle ? `${n.templateTitle} (${n.templateCode ?? ""})` : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full border border-zinc-200 px-2 py-1 text-xs text-zinc-700 dark:border-zinc-700 dark:text-zinc-200">
                        {n.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">
                      {new Date(n.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
                {notifications.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-sm text-zinc-500">
                      No notifications yet.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}

