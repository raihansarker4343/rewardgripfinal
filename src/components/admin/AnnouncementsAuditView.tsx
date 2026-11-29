"use client";

import { useState } from "react";
import { Megaphone, ScrollText } from "lucide-react";
import { AdminStatusBadge } from "@/components/admin/AdminIcons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useAppState } from "@/context/app-state-context";
import type { Announcement } from "@/types/database";

export function AnnouncementsAuditView() {
  const {
    announcements,
    auditLogs,
    createAnnouncement,
    toggleAnnouncement,
  } = useAppState();

  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [variant, setVariant] = useState<Announcement["variant"]>("promo");

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;
    await createAnnouncement(title.trim(), message.trim(), variant);
    setTitle("");
    setMessage("");
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Global Announcements */}
      <Card className="pp-shadow-soft lg:col-span-5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-[#C5A059]" /> Global Broadcasts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <form onSubmit={handlePublish} className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="ann-title">Banner Title</Label>
              <Input
                id="ann-title"
                placeholder="e.g., Weekend +20% Bonus Event"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ann-msg">Message</Label>
              <Input
                id="ann-msg"
                placeholder="Displayed at the top of every member dashboard..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ann-variant">Type</Label>
              <select
                id="ann-variant"
                value={variant}
                onChange={(e) =>
                  setVariant(e.target.value as Announcement["variant"])
                }
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-sm"
              >
                <option value="promo">Promo Event</option>
                <option value="info">Information</option>
                <option value="maintenance">Maintenance</option>
                <option value="warning">Warning</option>
              </select>
            </div>
            <Button type="submit" size="sm" variant="gold" className="w-full">
              Publish Site-Wide Alert
            </Button>
          </form>

          <div className="space-y-2.5 border-t border-[#E5E7EB] pt-4">
            {announcements.map((a) => (
              <div
                key={a.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-[#E5E7EB] p-3 text-xs"
              >
                <div>
                  <p className="font-outfit font-bold text-[#111827]">
                    {a.title}
                  </p>
                  <p className="mt-0.5 text-[#4B5563]">{a.message}</p>
                </div>
                <Switch
                  checked={a.is_active}
                  onCheckedChange={(v) => void toggleAnnouncement(a.id, v)}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Immutable Admin Audit Log */}
      <Card className="pp-shadow-soft lg:col-span-7">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ScrollText className="h-5 w-5 text-[#C5A059]" /> Immutable Admin
            Audit Log ({auditLogs.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="max-h-[540px] space-y-2.5 overflow-y-auto pr-1">
          {auditLogs.map((log) => (
            <div
              key={log.id}
              className="flex flex-col justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-xs sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#EEF0FA] px-2 py-0.5 font-mono text-[11px] font-bold text-[#1E1B4B]">
                    {log.action}
                  </span>
                  <span className="font-semibold text-[#111827]">
                    {log.admin_email}
                  </span>
                </div>
                <p className="mt-1 text-[#4B5563]">{log.details}</p>
              </div>
              <div className="shrink-0 text-right">
                <AdminStatusBadge status="active" />
                <p className="mt-1 text-[11px] text-[#6B7280]">
                  {new Date(log.created_at).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
