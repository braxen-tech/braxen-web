"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { gsap } from "@/lib/gsap";
import { Eyebrow } from "./Eyebrow";

/** Word-by-word reveal pinned to the scroll. `*word*` marks the gold words. */
export function Manifesto() {
  const t = useTranslations("home.manifesto");
  const root = useRef<HTMLElement>(null);

  // `word` + trailing punctuation stay together, so "*semanas*," renders as "semanas,".
  const words: { word: string; em: boolean }[] = [];
  t("text")
    .split("*")
    .forEach((chunk, i) => {
      const startsWithSpace = /^\s/.test(chunk);
      chunk
        .split(/\s+/)
        .filter(Boolean)
        .forEach((word, n) => {
          const last = words[words.length - 1];
          if (n === 0 && !startsWithSpace && last && /^[,.;:!?]/.test(word)) last.word += word;
          else words.push({ word, em: i % 2 === 1 });
        });
    });

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const spans = section.querySelectorAll("[data-word]");
      gsap.set(spans, { opacity: 0.14 });
      gsap.to(spans, {
        opacity: 1,
        ease: "none",
        stagger: 0.12,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=130%",
          pin: true,
          scrub: 0.6,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="flex min-h-[100svh] items-center bg-[var(--background)] px-6 md:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <Eyebrow>{t("label")}</Eyebrow>
        <p className="font-serif text-[clamp(1.9rem,4.6vw,4rem)] leading-[1.12] tracking-[-0.01em]">
          {words.map((w, i) => (
            <span
              key={i}
              data-word
              className={`mr-[0.28em] inline-block ${w.em ? "italic text-[var(--accent-gold-text)]" : ""}`}
            >
              {w.word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
