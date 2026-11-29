"use client";

import { useMemo, useState } from "react";
import { HelpCircle, MessageSquare, Search, Sparkles } from "lucide-react";
import { EmptyArt, SupportArt } from "@/components/illustrations";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { useAppState } from "@/context/app-state-context";
import { SEED_FAQS } from "@/data/seed-data";

export default function HelpPage() {
  const { tickets, submitSupportTicket } = useAppState();
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEED_FAQS;
    return SEED_FAQS.filter(
      (item) =>
        item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    setSending(true);
    await submitSupportTicket(subject.trim(), message.trim());
    setSending(false);
    setSubject("");
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-outfit text-[26px] font-bold text-[#111827]">
            Help & 24/7 Support
          </h1>
          <p className="text-sm text-[#4B5563]">
            Browse instant answers or send a message directly to our support team.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
          <Input
            id="help-search"
            name="search"
            placeholder="Search help topics..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Tips Banner */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#C5A059]/40 bg-[#FBF6EC] p-6 sm:flex-row">
        <div>
          <p className="flex items-center gap-2 font-outfit text-base font-bold text-[#111827]">
            <Sparkles className="h-4 w-4 text-[#C5A059]" /> How to Qualify for More Surveys
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
            Take your time on attention checks, keep your profile language accurate, and prioritize cards with higher match scores for the lowest disqualification rate.
          </p>
        </div>
        <SupportArt className="hidden h-24 w-32 shrink-0 sm:block" />
      </div>

      {/* Searchable FAQ */}
      <div className="space-y-3">
        <h2 className="flex items-center gap-2 font-outfit text-lg font-bold text-[#111827]">
          <HelpCircle className="h-5 w-5 text-[#C5A059]" /> Common Questions
        </h2>
        {filteredFaqs.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E7EB] bg-white py-8 text-center">
            <EmptyArt variant="search" className="mx-auto h-28 w-36" />
            <p className="mt-2 text-sm font-semibold text-[#111827]">
              No matching help articles
            </p>
            <p className="text-xs text-[#4B5563]">
              Try a different keyword or send a message below.
            </p>
          </div>
        ) : (
          <Accordion type="single" collapsible className="space-y-3">
            {filteredFaqs.map((item, idx) => (
              <AccordionItem key={item.q} value={`help-faq-${idx}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>

      {/* Contact Support Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-[#C5A059]" /> Contact Concierge Support
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="ticket-subject">Subject</Label>
              <Input
                id="ticket-subject"
                placeholder="e.g., Question about a recent survey payout"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="ticket-message">Message</Label>
              <textarea
                id="ticket-message"
                rows={4}
                placeholder="Describe how we can help..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#1E1B4B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059]/30"
              />
            </div>

            <Button type="submit" disabled={sending}>
              {sending ? "Sending..." : "Submit Support Ticket"}
            </Button>
          </form>

          {tickets.length > 0 && (
            <div className="mt-6 space-y-2.5 border-t border-[#E5E7EB] pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                Your Recent Tickets
              </p>
              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#111827]">
                      {t.subject}
                    </p>
                    <p className="text-xs text-[#4B5563] line-clamp-1">
                      {t.message}
                    </p>
                  </div>
                  <Badge tone="gold">{t.status}</Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
