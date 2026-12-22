"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export function ContactStrip() {
  const t = useTranslations("home.contactStrip");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "—", email, message: "Contato via email strip", source: "homepage-strip" }),
      });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contato" className="scroll-mt-20 bg-[var(--muted)] px-6 py-24 md:px-10 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-24">
        <h2 className="font-serif text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.05] tracking-[-0.01em]">
          {t("headingLead")} <em className="italic text-[var(--accent-gold-text)]">{t("headingEm")}</em>
          {t("headingTail")}
        </h2>
        <div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="strip-email" className="sr-only">{t("placeholder")}</label>
            <input
              id="strip-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("placeholder")}
              className="min-h-12 flex-1 rounded-full border border-[var(--foreground)]/20 bg-white px-6 text-base outline-none transition-colors focus:border-[var(--foreground)]"
            />
            <button type="submit" disabled={status === "sending" || status === "sent"} className="btn btn-primary btn-lg whitespace-nowrap !rounded-full !normal-case !tracking-normal !text-sm">
              {status === "sending" ? "…" : t("submit")}
            </button>
          </form>
          <p role="status" className="mt-4 min-h-5 text-sm text-[var(--muted-foreground)]">
            {status === "sent" ? t("sent") : status === "error" ? t("error") : t("microcopy")}
          </p>
        </div>
      </div>
    </section>
  );
}
