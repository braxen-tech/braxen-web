"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { Eyebrow } from "./Eyebrow";

const PRODUCTS = [
  { key: "aiAgents", tint: "#dfe3e8" },
  { key: "techSquads", tint: "#d8dfcb" },
  { key: "software", tint: "#e8dcc6" },
] as const;

type Key = (typeof PRODUCTS)[number]["key"];

function Mockup({ kind, label }: { kind: Key; label: string }) {
  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.25)]">
      <div className="mb-4 flex items-center gap-2">
        <span className="size-2 rounded-full bg-emerald-500" aria-hidden />
        <span className="text-xs font-medium text-[var(--muted-foreground)]">{label}</span>
      </div>
      {kind === "aiAgents" && (
        <div className="space-y-2.5 text-[13px]" aria-hidden>
          <div className="max-w-[78%] rounded-2xl rounded-bl-sm bg-[var(--muted)] px-3.5 py-2.5">Olá! Quero agendar uma avaliação.</div>
          <div className="ml-auto max-w-[78%] rounded-2xl rounded-br-sm bg-[#1a1a1a] px-3.5 py-2.5 text-white">Claro. Tenho quinta às 14h ou sexta às 10h. Qual prefere?</div>
          <div className="max-w-[60%] rounded-2xl rounded-bl-sm bg-[var(--muted)] px-3.5 py-2.5">Sexta, 10h.</div>
          <div className="ml-auto max-w-[78%] rounded-2xl rounded-br-sm bg-[var(--accent-gold)] px-3.5 py-2.5 text-[#1a1a1a]">Agendado. Enviei a confirmação por e-mail.</div>
        </div>
      )}
      {kind === "techSquads" && (
        <div className="grid grid-cols-2 gap-2.5" aria-hidden>
          {["Engenharia", "Design", "Produto", "QA"].map((role, i) => (
            <div key={role} className="rounded-xl border border-[var(--border)] p-3">
              <div className="mb-3 flex -space-x-2">
                {Array.from({ length: i === 0 ? 3 : 2 }).map((_, n) => (
                  <span key={n} className="size-6 rounded-full border-2 border-white" style={{ background: ["#1a1a1a", "#c5a44e", "#9aa59a"][n] }} />
                ))}
              </div>
              <div className="text-xs font-medium">{role}</div>
              <div className="mt-1 h-1.5 rounded-full bg-[var(--muted)]"><div className="h-full rounded-full bg-[var(--accent-gold)]" style={{ width: `${60 + i * 10}%` }} /></div>
            </div>
          ))}
        </div>
      )}
      {kind === "software" && (
        <div aria-hidden>
          <div className="mb-4 grid grid-cols-3 gap-2">
            {["Pedidos", "Receita", "SLA"].map((m, i) => (
              <div key={m} className="rounded-lg bg-[var(--muted)] p-2.5">
                <div className="text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">{m}</div>
                <div className="mt-1 text-sm font-semibold">{["1.284", "R$ 92k", "98%"][i]}</div>
              </div>
            ))}
          </div>
          <div className="flex h-24 items-end gap-1.5">
            {[38, 52, 44, 66, 58, 78, 70, 92].map((h, i) => (
              <div key={i} className="flex-1 rounded-t bg-[#1a1a1a]" style={{ height: `${h}%`, opacity: 0.25 + i * 0.1 }} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Solutions() {
  const t = useTranslations("home.productShowcase");
  const locale = useLocale();
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const product = PRODUCTS[active];

  // Desktop: pin the stage and let scroll progress pick the active solution.
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.to(section, {
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${PRODUCTS.length * 90}%`,
          pin: true,
          onUpdate: (self) => {
            const next = Math.min(PRODUCTS.length - 1, Math.floor(self.progress * PRODUCTS.length));
            setActive((prev) => (prev === next ? prev : next));
          },
        },
      });
    });
    return () => mm.revert();
  }, []);

  const href = (h: string) => (h.startsWith("/") ? `/${locale}${h}` : `/${locale}${h}`);

  return (
    <section ref={root} id="solucoes" className="flex min-h-[100svh] scroll-mt-20 items-center bg-white px-6 pb-12 pt-28 md:px-10 lg:pb-10 lg:pt-24">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-8 max-w-3xl lg:mb-6">
          <div className="lg:[&>p]:mb-3"><Eyebrow>{t("eyebrow")}</Eyebrow></div>
          <h2 className="font-serif text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] tracking-[-0.01em]">
            {t("headingLead")} <em className="italic text-[var(--accent-gold-text)]">{t("headingEm")}</em>
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--muted-foreground)]">{t("description")}</p>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={product.key}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              className="flex aspect-[4/3] items-center justify-center rounded-3xl p-6 md:p-10 lg:max-h-[44vh] lg:w-full"
              style={{ background: product.tint }}
            >
              <Mockup kind={product.key} label={t(`products.${product.key}.mockupLabel`)} />
            </motion.div>
          </AnimatePresence>

          <div>
            <div role="tablist" aria-label={t("eyebrow")} className="mb-6 flex flex-col gap-1">
              {PRODUCTS.map((p, i) => (
                <button
                  key={p.key}
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={`flex items-baseline gap-4 text-left font-serif text-[clamp(1.6rem,3vw,2.5rem)] leading-tight transition-colors duration-300 ${
                    i === active ? "text-[var(--foreground)]" : "text-[var(--foreground)]/30 hover:text-[var(--foreground)]/60"
                  }`}
                >
                  <span className="font-sans text-xs tracking-widest" aria-hidden>0{i + 1}</span>
                  {t(`products.${p.key}.name`)}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={product.key}
                role="tabpanel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <p className="mb-2 text-lg font-medium">{t(`products.${product.key}.tagline`)}</p>
                <p className="mb-5 leading-relaxed text-[var(--muted-foreground)]">{t(`products.${product.key}.description`)}</p>
                <ul className="mb-7 space-y-2.5">
                  {(t.raw(`products.${product.key}.bullets`) as string[]).map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-[var(--accent-gold-text)]" aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>
                <a href={href(t(`products.${product.key}.href`))} className="btn btn-pill">
                  {t(`products.${product.key}.cta`)}
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
