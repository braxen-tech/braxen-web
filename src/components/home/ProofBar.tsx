"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type Item = { prefix: string; count: number; suffix: string; label: string };

export function ProofBar() {
  const t = useTranslations("home.proof");
  const items: Item[] = t.raw("items");
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      section.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const state = { v: 0 };
        el.textContent = "0";
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () =>
            gsap.to(state, {
              v: target,
              duration: 1.6,
              ease: "power3.out",
              onUpdate: () => (el.textContent = String(Math.round(state.v))),
            }),
        });
      });
      gsap.from("[data-proof-item]", {
        opacity: 0,
        y: 28,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: section, start: "top 85%", once: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="border-b border-[var(--border)] bg-white">
      <dl className="mx-auto grid max-w-7xl divide-y divide-[var(--border)] px-6 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-10">
        {items.map((item) => (
          <div key={item.label} data-proof-item className="py-10 md:px-8 md:first:pl-0 md:last:pr-0">
            <dt className="font-serif text-5xl leading-none tracking-tight md:text-6xl">
              {item.prefix}
              <span data-count={item.count}>{item.count}</span>
              <span className="text-[var(--accent-gold-text)]">{item.suffix}</span>
            </dt>
            <dd className="mt-4 max-w-[18rem] text-sm leading-relaxed text-[var(--muted-foreground)]">{item.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
