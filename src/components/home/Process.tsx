"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { gsap } from "@/lib/gsap";
import { Eyebrow } from "./Eyebrow";

export function Process() {
  const t = useTranslations("home.process");
  const steps: { title: string; text: string }[] = t.raw("steps");
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        "[data-line]",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", transformOrigin: "top", scrollTrigger: { trigger: "[data-steps]", start: "top 70%", end: "bottom 70%", scrub: true } },
      );
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 48,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="como-funciona" className="scroll-mt-20 bg-[#111] px-6 py-28 text-white md:px-10 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <Eyebrow light>{t("eyebrow")}</Eyebrow>
        <h2 className="max-w-3xl font-serif text-[clamp(2rem,4.6vw,4rem)] leading-[1.05] tracking-[-0.01em]">{t("title")}</h2>

        <ol data-steps className="relative mt-20 space-y-16 pl-10 md:space-y-24 md:pl-16">
          <span className="absolute bottom-0 left-[7px] top-0 w-px bg-white/15 md:left-[11px]" aria-hidden />
          <span data-line className="absolute bottom-0 left-[7px] top-0 w-px bg-[var(--accent-gold)] md:left-[11px]" aria-hidden />
          {steps.map((s, i) => (
            <li key={s.title} data-step className="relative grid gap-4 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-16">
              <span className="absolute -left-10 top-3 size-4 rounded-full border-2 border-[var(--accent-gold)] bg-[#111] md:-left-16 md:size-6" aria-hidden />
              <div>
                <span className="font-serif text-6xl leading-none text-white/20 md:text-8xl" aria-hidden>0{i + 1}</span>
                <h3 className="mt-3 font-serif text-3xl md:text-4xl">{s.title}</h3>
              </div>
              <p className="max-w-lg self-end text-base leading-relaxed text-white/70 md:text-lg">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
