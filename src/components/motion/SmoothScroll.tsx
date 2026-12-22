"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const HEADER_OFFSET = -88;

/**
 * Global smooth scroll. Lenis drives the scroll position and GSAP's ticker
 * drives Lenis, so ScrollTrigger pins and scrubs stay in sync.
 * Skipped entirely when the user prefers reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // In-page anchors go through Lenis so they glide instead of jumping.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as HTMLElement).closest("a");
      if (!link || !link.hash || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      const samePage =
        url.origin === window.location.origin &&
        url.pathname.replace(/\/$/, "") === window.location.pathname.replace(/\/$/, "");
      if (!samePage) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      event.preventDefault();
      lenis.scrollTo(el, { offset: HEADER_OFFSET, duration: 1.4 });
      history.pushState(null, "", url.hash);
    };
    document.addEventListener("click", onClick);

    // Deep links (/pt#solucoes): pins add scroll distance after the browser's own
    // jump, so re-resolve the target once ScrollTrigger has laid everything out.
    let hashTimer: number | undefined;
    const resolveHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      lenis.scrollTo(0, { immediate: true, force: true });
      ScrollTrigger.refresh();
      const top = el.getBoundingClientRect().top;
      lenis.scrollTo(Math.max(0, top + HEADER_OFFSET), { immediate: true, force: true });
    };
    if (window.location.hash) {
      const run = () => (hashTimer = window.setTimeout(resolveHash, 150));
      if (document.readyState === "complete") run();
      else window.addEventListener("load", run, { once: true });
    }

    return () => {
      window.clearTimeout(hashTimer);
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
