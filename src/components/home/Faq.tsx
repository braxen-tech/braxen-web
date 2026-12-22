"use client";

import { useTranslations } from "next-intl";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Eyebrow } from "./Eyebrow";

export function Faq() {
  const t = useTranslations("home.faq");
  const items: { q: string; a: string }[] = t.raw("items");

  return (
    <section id="faq" className="scroll-mt-20 px-6 py-24 md:px-10 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-24">
        <div>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.01em]">
            {t("headingLead")} <em className="italic text-[var(--accent-gold-text)]">{t("headingEm")}</em>
          </h2>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {items.map((item, i) => (
            <AccordionItem key={item.q} value={`faq-${i}`} className="border-b border-[var(--border)]">
              <AccordionTrigger className="py-6 text-left text-base font-medium md:text-lg">{item.q}</AccordionTrigger>
              <AccordionContent className="max-w-2xl text-base leading-relaxed text-[var(--muted-foreground)]">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
