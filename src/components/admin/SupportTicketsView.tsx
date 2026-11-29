"use client";

import { useMemo, useState } from "react";
import { Send } from "lucide-react";
import {
  AdminEmptyStateArt,
  AdminStatusBadge,
  type AdminStatusType,
} from "@/components/admin/AdminIcons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAppState } from "@/context/app-state-context";
import type { TicketStatus } from "@/types/database";

type TicketFilter = "all" | TicketStatus;

export function SupportTicketsView() {
  const { tickets, replyToTicket, updateTicketStatus } = useAppState();
  const [filter, setFilter] = useState<TicketFilter>("all");
  const [selectedId, setSelectedId] = useState<string>(tickets[0]?.id ?? "");
  const [replyText, setReplyText] = useState("");

  const filtered = useMemo(
    () =>
      filter === "all"
        ? tickets
        : tickets.filter((t) => t.status === filter),
    [filter, tickets]
  );

  const activeTicket =
    filtered.find((t) => t.id === selectedId) ?? filtered[0] ?? null;

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTicket || !replyText.trim()) return;
    await replyToTicket(activeTicket.id, replyText.trim(), "admin");
    setReplyText("");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {(
          ["all", "open", "in_progress", "resolved", "closed"] as TicketFilter[]
        ).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            className={`rounded-full px-4 py-2 font-outfit text-xs font-bold capitalize transition-all cursor-pointer ${
              filter === s
                ? "bg-[#1E1B4B] text-white"
                : "border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#C5A059]"
            }`}
          >
            {s.replace("_", " ")}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Ticket Inbox */}
        <Card className="pp-shadow-soft lg:col-span-5">
          <CardHeader>
            <CardTitle>Support Inbox ({filtered.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {filtered.length === 0 ? (
              <div className="py-8 text-center">
                <AdminEmptyStateArt variant="tickets" className="mx-auto" />
                <p className="mt-2 text-sm text-[#4B5563]">
                  No tickets match this filter.
                </p>
              </div>
            ) : (
              filtered.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedId(t.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    activeTicket?.id === t.id
                      ? "border-[#1E1B4B] bg-[#EEF0FA]/40"
                      : "border-[#E5E7EB] bg-white hover:border-[#C5A059]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-outfit text-sm font-bold text-[#111827]">
                      {t.subject}
                    </span>
                    <AdminStatusBadge status={t.status as AdminStatusType} />
                  </div>
                  <p className="mt-1 text-xs text-[#4B5563]">
                    {t.email} · Priority:{" "}
                    <strong className="uppercase">
                      {t.priority ?? "normal"}
                    </strong>
                  </p>
                </button>
              ))
            )}
          </CardContent>
        </Card>

        {/* Interactive Conversation Thread */}
        <Card className="flex flex-col justify-between pp-shadow-soft lg:col-span-7">
          {activeTicket ? (
            <>
              <CardHeader className="flex flex-col justify-between gap-3 border-b border-[#E5E7EB] sm:flex-row sm:items-center">
                <div>
                  <CardTitle className="text-base">
                    {activeTicket.subject}
                  </CardTitle>
                  <p className="text-xs text-[#4B5563]">{activeTicket.email}</p>
                </div>
                <select
                  aria-label="Ticket status"
                  value={activeTicket.status}
                  onChange={(e) =>
                    void updateTicketStatus(
                      activeTicket.id,
                      e.target.value as TicketStatus
                    )
                  }
                  className="h-9 rounded-xl border border-[#E5E7EB] bg-white px-3 text-xs font-bold text-[#111827]"
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </CardHeader>

              <CardContent className="flex-1 space-y-3 py-5">
                {(activeTicket.messages && activeTicket.messages.length > 0
                  ? activeTicket.messages
                  : [
                      {
                        id: "initial",
                        sender_role: "user" as const,
                        message: activeTicket.message,
                        created_at: activeTicket.created_at,
                      },
                    ]
                ).map((m) => (
                  <div
                    key={m.id}
                    className={`flex ${
                      m.sender_role === "admin"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm ${
                        m.sender_role === "admin"
                          ? "bg-[#1E1B4B] text-white"
                          : "border border-[#E5E7EB] bg-[#F8FAFC] text-[#111827]"
                      }`}
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                        {m.sender_role === "admin" ? "Admin Support" : "Member"}
                      </p>
                      <p className="mt-1 leading-relaxed">{m.message}</p>
                    </div>
                  </div>
                ))}
              </CardContent>

              <form
                onSubmit={handleSendReply}
                className="flex gap-2 border-t border-[#E5E7EB] p-4"
              >
                <Input
                  placeholder="Write a reply to the member..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  required
                />
                <Button type="submit" className="shrink-0">
                  <Send className="h-4 w-4" /> Reply
                </Button>
              </form>
            </>
          ) : (
            <CardContent className="py-12 text-center text-sm text-[#4B5563]">
              Select a ticket from the inbox to view its conversation thread.
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}
