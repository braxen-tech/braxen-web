"use client";

import { useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowDown } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { Eyebrow } from "./Eyebrow";

export function Hero() {
  const t = useTranslations("home.hero");
  const locale = useLocale();
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const lines: string[] = t.raw("lines");

  // The hero video is ~35 MB: attach it only once the page has finished loading.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const attach = () => {
      if (el.querySelector("source")) return;
      const source = document.createElement("source");
      source.src = "/hero-2.mp4";
      source.type = "video/mp4";
      el.appendChild(source);
      el.load();
      el.play().catch(() => {});
    };
    if (document.readyState === "complete") attach();
    else window.addEventListener("load", attach, { once: true });
    return () => window.removeEventListener("load", attach);
  }, []);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from("[data-hero-eyebrow]", { opacity: 0, y: 16, duration: 0.8 })
        .from("[data-hero-line]", { yPercent: 115, duration: 1.2, stagger: 0.12 }, "-=0.5")
        .from("[data-hero-fade]", { opacity: 0, y: 24, duration: 0.9, stagger: 0.1 }, "-=0.7");

      gsap.fromTo("[data-hero-media]", { scale: 1.18 }, { scale: 1, duration: 2.2, ease: "power3.out" });

      gsap.to("[data-hero-media]", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-content]", {
        yPercent: -12,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "70% top", scrub: true },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#111] text-white">
      <div data-hero-media className="absolute inset-0 will-change-transform">
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" aria-hidden />

      <div
        data-hero-content
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:px-10 md:pb-24"
      >
        <div data-hero-eyebrow>
          <Eyebrow light>{t("eyebrow")}</Eyebrow>
        </div>

        <h1 className="font-serif text-[clamp(2.75rem,8.2vw,7.5rem)] font-normal leading-[0.98] tracking-[-0.02em]">
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block will-change-transform">
                {i === lines.length - 1 ? <em className="italic text-[var(--accent-gold)]">{line}</em> : line}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,34rem)_1fr] md:items-end">
          <p data-hero-fade className="text-base leading-relaxed text-white/80 md:text-lg">
            {t("subtitle")}
          </p>
          <div data-hero-fade className="flex flex-col gap-4 sm:flex-row sm:items-center md:justify-end">
            <a href={`/${locale}#contato`} className="btn btn-gold justify-center">
              {t("primaryCta")}
            </a>
            <a href={`/${locale}#cases`} className="btn btn-pill justify-center border-white/40 text-white hover:bg-white hover:text-black">
              {t("secondaryCta")}
            </a>
          </div>
        </div>

        <div data-hero-fade className="mt-14 flex items-center justify-between border-t border-white/15 pt-5 text-xs uppercase tracking-[0.22em] text-white/70">
          <span>{t("seal")}</span>
          <span className="hidden items-center gap-2 sm:inline-flex">
            {t("scroll")} <ArrowDown className="size-3.5 animate-bounce" aria-hidden />
          </span>
        </div>
      </div>
    </section>
  );
}
