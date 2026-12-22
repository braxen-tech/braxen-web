"use client";

import { useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { gsap } from "@/lib/gsap";
import { Eyebrow } from "./Eyebrow";

export function ClosingCta() {
  const t = useTranslations("home.closingCta");
  const locale = useLocale();
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const lines: string[] = t.raw("lines");

  useEffect(() => {
    const section = root.current;
    const el = video.current;
    if (!section || !el) return;
    // Load the background video only when the section is about to be seen.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (!el.querySelector("source")) {
          const s = document.createElement("source");
          s.src = "/highlight-bg.mp4";
          s.type = "video/mp4";
          el.appendChild(s);
          el.load();
        }
        el.play().catch(() => {});
      },
      { rootMargin: "400px" },
    );
    io.observe(section);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-cta-line]", {
        yPercent: 110,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: section, start: "top 65%", once: true },
      });
      gsap.from("[data-cta-fade]", {
        opacity: 0,
        y: 24,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.1,
        delay: 0.3,
        scrollTrigger: { trigger: section, start: "top 65%", once: true },
      });
      gsap.fromTo("[data-cta-media]", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => {
      io.disconnect();
      mm.revert();
    };
  }, []);

  return (
    <section ref={root} className="relative flex min-h-[80svh] items-center overflow-hidden bg-[#111] text-white">
      <div data-cta-media className="absolute -inset-y-[10%] inset-x-0 opacity-40">
        <video ref={video} muted loop playsInline preload="none" aria-hidden className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-black/55" aria-hidden />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:px-10">
        <Eyebrow light>{t("eyebrow")}</Eyebrow>
        <h2 className="font-serif text-[clamp(2.5rem,7vw,6.5rem)] leading-[1] tracking-[-0.02em]">
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.08em]">
              <span data-cta-line className="block">
                {i === lines.length - 1 ? <em className="italic text-[var(--accent-gold)]">{line}</em> : line}
              </span>
            </span>
          ))}
        </h2>
        <div data-cta-fade className="mt-12 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <a href={`/${locale}#contato`} className="btn btn-gold">{t("cta")}</a>
          <span className="text-sm text-white/70">{t("note")}</span>
        </div>
      </div>
    </section>
  );
}
