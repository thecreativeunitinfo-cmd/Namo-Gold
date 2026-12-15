"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Button } from "@/components/ui/button";

interface EnquiryFormProps {
  locale: Locale;
  messages: Messages["store"];
  whatsappNumber: string;
}

export function EnquiryForm({
  locale,
  messages,
  whatsappNumber,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState<
    "gold" | "diamond" | "bridal" | "coins" | "silver" | "general"
  >("gold");
  const [preferredVisitDate, setPreferredVisitDate] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          interest,
          preferredVisitDate,
          notes,
          locale,
          website,
        }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Failed to send enquiry");
      } else {
        setSubmitted(true);
        trackEvent("submit_enquiry", { interest, locale });
      }
    } catch {
      setError(
        "Network error. Please call 8010084418 or message us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const waText =
      locale === "mr"
        ? `नमस्कार णमो गोल्ड & डायमंड, मी ${name} (${phone}) शोरूम भेटीची चौकशी पाठवली आहे (${messages.interests[interest]}).`
        : `Hello Namo Gold & Diamond, I am ${name} (${phone}) and I just sent an enquiry for ${messages.interests[interest]}.`;

    return (
      <div className="rounded-[16px] border border-[#F4CC6C]/60 bg-[#2D1545] p-6">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-[#F4CC6C]" />
          <h3 className="text-xl font-semibold text-[#FCE4B4]">
            {messages.successTitle}
          </h3>
        </div>
        <p className="mt-2 text-sm text-[#F4E4FC]/90">{messages.successBody}</p>
        <div className="mt-5">
          <WhatsAppButton
            href={buildWhatsAppUrl(waText, whatsappNumber)}
            label={messages.continueWhatsapp}
            context="enquiry_success"
          />
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[16px] border border-[#B48CCC] bg-[#2D1545] p-5 sm:p-6"
    >
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <label
          htmlFor="enquiry-name"
          className="block font-label text-xs font-semibold uppercase tracking-[0.08em] text-[#F4CC6C]"
        >
          {messages.fields.name} *
        </label>
        <input
          id="enquiry-name"
          type="text"
          required
          minLength={2}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="focus-gold mt-1.5 w-full rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3.5 py-3 text-sm text-[#FFFFFF] placeholder:text-[#B48CCC]/70"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-phone"
            className="block font-label text-xs font-semibold uppercase tracking-[0.08em] text-[#F4CC6C]"
          >
            {messages.fields.phone} *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            inputMode="numeric"
            placeholder="98XXXXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="focus-gold mt-1.5 w-full rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3.5 py-3 text-sm text-[#FFFFFF] placeholder:text-[#B48CCC]/70"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-interest"
            className="block font-label text-xs font-semibold uppercase tracking-[0.08em] text-[#F4CC6C]"
          >
            {messages.fields.interest} *
          </label>
          <select
            id="enquiry-interest"
            value={interest}
            onChange={(e) =>
              setInterest(e.target.value as typeof interest)
            }
            className="focus-gold mt-1.5 w-full rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3.5 py-3 text-sm text-[#FFFFFF]"
          >
            <option value="gold">{messages.interests.gold}</option>
            <option value="diamond">{messages.interests.diamond}</option>
            <option value="bridal">{messages.interests.bridal}</option>
            <option value="coins">{messages.interests.coins}</option>
            <option value="silver">{messages.interests.silver}</option>
            <option value="general">{messages.interests.general}</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-date"
          className="block font-label text-xs font-semibold uppercase tracking-[0.08em] text-[#F4CC6C]"
        >
          {messages.fields.visitDate}
        </label>
        <input
          id="enquiry-date"
          type="date"
          value={preferredVisitDate}
          onChange={(e) => setPreferredVisitDate(e.target.value)}
          className="focus-gold mt-1.5 w-full rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3.5 py-3 text-sm text-[#FFFFFF]"
        />
      </div>

      <div>
        <label
          htmlFor="enquiry-notes"
          className="block font-label text-xs font-semibold uppercase tracking-[0.08em] text-[#F4CC6C]"
        >
          {messages.fields.notes}
        </label>
        <textarea
          id="enquiry-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="focus-gold mt-1.5 w-full rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3.5 py-3 text-sm text-[#FFFFFF]"
        />
      </div>

      {error ? (
        <p role="alert" className="text-sm font-medium text-[#FCE4B4]">
          {error}
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={submitting}
        variant="goldSolid"
        className="w-full"
      >
        {submitting ? "..." : messages.fields.submit}
      </Button>
    </form>
  );
}
