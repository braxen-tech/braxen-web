"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { gsap } from "@/lib/gsap";
import { Eyebrow } from "./Eyebrow";

function Row({ items, dataRow }: { items: string[]; dataRow: "a" | "b" }) {
  const loop = [...items, ...items, ...items];
  return (
    <div data-row={dataRow} className="flex w-max gap-10 whitespace-nowrap will-change-transform md:gap-16" aria-hidden>
      {loop.map((item, i) => (
        <span
          key={i}
          className="font-serif text-[clamp(2.25rem,6vw,5.5rem)] leading-none text-[var(--foreground)]/15 transition-colors duration-300 hover:text-[var(--foreground)]"
        >
          {item}
          <span className="ml-10 text-[var(--accent-gold)] md:ml-16">•</span>
        </span>
      ))}
    </div>
  );
}

export function Industries() {
  const t = useTranslations("home.rolesIndustries");
  const root = useRef<HTMLElement>(null);
  const rowA: string[] = t.raw("rowA");
  const rowB: string[] = t.raw("rowB");

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const st = { trigger: section, start: "top bottom", end: "bottom top", scrub: true };
      gsap.fromTo("[data-row=a]", { xPercent: 0 }, { xPercent: -30, ease: "none", scrollTrigger: st });
      gsap.fromTo("[data-row=b]", { xPercent: -30 }, { xPercent: 0, ease: "none", scrollTrigger: st });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="setores" className="scroll-mt-20 overflow-hidden bg-white py-24 lg:py-32">
      <div className="mx-auto mb-14 max-w-7xl px-6 md:px-10">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <h2 className="font-serif text-[clamp(2rem,4.6vw,4rem)] leading-[1.05] tracking-[-0.01em]">
          {t("headingLead")} <em className="italic text-[var(--accent-gold-text)]">{t("headingEm")}</em>.
        </h2>
        <p className="sr-only">{[...rowA].join(", ")}</p>
      </div>
      <div className="space-y-6 md:space-y-8">
        <Row items={rowA} dataRow="a" />
        <Row items={rowB} dataRow="b" />
      </div>
    </section>
  );
}
