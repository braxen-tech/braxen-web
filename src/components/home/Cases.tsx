"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { Eyebrow } from "./Eyebrow";

type Item = { category: string; title: string; href: string; image: string };

export function Cases() {
  const t = useTranslations("home.insights");
  const locale = useLocale();
  const items: Item[] = t.raw("items");
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  // Desktop: pin the section and scrub the track horizontally. Mobile keeps native swipe.
  useEffect(() => {
    const section = root.current;
    const el = track.current;
    if (!section || !el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, el.scrollWidth - window.innerWidth + 96);
      gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="cases" className="flex min-h-[100svh] scroll-mt-20 flex-col justify-center overflow-hidden py-24">
      <div className="mx-auto mb-12 flex w-full max-w-7xl flex-col gap-6 px-6 md:px-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 className="font-serif text-[clamp(2rem,4.6vw,4rem)] leading-[1.05] tracking-[-0.01em]">
            {t("headingLead")} <em className="italic text-[var(--accent-gold-text)]">{t("headingEm")}</em>.
          </h2>
        </div>
        <a href={`/${locale}${t("viewAllHref")}`} className="btn btn-pill self-start sm:self-auto">
          {t("viewAll")}
        </a>
      </div>

      <div className="scrollbar-none overflow-x-auto px-6 pb-4 md:px-10 lg:overflow-visible lg:pb-0">
        <div ref={track} className="flex w-max gap-6 will-change-transform lg:gap-8">
          {items.map((item) => (
            <a
              key={item.href}
              href={`/${locale}${item.href}`}
              className="group block w-[78vw] shrink-0 sm:w-[48vw] lg:w-[36vw] lg:max-w-[560px]"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--muted)]">
                <Image
                  src={item.image}
                  alt={`${item.title} — ${item.category}`}
                  fill
                  sizes="(min-width: 1024px) 36vw, 78vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white text-black opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl md:text-3xl">{item.title}</h3>
                <span className="text-xs uppercase tracking-[0.18em] text-[var(--muted-foreground)]">{item.category}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
